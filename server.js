// 4인 협동 미로 탈출 - 로컬 서버 (외부 패키지 없음)
//  - public/ 의 게임 화면(/)과 폰 조작 화면(/pad)을 서비스
//  - 폰 → 서버: POST /join, /swipe, /ping, /leave
//  - 서버 → 게임·폰: Server-Sent Events (/events)
//  - 자리(방향) 배정은 서버가 관리

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, 'public');
const TIMEOUT_MS = 20000; // 폰 신호가 이 시간 동안 없으면 자리 해제
const DIRS = ['up', 'right', 'down', 'left'];

// 대결 모드: 'coop' 4인 협동 | 'vs2' 2vs2 (한 사람이 세로 1개 + 가로 1개) | 'vs4' 4vs4 (한 사람이 한 방향)
const MATCHES = ['coop', 'vs2', 'vs4'];
const TEAMS = ['A', 'B'];
let match = 'coop';
// 자리 이름: 협동은 'up' 처럼 방향만, 대결은 'A_up' 처럼 팀_방향
const ALL_KEYS = [...DIRS, ...TEAMS.flatMap(t => DIRS.map(d => `${t}_${d}`))];
const slots = Object.fromEntries(ALL_KEYS.map(k => [k, null])); // 자리 -> pid
const teamOfKey = k => k.includes('_') ? k[0] : '';
const dirOfKey = k => k.includes('_') ? k.slice(2) : k;
const VERT = ['up', 'down'], HORI = ['left', 'right'];
const lastSeen = new Map(); // pid -> time
let phase = 'lobby'; // 게임 화면이 알려주는 현재 단계 (폰 표시용)
let mode = 'normal'; // 'normal' 일반전 | 'item' 아이템전 — 폰(참가자)이 대기/결과 화면에서 고름
let theme = 'classic'; // 화면 테마: 'classic' 크림 | 'neon' 네온 (폰·게임 화면 어디서든 바꿈)
const THEMES = ['classic', 'neon'];
// 그물 덫에 걸렸는지 (게임 화면이 알려줌 → 폰이 '흔들어요!' 화면으로). 팀마다 따로 ('' = 협동)
const nets = {};
const netFor = team => nets[team] || { on: false, fill: 0, need: 20 };
const clients = new Set();
// 콕 찌르기: 찔린 방향 → { from }. 폰은 /ping 응답으로 받아 감 (터널이 SSE를 버퍼링해서)
const pokes = new Map();
const lastPoke = new Map(); // pid → 마지막으로 찌른 시각 (연타 방지)

// ---------- 인터넷 터널 (Cloudflare 무료 임시 터널) ----------
// tools/cloudflared.exe 가 있으면 자동 실행 → https://xxxx.trycloudflare.com 주소를 받아
// 게임 화면 QR에 사용. 폰은 같은 Wi-Fi가 아니어도(LTE/5G) 접속 가능.
// 끄려면 TUNNEL=0 으로 실행.
const { spawn } = require('child_process');
let tunnelURL = null;
let tunnelState = 'off'; // off | starting | on | failed
let tunnelProc = null;

const IS_WIN = process.platform === 'win32';
const TUNNEL_EXE = path.join(__dirname, 'tools', IS_WIN ? 'cloudflared.exe' : 'cloudflared');
const TUNNEL_TRIES = 4;   // 터널이 바로 꺼지면(일시적인 Cloudflare 오류 등) 이만큼 다시 시도
let tunnelTry = 0, tunnelTimer = null, shuttingDown = false;
function startTunnel() {
  if (process.env.TUNNEL === '0' || shuttingDown) return;
  if (!fs.existsSync(TUNNEL_EXE)) { console.log(`[터널] tools/${path.basename(TUNNEL_EXE)} 없음 → 같은 Wi-Fi 방식만 사용`); return; }
  if (!IS_WIN) { try { fs.chmodSync(TUNNEL_EXE, 0o755); } catch (e) {} } // 맥/리눅스: 실행 권한이 빠져 있으면 붙임
  tunnelTry++;
  tunnelState = 'starting';
  console.log(`[터널] 인터넷 주소 만드는 중... (10초 정도 걸려요)${tunnelTry > 1 ? ` [${tunnelTry}/${TUNNEL_TRIES}번째 시도]` : ''}`);
  // windowsHide를 쓰지 않음 → 서버 창(콘솔)을 같이 쓰므로 서버 창을 닫으면 터널도 함께 꺼짐
  let gotURL = false;
  try {
    tunnelProc = spawn(TUNNEL_EXE, ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${PORT}`]);
  } catch (e) { tunnelProc = null; tunnelGaveUp(`터널 프로그램을 실행하지 못함 (${e.code || e.message})`); return; }
  // 실행 자체가 실패해도(권한·손상된 파일 등) 서버가 같이 죽지 않게
  tunnelProc.on('error', e => {
    tunnelProc = null; clearTimeout(tunnelTimer);
    tunnelGaveUp(`터널 프로그램 실행 오류 (${e.code || e.message})`);
  });
  const onData = buf => {
    const m = String(buf).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (m && !tunnelURL) {
      gotURL = true; tunnelTry = 0; // 한 번 연결되면, 나중에 끊겨도 다시 처음부터 재시도
      clearTimeout(tunnelTimer);
      tunnelURL = m[0];
      tunnelState = 'on';
      console.log('');
      console.log(`[터널] 연결됨! 폰 주소: ${tunnelURL}/pad  (LTE/5G로도 접속 가능)`);
      console.log('');
      broadcast({ t: 'tunnel', url: tunnelURL, state: tunnelState });
    }
  };
  tunnelProc.stdout.on('data', onData);
  tunnelProc.stderr.on('data', onData);
  const me = tunnelProc;
  tunnelProc.on('exit', code => {
    if (tunnelProc !== me) return; // 실행 오류로 이미 정리됨
    clearTimeout(tunnelTimer);
    tunnelURL = null; tunnelProc = null;
    if (shuttingDown) return;
    console.log(`[터널] 종료됨 (code ${code})`);
    if (tunnelTry < TUNNEL_TRIES) {
      tunnelState = 'starting';
      broadcast({ t: 'tunnel', url: null, state: tunnelState });
      console.log('[터널] 3초 뒤 다시 연결해 볼게요...');
      setTimeout(startTunnel, 3000);
    } else tunnelGaveUp(gotURL ? '연결이 끊김' : `${TUNNEL_TRIES}번 시도했지만 주소를 못 받음`);
  });
  clearTimeout(tunnelTimer);
  tunnelTimer = setTimeout(() => {
    if (tunnelState === 'starting' && tunnelProc === me) {
      console.log('[터널] 30초 안에 주소를 못 받음 → 다시 시도');
      try { me.kill(); } catch (e) {} // exit 처리에서 재시도
    }
  }, 30000);
}
function tunnelGaveUp(why) {
  tunnelState = 'failed';
  console.log(`[터널] ${why} → 같은 Wi-Fi 방식으로 계속 사용 가능 (인터넷 확인 후 서버를 다시 켜면 재시도)`);
  broadcast({ t: 'tunnel', url: null, state: tunnelState });
}
function stopTunnel() { shuttingDown = true; clearTimeout(tunnelTimer); if (tunnelProc) { try { tunnelProc.kill(); } catch (e) {} } }
process.on('exit', stopTunnel);
// SIGHUP = 맥/리눅스에서 터미널 창을 닫을 때 → 터널도 같이 끄기 (윈도우는 지원 안 하는 신호가 있어 try)
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  try { process.on(sig, () => { stopTunnel(); process.exit(0); }); } catch (e) {}
}

// ---------- 보안: 운영자 전용 요청 구분 ----------
const ADMIN_ONLY = new Set(['/reset', '/phase', '/sim', '/shutdown', '/net']);
// 'localhost:3000' 처럼 이 PC를 가리키는 주소인지 (포트는 무시)
function isLocalHostName(h) {
  const host = String(h || '').toLowerCase().replace(/:\d+$/, '');
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
}
function isLocalAdmin(req) {
  const ip = req.socket.remoteAddress || '';
  const loopback = ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1';
  const viaTunnel = !!(req.headers['cf-connecting-ip'] || req.headers['cf-ray']);
  // 이 PC 브라우저에서 연 '다른 웹사이트'가 몰래 localhost로 요청하는 것 막기:
  //  - Host가 localhost가 아니면 거절 (DNS 리바인딩 방지)
  //  - 브라우저는 POST에 Origin을 붙임 → 게임 화면(localhost)에서 온 것만 허용
  if (!isLocalHostName(req.headers.host)) return false;
  const origin = req.headers.origin;
  if (origin !== undefined) {
    let oh = null;
    try { oh = new URL(origin).host; } catch (e) {}
    if (!oh || !isLocalHostName(oh)) return false;
  }
  return loopback && !viaTunnel;
}

function send(res, obj) { res.write(`data: ${JSON.stringify(obj)}\n\n`); }
function broadcast(obj) { for (const c of clients) send(c, obj); }
// 밖으로 보내는 자리표: 진짜 폰 번호(pid) 대신 사람마다 'p1','p2'… 가명만 (남의 pid로 흉내 내기 방지)
function publicSlots() {
  const alias = new Map(), out = {};
  for (const k of ALL_KEYS) {
    const pid = slots[k];
    if (pid && !alias.has(pid)) alias.set(pid, 'p' + (alias.size + 1));
    out[k] = pid ? alias.get(pid) : null;
  }
  return out;
}
const anyJoined = () => ALL_KEYS.some(k => slots[k]);
function slotsMsg() { return { t: 'slots', slots: publicSlots(), phase, mode, theme, match }; }
function keysOf(pid) { return pid ? ALL_KEYS.filter(k => slots[k] === pid) : []; }
function clearSlots() { for (const k of ALL_KEYS) slots[k] = null; }

function release(pid) {
  const ks = keysOf(pid);
  if (ks.length) { for (const k of ks) slots[k] = null; broadcast(slotsMsg()); }
}

setInterval(() => {
  const now = Date.now();
  let changed = false;
  for (const k of ALL_KEYS) {
    const pid = slots[k];
    if (pid && now - (lastSeen.get(pid) || 0) > TIMEOUT_MS) {
      slots[k] = null; changed = true;
      console.log(`[해제] ${k} 담당 신호 끊김`);
    }
  }
  if (changed) broadcast(slotsMsg());
}, 2000);

function localIPs() {
  const ips = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const n of list || []) {
      if (n.family === 'IPv4' && !n.internal) ips.push({ ip: n.address, name });
    }
  }
  // 일반 공유기/와이파이 대역을 먼저, 가상 어댑터는 뒤로
  const score = ({ ip, name }) => {
    let s = 0;
    if (/^192\.168\./.test(ip)) s += 3;
    else if (/^10\./.test(ip)) s += 2;
    else if (/^172\.(1[6-9]|2\d|3[01])\./.test(ip)) s += 1;
    if (/wi-?fi|wlan|무선|ethernet|이더넷|^en0$/i.test(name)) s += 2; // 맥은 보통 en0 = Wi-Fi
    if (/vEthernet|virtual|vmware|virtualbox|hyper-v|wsl|docker|loopback|bluetooth|^(utun|bridge|awdl|llw|vmnet|anpi)\d/i.test(name)) s -= 5;
    return -s;
  };
  return ips.sort((a, b) => score(a) - score(b)).map(x => x.ip);
}

function readBody(req, res, cb) {
  let body = '';
  req.on('data', c => { body += c; if (body.length > 4000) req.destroy(); });
  req.on('end', () => {
    let m = {};
    try { m = JSON.parse(body || '{}'); } catch (e) {}
    if (!m || typeof m !== 'object') m = {}; // 'null'·숫자 같은 본문도 빈 요청으로
    try { cb(m); }
    catch (e) {
      console.error('[요청 오류]', e.message);
      try { if (!res.headersSent) res.writeHead(500); res.end(); } catch (_) {}
    }
  });
}

function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const server = http.createServer((req, res) => {
  // 혹시 놓친 오류가 있어도 요청 하나 때문에 서버 전체가 꺼지지 않게
  try { handle(req, res); }
  catch (e) {
    console.error('[요청 오류]', e.message);
    try { if (!res.headersSent) res.writeHead(500); res.end(); } catch (_) {}
  }
});
function handle(req, res) {
  let url;
  try { url = new URL(req.url, 'http://x'); } catch (e) { res.writeHead(400); res.end(); return; }
  const p = url.pathname;

  if (p === '/events') {
    // X-Accel-Buffering / 초기 패딩: 터널(프록시)을 거쳐도 이벤트가 바로바로 전달되게
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write(`: ${' '.repeat(2048)}\n\n`);
    clients.add(res);
    send(res, slotsMsg());
    const keep = setInterval(() => res.write(': keep\n\n'), 15000);
    req.on('close', () => { clients.delete(res); clearInterval(keep); });
    return;
  }

  if (p === '/info') return json(res, 200, { ips: localIPs(), port: PORT, tunnel: tunnelURL, tunnelState });

  // 운영자 전용 기능(자리 초기화·게임 단계 알림)은 이 PC에서 연 게임 화면만 사용 가능.
  // 인터넷 터널로 들어온 요청은 cloudflared가 127.0.0.1에서 전달하지만 cf-* 헤더가 붙어 있어 구분됨.
  if (req.method === 'POST' && ADMIN_ONLY.has(p) && !isLocalAdmin(req)) {
    return json(res, 403, { ok: false, reason: 'admin-only' });
  }

  if (req.method === 'POST') {
    return readBody(req, res, m => {
      const pid = typeof m.pid === 'string' ? m.pid.slice(0, 40) : null;

      if (p === '/join') {
        // 협동: { dir } · 4vs4: { team, dirs:[1개] } · 2vs2: { team, dirs:[세로 1개, 가로 1개] }
        if (!pid) return json(res, 400, { ok: false });
        let dirs = Array.isArray(m.dirs) ? m.dirs : [m.dir];
        dirs = [...new Set(dirs)].filter(d => DIRS.includes(d));
        const team = match === 'coop' ? '' : (TEAMS.includes(m.team) ? m.team : null);
        const okShape = match === 'vs2'
          ? dirs.length === 2 && dirs.some(d => VERT.includes(d)) && dirs.some(d => HORI.includes(d))
          : dirs.length === 1;
        if (team === null || !okShape) return json(res, 400, { ok: false, reason: 'shape', match });
        lastSeen.set(pid, Date.now());
        const want = dirs.map(d => team ? `${team}_${d}` : d);
        const mine = keysOf(pid);
        if (mine.length === want.length && want.every(k => mine.includes(k))) return json(res, 200, { ok: true, keys: mine });
        if (want.some(k => slots[k] && slots[k] !== pid)) return json(res, 409, { ok: false, reason: 'taken' });
        for (const k of mine) slots[k] = null;
        for (const k of want) slots[k] = pid;
        console.log(`[참가] ${want.join(' + ')} 담당 입장`);
        broadcast(slotsMsg());
        return json(res, 200, { ok: true, keys: want });
      }

      if (p === '/swipe') {
        if (!pid) return json(res, 400, { ok: false });
        lastSeen.set(pid, Date.now());
        const mine = keysOf(pid);
        if (!mine.length) return json(res, 200, { ok: false, reason: 'noslot' });
        const kind = ['shake', 'drag', 'tap'].includes(m.kind) ? m.kind : 'drag';
        // 2vs2: 내 자리 중 그 방향 자리로. 내 방향이 아니면 첫 자리로 보내서 게임 화면이 '그 방향 아님'을 표시
        const key = mine.find(k => dirOfKey(k) === m.dir) || mine[0];
        if (DIRS.includes(m.dir)) broadcast({ t: 'swipe', slot: key, dir: m.dir, kind });
        return json(res, 200, { ok: true, net: netFor(teamOfKey(key)) });
      }

      if (p === '/ping') {
        if (pid) lastSeen.set(pid, Date.now());
        // 폰은 SSE 대신 이 응답으로 상태를 받음 (인터넷 터널은 SSE를 버퍼링해서)
        const mine = keysOf(pid);
        const team = mine.length ? teamOfKey(mine[0]) : '';
        let poke = null;
        for (const k of mine) {
          if (!pokes.has(k)) continue;
          const pk = pokes.get(k); pokes.delete(k);
          if (Date.now() - pk.at <= 6000) poke = pk;
        }
        return json(res, 200, {
          ok: true, keys: mine, team, dirs: mine.map(dirOfKey), dir: mine.length ? dirOfKey(mine[0]) : null,
          slots: publicSlots(), phase, mode, theme, match, net: netFor(team), poke: poke && { from: poke.from },
        });
      }

      // 폰의 '지금 시작' 버튼 (빈 자리는 게임 화면의 도우미 봇이 맡음)
      if (p === '/start') {
        if (pid) lastSeen.set(pid, Date.now());
        if (!keysOf(pid).length) return json(res, 200, { ok: false, reason: 'noslot' });
        if (phase !== 'lobby' && phase !== 'result') return json(res, 200, { ok: false, reason: 'playing' });
        broadcast({ t: 'start', by: keysOf(pid)[0] });
        return json(res, 200, { ok: true });
      }

      // 협동 / 2vs2 / 4vs4 바꾸기: 게임 중엔 불가. 자리 모양이 달라지므로 바꾸면 모든 자리를 비우고 다시 고름.
      // 이미 참가한 사람이 있으면 참가한 폰 또는 이 PC의 게임 화면(V키)만 바꿀 수 있음 (구경꾼이 팀을 흩어 놓지 못하게).
      // 아무도 참가 안 했으면 누구나 (첫 사람이 고르고 들어감)
      if (p === '/match') {
        if (pid) lastSeen.set(pid, Date.now());
        if (!MATCHES.includes(m.match)) return json(res, 400, { ok: false });
        if (anyJoined() && !keysOf(pid).length && !isLocalAdmin(req)) return json(res, 200, { ok: false, reason: 'locked', match });
        if (phase !== 'lobby' && phase !== 'result') return json(res, 200, { ok: false, reason: 'playing', match });
        if (match !== m.match) {
          match = m.match; clearSlots();
          console.log(`[대결] ${{ coop: '4인 협동', vs2: '2vs2', vs4: '4vs4' }[match]}`);
          broadcast(slotsMsg());
        }
        return json(res, 200, { ok: true, match });
      }

      // 모드 바꾸기 (일반전/아이템전): 참가자 폰 또는 이 PC의 게임 화면(M키), 게임 중엔 불가
      if (p === '/mode') {
        if (pid) lastSeen.set(pid, Date.now());
        if (!keysOf(pid).length && !isLocalAdmin(req)) return json(res, 200, { ok: false, reason: 'noslot' });
        if (m.mode !== 'normal' && m.mode !== 'item') return json(res, 400, { ok: false });
        if (phase !== 'lobby' && phase !== 'result') return json(res, 200, { ok: false, reason: 'playing', mode });
        if (mode !== m.mode) { mode = m.mode; console.log(`[모드] ${mode === 'item' ? '아이템전' : '일반전'}`); broadcast(slotsMsg()); }
        return json(res, 200, { ok: true, mode });
      }

      // 테마 바꾸기: 참가자 폰 또는 이 PC의 게임 화면(⚙ 설정·T키), 게임 중에도 가능
      if (p === '/theme') {
        if (pid) lastSeen.set(pid, Date.now());
        if (!keysOf(pid).length && !isLocalAdmin(req)) return json(res, 200, { ok: false, reason: 'noslot', theme });
        if (!THEMES.includes(m.theme)) return json(res, 400, { ok: false });
        if (theme !== m.theme) { theme = m.theme; console.log(`[테마] ${{ classic: '크림', neon: '네온' }[theme]}`); broadcast(slotsMsg()); }
        return json(res, 200, { ok: true, theme });
      }

      // 콕 찌르기: 다른 방향 담당 폰을 진동시키고 게임 화면 카드도 흔들기
      if (p === '/poke') {
        if (pid) lastSeen.set(pid, Date.now());
        // 같은 팀의 다른 방향만 찌를 수 있음 (m.to = 방향)
        const mine = keysOf(pid);
        if (!mine.length || !DIRS.includes(m.to)) return json(res, 200, { ok: false });
        const team = teamOfKey(mine[0]);
        const toKey = team ? `${team}_${m.to}` : m.to;
        if (mine.includes(toKey)) return json(res, 200, { ok: false });
        if (Date.now() - (lastPoke.get(pid) || 0) < 700) return json(res, 200, { ok: false, reason: 'tooFast' });
        lastPoke.set(pid, Date.now());
        const from = dirOfKey(mine[0]);
        if (slots[toKey]) pokes.set(toKey, { from, at: Date.now() });
        broadcast({ t: 'poke', from: mine[0], to: toKey });
        return json(res, 200, { ok: true, bot: !slots[toKey] });
      }

      if (p === '/leave') {
        if (pid) release(pid);
        return json(res, 200, { ok: true });
      }

      // 게임 화면 → 서버
      if (p === '/phase') {
        if (typeof m.phase === 'string') { phase = m.phase.slice(0, 20); broadcast(slotsMsg()); }
        return json(res, 200, { ok: true });
      }
      if (p === '/net') {
        const team = TEAMS.includes(m.team) ? m.team : '';
        nets[team] = { on: !!m.on, fill: Number(m.fill) || 0, need: Number(m.need) || 20 };
        return json(res, 200, { ok: true });
      }
      // 게임 화면 ⚙ 설정의 '게임 종료' 버튼 (이 PC에서만 가능)
      if (p === '/shutdown') {
        console.log('[종료] 게임 화면에서 종료 요청 → 서버와 터널을 끕니다.');
        broadcast({ t: 'shutdown' });
        json(res, 200, { ok: true });
        setTimeout(() => { stopTunnel(); process.exit(0); }, 400);
        return;
      }
      if (p === '/reset') {
        clearSlots();
        phase = 'lobby';
        console.log('[초기화] 자리 배정 초기화');
        broadcast({ t: 'reset' });
        broadcast(slotsMsg());
        return json(res, 200, { ok: true });
      }

      // 키보드 테스트용: 게임 화면이 직접 swipe를 흉내낼 때
      if (p === '/sim') {
        if (ALL_KEYS.includes(m.slot) && DIRS.includes(m.dir)) broadcast({ t: 'swipe', slot: m.slot, dir: m.dir, sim: true });
        return json(res, 200, { ok: true });
      }

      return json(res, 404, { ok: false });
    });
  }

  const rel = p === '/' ? '/index.html' : p === '/pad' ? '/pad.html' : p;
  // 깨진 주소(%E0%A4%A)나 %00이 섞인 주소는 오류로 서버가 꺼지지 않게 바로 거절
  let decoded;
  try { decoded = decodeURIComponent(rel); } catch (e) { res.writeHead(400); res.end(); return; }
  if (decoded.includes('\0')) { res.writeHead(400); res.end(); return; }
  const file = path.normalize(path.join(PUBLIC_DIR, decoded));
  // public 폴더 바깥 파일은 절대 내보내지 않음 (예: ../server.js, ../public2/...)
  if (file !== PUBLIC_DIR && !file.startsWith(PUBLIC_DIR + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

server.listen(PORT, () => { // 호스트 미지정 = IPv4/IPv6 모두 수신 (localhost가 ::1로 풀려도 접속됨)
  const ips = localIPs();
  console.log('');
  console.log('==============================================');
  console.log('  4인 협동 미로 탈출 - 서버 실행 중');
  console.log('==============================================');
  console.log(`  게임 화면 (이 PC 브라우저): http://localhost:${PORT}`);
  console.log(`  같은 Wi-Fi용 폰 주소: http://${ips[0] || 'PC-IP'}:${PORT}/pad`);
  if (ips.length > 1) console.log(`  다른 IP 후보: ${ips.slice(1).join(', ')}`);
  console.log('');
  console.log('  * 인터넷 터널이 연결되면 QR이 자동으로 인터넷 주소로 바뀌어요 (LTE 접속 가능).');
  console.log('  * 터널이 안 되면 폰과 PC가 같은 Wi-Fi에 있어야 합니다.');
  if (IS_WIN) console.log('  * 처음 실행 시 Windows 방화벽 창이 뜨면 "허용"을 눌러주세요.');
  else console.log('  * 맥: "들어오는 네트워크 연결 허용" 창이 뜨면 "허용"을 눌러주세요.');
  console.log(`  종료: ${IS_WIN ? '게임종료.bat' : '게임종료.command'} 실행, 또는 이 창 닫기`);
  console.log('==============================================');
  console.log('');
  startTunnel();
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') {
    console.log('');
    console.log(`[오류] ${PORT}번 포트를 이미 다른 프로그램이 쓰고 있어요.`);
    console.log('  - 게임 서버 창이 이미 하나 켜져 있는지 확인하고 닫아주세요.');
    console.log(`  - 그래도 안 되면 ${IS_WIN ? '게임종료.bat' : '게임종료.command'} 을 실행한 뒤 다시 켜주세요.`);
    console.log('');
  } else console.error('[오류]', e.message);
  process.exit(1);
});
