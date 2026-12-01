// 4인 협동 미로 탈출 - 게임 화면
'use strict';

// ---------------- 데이터 ----------------
// 난이도마다 맵 여러 개 — 스테이지 시작 때 무작위로 하나 (같은 맵 연속 방지). 첫 번째는 원래 맵.
// 추가 맵은 원래 맵과 크기·경로 길이·꺾임 수가 비슷하도록 골라서 만든 것
const STAGES = [
  { name: '쉬움', maps: [
    ["###########","#S..#...#.#","###.#.#.#.#","#...#.#...#","#.###.###.#","#.#...#...#","#.#.###.###","#...#....E#","###########"],
    ["###########","#S..#.....#","###.###.#.#","#.#.#...#.#","#.#.#.###.#","#...#.#...#","#.###.#.###","#.....#..E#","###########"],
    ["###########","#S#.......#","#.###.###.#","#...#.#...#","###.#.#.###","#...#.#...#","#.###.###.#","#.....#..E#","###########"],
    ["###########","#S..#.....#","###.###.#.#","#...#...#.#","#.###.###.#","#.#...#...#","#.#.###.###","#...#....E#","###########"],
    ["###########","#S#.......#","#.#####.#.#","#...#...#.#","###.#.###.#","#...#...#.#","#.#####.#.#","#.......#E#","###########"],
    ["###########","#S..#.....#","###.#.###.#","#...#.#.#.#","#.###.#.#.#","#.#...#...#","#.#.###.###","#...#....E#","###########"],
  ] },
  { name: '보통', maps: [
    ["###############","#S..#.....#...#","###.###.#.###.#","#...#...#.....#","#.###.#######.#","#.#.....#.#...#","#.#####.#.#.###","#...#...#...#.#","###.#.###.###.#","#.....#......E#","###############"],
    ["###############","#S......#...#.#","#######.#.#.#.#","#.#...#.#.#...#","#.#.#.#.#.###.#","#...#...#.#...#","#.#######.#.#.#","#...#.....#...#","###.#.#####.###","#.....#......E#","###############"],
    ["###############","#S......#.....#","#######.###.#.#","#.....#.#...#.#","#.#.###.#.###.#","#.#.....#.#...#","#.#######.#.###","#...#...#.#.#.#","###.#.#.#.#.#.#","#.....#...#..E#","###############"],
    ["###############","#S#.....#.....#","#.###.#.#.###.#","#.....#...#.#.#","###########.#.#","#...#...#...#.#","#.#.#.#.#.#.#.#","#.#...#...#...#","#.#############","#............E#","###############"],
    ["###############","#S#...........#","#.###.#.#.###.#","#...#.#...#...#","###.###.###.###","#...#...#...#.#","#.###.###.###.#","#.....#...#...#","#######.###.#.#","#...........#E#","###############"],
    ["###############","#S..#.......#.#","###.###.###.#.#","#.#...#...#...#","#.###.#.#.###.#","#.....#.#...#.#","#.#########.#.#","#.#.....#...#.#","#.###.#.#.###.#","#.....#...#..E#","###############"],
  ] },
  { name: '어려움', maps: [
    ["#####################","#S#...........#...#.#","#.###.#######.#.#.#.#","#...#.....#.....#.#.#","###.###.#.#.#####.#.#","#.#...#.#.#.#...#...#","#.###.###.###.#.###.#","#...#...#.#...#.#.#.#","#.#.###.#.#.###.#.#.#","#.#.....#...#...#...#","#.###########.###.###","#.............#....E#","#####################"],
    ["#####################","#S..#...........#...#","###.#.#.#######.#.#.#","#...#.#.#.....#...#.#","#.###.###.###.#####.#","#...#.....#...#.....#","###.#######.###.#####","#.#...#...#.#...#...#","#.###.#.#.#.#.#####.#","#.#...#.#.#.#.#.....#","#.#.###.#.#.#.#.###.#","#.......#...#...#..E#","#####################"],
    ["#####################","#S#...#.......#.....#","#.###.#.###.#.#.###.#","#...#.....#.#.#...#.#","###.#######.#.###.#.#","#...#.......#.....#.#","#.###.#############.#","#.#.....#.........#.#","#.#####.#.#######.#.#","#.#.....#.#...#.#...#","#.#.#####.#.#.#.#####","#...#.......#......E#","#####################"],
    ["#####################","#S#.......#.........#","#.#####.#.#####.###.#","#...#...#.....#...#.#","###.#.#######.#.#.#.#","#.#...#.#.....#.#.#.#","#.#####.#.#####.#.#.#","#...#...#.#...#...#.#","#.#.#.#.#.#.#.#.###.#","#.#...#...#.#.#.#...#","#.#########.#.#.#.###","#...........#...#..E#","#####################"],
    ["#####################","#S..#.......#.......#","###.#####.#.#.#####.#","#...#...#.#...#...#.#","#.###.#.#.#####.###.#","#.#...#...#...#.....#","#.#.#.#####.#.#.#####","#.#.#.......#.#...#.#","#.#.#########.###.#.#","#.#...#...#...#...#.#","#.#####.#.#.###.###.#","#.......#...#......E#","#####################"],
    ["#####################","#S#.......#.........#","#.#.#####.###.#####.#","#.#...#.....#...#...#","#.###.#####.###.#.###","#...#...#...#...#.#.#","###.###.#.###.###.#.#","#.#.#...#.#...#.#...#","#.#.#.###.#.#.#.###.#","#.#...#.#.#.#.#.....#","#.#####.#.###.#.#####","#.............#....E#","#####################"],
  ] },
];

const DIRS = ['up', 'right', 'down', 'left'];
const P = {
  up:    { label: '위',     arrow: '↑', color: '#FF6B6B', dx: 0,  dy: -1, note: 659 },
  right: { label: '오른쪽', arrow: '→', color: '#FFB547', dx: 1,  dy: 0,  note: 587 },
  down:  { label: '아래',   arrow: '↓', color: '#2EC4B6', dx: 0,  dy: 1,  note: 440 },
  left:  { label: '왼쪽',   arrow: '←', color: '#7C6CF2', dx: -1, dy: 0,  note: 523 },
};
// ---------------- 테마 ----------------
// classic = 크림(기본), neon = 네온 회로. 색은 여기서만 바꾸면 화면 전체에 반영됨
const THEMES = {
  classic: {
    // 인쇄된 보드게임: 미색 종이 + 먹색 잉크 + 리소그래프 4색 (판이 살짝 어긋난 파랑 판)
    // 그림자 대신 잉크 테두리, 둥근 카드 대신 거의 각진 판
    label: '크림', neon: false, dark: false, print: true, padK: 0.025,
    font: '"Do Hyeon","IBM Plex Sans KR","Pretendard","Noto Sans KR","Malgun Gothic",sans-serif',
    dirs: { up: '#FF4F7B', right: '#FFC21A', down: '#12A06A', left: '#2D6BFF' },
    // 방향 색 판 위 글자색 (노랑·분홍·초록은 먹색, 파랑은 종이색이 잘 읽힘)
    dirInk: { up: '#1E1B18', right: '#1E1B18', down: '#1E1B18', left: '#FBF7EE' },
    bg: '#EFE6D2', ink: '#1E1B18', muted: '#5E564B', floor: '#F8F2E4', line: '#DCD0B6',
    wall: '#1E1B18', wallShade: '#2D6BFF', exit: '#12A06A', exitInk: '#1E1B18', panel: '#F8F2E4',
    shadowRGB: '30,27,24', dimRGB: '239,230,210', good: '#0B7A50', track: '#E0D4BA',
    frozenFill: '#E3ECFF', frozenTrack: '#C3D4FF', chipBg: '#FFC21A', chipInk: '#1E1B18',
    charFill: '#FBF7EE', charLine: '#1E1B18', charEye: '#1E1B18', badgeFill: '#F8F2E4',
    iceFill: '#C9ECFF', startMark: 'rgba(30,27,24,.08)', popupStroke: '#F8F2E4',
    danger: '#D42A3A', record: '#FF4F7B', emptyCard: 'rgba(248,242,228,.7)',
  },
  neon: {
    label: '네온', neon: true, dark: true, charGlow: true, padK: 0.025,
    font: '"Chakra Petch","IBM Plex Sans KR","Pretendard","Noto Sans KR","Malgun Gothic",sans-serif',
    dirs: { up: '#FF8FB7', right: '#F2B33A', down: '#4CF0C4', left: '#A77BFF' },
    bg: '#020711', bgTop: '#0B2342', ink: '#EAF2FF', muted: '#8FA3C8', floor: '#081129', line: 'rgba(127,140,255,.28)',
    wall: '#121C40', wallShade: '#0A1029', edgeA: '#58D5F2', edgeB: '#A77BFF',
    exit: '#4CF0C4', exitInk: '#03141A', panel: '#0B1330', panelTop: '#141D40',
    shadowRGB: '0,0,0', dimRGB: '2,7,17', good: '#4CF0C4', track: 'rgba(127,140,255,.16)',
    frozenFill: '#0E2152', frozenTrack: 'rgba(91,155,255,.25)', chipBg: 'rgba(255,200,61,.16)', chipInk: '#FFD86B',
    charFill: '#0E1838', charLine: '#58D5F2', charEye: '#EAF2FF', badgeFill: '#0D1532',
    iceFill: '#C9ECFF', startMark: 'rgba(88,213,242,.14)', popupStroke: '#020711',
    danger: '#FF6B7A', record: '#FFB347', emptyCard: 'rgba(11,19,48,.6)',
  },
  nature: {
    // 자연: 게임 지도처럼 내려다본 숲속 산울타리 미로. 이끼 낀 풀밭 길 + 짙은 울타리 + 따뜻한 등불
    // 방향 색은 꽃 빛깔(장미·해바라기·물빛·라벤더), 판은 양피지 + 짙은 울타리 초록 테두리
    label: '자연', nature: true, dark: false, padK: 0.025,
    font: '"Gowun Batang","Pretendard","Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif',
    dirs: { up: '#D9475E', right: '#F0B02C', down: '#2F86C8', left: '#8B5CC8' },
    dirInk: { up: '#FFFFFF', right: '#3A2A05', down: '#FFFFFF', left: '#FFFFFF' },
    bg: '#13210E', ink: '#1F2A14', muted: '#4F5A3F', floor: '#4B5A29', line: '#D3C6A2',
    wall: '#1C3115', wallShade: '#050A03', exit: '#F0B02C', exitInk: '#3A2A05', panel: '#EDD9AE', cardLine: '#2A4219',
    shadowRGB: '5,10,3', dimRGB: '10,16,8', good: '#2E7D32', track: '#E2D6B6',
    frozenFill: '#E4F1FB', frozenTrack: '#C4DDF2', chipBg: '#F0B02C', chipInk: '#3A2A05',
    charFill: '#FFFFFF', charLine: '#22331A', charEye: '#22331A', badgeFill: '#F4EBD3',
    iceFill: 'rgba(190,225,245,.55)', startMark: 'rgba(255,230,160,.14)', popupStroke: '#1F2A14',
    danger: '#C8372D', record: '#D9475E', emptyCard: 'rgba(244,235,211,.78)', wallInk: '#F4EBD3',
  },
};
const C = {};
let themeName = 'classic';
function applyTheme(name) {
  if (!THEMES[name]) name = 'classic';
  themeName = name;
  for (const k of Object.keys(C)) delete C[k]; // 이전 테마에만 있던 값(nature·print 등)이 남지 않게
  Object.assign(C, THEMES[name]);
  FONT = C.font;
  for (const d of DIRS) P[d].color = C.dirs[d];
  try { localStorage.setItem('maze-theme', name); } catch (e) {}
  document.documentElement.dataset.theme = name;
  const sel = document.getElementById('themeSel');
  if (sel) sel.value = name;
  bgCache = null; mazeCache = null; frameCache = null;
  if (themeReady) layout();
}
let bgCache = null, mazeCache = null, frameCache = null, themeReady = false;
// 아이템전 아이템: detour = 최단 경로에서 벗어났다 돌아오는 데 드는 추가 칸수(왕복)
const ITEM = {
  star:  { icon: '⭐', color: '#FFC83D', ink: '#B87A00', name: '별',     desc: '기록 -4초',       short: '기록 -4초',  label: '−4초',     detour: 4 },
  glass: { icon: '⏳', color: '#5B9BFF', ink: '#2F6FD6', name: '모래시계', desc: '타이머 2초 정지', short: '타이머 정지', label: '2초 정지', detour: 2 },
  boost: { icon: '🚀', color: '#FF7A45', ink: '#D9541E', name: '로켓',   desc: '출구 쪽 5칸 질주', short: '5칸 질주',  label: '질주!', detour: 2 },
};
// 대결 아이템전 전용: 상대 팀 방해 (대결은 먼저 탈출하는 경주라 기록 −4초·타이머 정지는 의미 없음)
ITEM.freeze = { icon: '❄', color: '#38BDF8', ink: '#0E7BB0', name: '얼리기',   desc: '상대 팀 2초 멈춤',     short: '상대 얼리기', label: '상대 얼림', detour: 2 };
ITEM.swap   = { icon: '🔀', color: '#A855F7', ink: '#7A2FC2', name: '뒤죽박죽', desc: '상대 팀 3초 방향 반대', short: '상대 뒤죽박죽', label: '상대 뒤죽박죽', detour: 2 };
const FREEZE_MS = 2000, SWAP_MS = 3000;
const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
const ITEM_KEYS = ['star', 'glass', 'boost'];
const VS_ITEM_KEYS = ['boost', 'freeze', 'swap'];
const itemKeys = () => (state === 'lobby' ? match : runMatch) !== 'coop' ? VS_ITEM_KEYS : ITEM_KEYS;
const ITEM_COUNT = [1, 2, 3]; // 쉬움/보통/어려움 스테이지당 아이템 수
const BOOST_STEPS = 5, BOOST_MS = 75; // 부스트: 출구 쪽으로 5칸 자동 질주, 한 칸 75ms
const ITEM_MIN_EXIT = 6;
// 미로 기믹 (스테이지 1/2/3) — 1은 없음, 2는 블랙홀 한 쌍, 3은 블랙홀 한 쌍 + 얼음 한 구간
const HOLE_PAIRS = [0, 1, 1];
const ICE_SEGS = [0, 0, 1];
const ICE_LEN = 3, ICE_MS = 80;     // 얼음 칸 수, 한 칸 미끄러지는 시간
const HOLE_COLORS = ['#8B5CF6', '#14B8A6'];
// 그물 덫: 출구 가는 최단 길 위(통로 칸)에 하나. 밟으면 못 움직이고, 다같이 흔든 횟수가 NET_NEED에 닿으면 풀림.
// 그물을 피해 돌아가는 길도 꼭 있게 둠(돌아가면 NET_DETOUR칸 더). 도우미 봇은 그물로 가서 같이 흔들어 줌.
const NET_COUNT = [1, 1, 1];
const NET_NEED = 20;              // 다같이 흔든 횟수 합계 (4명이면 1명당 5번꼴)
const NET_BOT_MS = 1100;          // 도우미 봇이 한 번 흔드는 간격
const NET_DETOUR = [[4, 12], [3, 16], [1, 99]];
const NET_COLOR = '#E8833A', NEON_NET = '#FF4FD8';
const netColor = () => C.neon ? NEON_NET : NET_COLOR; // 네온은 밧줄 대신 자주빛 레이저 그물 // 아이템으로 갈라지는 지점이 출구에서 최소 이만큼 떨어져 있어야 함
let FONT = THEMES.classic.font;
// 미리보기(vercel) 배포본은 처음 열면 네온, 평소(로컬 서버)는 크림
const DEFAULT_THEME = /.vercel.app$/.test(location.hostname) ? 'neon' : 'classic';
try { applyTheme(localStorage.getItem('maze-theme') || DEFAULT_THEME); } catch (e) { applyTheme(DEFAULT_THEME); }
// 캔버스는 웹 글꼴을 스스로 불러오지 않아서, 크림 테마 제목 글꼴(도현)을 미리 받아 둠
// 자연 테마 글꼴(고운바탕, 양피지와 어울리는 바탕체)도 같은 이유로 미리 받아 둠
if (document.fonts) {
  Promise.all(['400 32px "Do Hyeon"', '400 32px "Gowun Batang"', '700 32px "Gowun Batang"'].map(f => document.fonts.load(f, '가A')))
    .then(() => { mazeCache = null; }).catch(() => {});
}

// ---------------- 상태 ----------------
const cv = document.getElementById('c');
// 캔버스 흐림(ctx.filter)을 지원하는지: 안 되는 브라우저(일부 Safari)는 그림자 번짐으로 비슷하게
const CANVAS_BLUR = (() => { try { const g = document.createElement('canvas').getContext('2d'); g.filter = 'blur(2px)'; return g.filter === 'blur(2px)'; } catch (e) { return false; } })();
function blurOn(g, px, color) {
  if (CANVAS_BLUR) { g.filter = `blur(${px}px)`; return; }
  g.shadowColor = color || 'rgba(0,0,0,.5)'; g.shadowBlur = px * 2; g.shadowOffsetX = g.shadowOffsetY = 0;
}
function blurOff(g) {
  if (CANVAS_BLUR) { g.filter = 'none'; return; }
  g.shadowColor = 'rgba(0,0,0,0)'; g.shadowBlur = 0;
}
let ctx = cv.getContext('2d'); // 네온 미로·배경을 미리 그려둘 때 잠깐 다른 캔버스로 바꿔 씀
let W = 0, H = 0, DPR = 1;

let state = 'lobby';         // lobby | countdown | play | clear | result
let stateT = 0;              // 상태 진입 시각(ms)
let stageIdx = 0;
let maze = null;             // { grid, cols, rows, start, exit }
let slots = { up: null, right: null, down: null, left: null };
let connected = false;

let char = { x: 0, y: 0, fx: 0, fy: 0, t0: 0, face: 'right', bump: null, by: null };
const MOVE_MS = 120;
let queue = [];
let trail = [];
let particles = [];
let stageStart = 0;
let stageTimes = [];
let stats = {};
let lastActivity = performance.now();
let bestTotal = null;         // 지금 모드의 최고 기록
let mode = 'normal';           // 폰에서 고른 모드 (서버가 알려줌): 'normal' | 'item'
let runMode = 'normal';        // 진행 중인 판의 모드 (시작할 때 고정)
let items = [];                // 아이템전: { x, y, type, dist, taken }
let freezes = [];              // 모래시계 시간 정지 구간 [시작, 끝]
let stageBonus = 0;            // 이번 스테이지에서 별로 줄인 ms
let runItems = { count: 0, saved: 0 };
let botTarget = null;
let seenGimmick = {};          // 이번 판에서 처음 밟을 때만 안내 문구
let holeFx = null;             // 화이트홀에서 튀어나올 때 고리          // 사람이 아이템 쪽으로 가면 도우미도 그 아이템을 목표로
let popups = [];               // 아이템 먹을 때 떠오르는 글자
let newRecord = false;

function makeCards() { const c = {}; for (const d of DIRS) c[d] = { pulse: 0, shake: 0, wrong: 0 }; return c; }
let cards = makeCards();

// ---------------- 대결 모드 (2vs2 / 4vs4) ----------------
// 두 팀이 같은 미로를 동시에 품. 팀마다 캐릭터·입력 대기열·도우미 봇·그물 상태가 따로 있음.
// 아래 함수들은 원래 '지금 팀' 전역 변수(char, queue, slots...)로 동작하므로,
// withTeam(i, fn)으로 그 팀 상태를 전역에 꺼내 놓고 fn을 실행한 뒤 다시 넣어 둠. 협동은 팀 0 하나만 씀.
let match = 'coop';            // 서버(폰)에서 고른 대결 방식: 'coop' | 'vs2' | 'vs4'
let runMatch = 'coop';         // 진행 중인 판의 방식 (시작할 때 고정)
let allSlots = {};             // 서버 자리 그대로 ('up' 또는 'A_up' → pid)
let score = [0, 0];            // 팀별 스테이지 승수
let stageWinners = [];         // 스테이지마다 이긴 팀 번호 (건너뛰면 null)
const WIN_NEED = 2;            // 먼저 2승하면 승리 (3판 2선승)
const TEAM = [
  { key: 'A', name: '1팀', color: '#FF5A5F' },
  { key: 'B', name: '2팀', color: '#3B82F6' },
];
const vsOn = () => (state === 'lobby' ? match : runMatch) !== 'coop';
const keyFor = (ti, d) => match === 'coop' ? d : `${TEAM[ti].key}_${d}`;
function parseSlot(k) {
  if (typeof k === 'string' && k.includes('_')) return { ti: k[0] === 'B' ? 1 : 0, d: k.slice(2) };
  return { ti: 0, d: k };
}
function freshTeam() {
  return {
    char: { x: 0, y: 0, fx: 0, fy: 0, t0: 0, face: 'right', bump: null, by: null },
    queue: [], trail: [], popups: [], items: [], itemRings: [], cards: makeCards(), stats: {},
    slots: { up: null, right: null, down: null, left: null },
    botPlan: null, waitHuman: null, lastBotDir: null, botTarget: null,
    netFx: null, holeFx: null, netOn: null, seenGimmick: {}, mnet: null, mazeCache: null,
  };
}
const teams = [freshTeam(), freshTeam()];
let curTeam = 0;
function saveTeam(i) {
  const T = teams[i];
  T.char = char; T.queue = queue; T.trail = trail; T.popups = popups; T.items = items; T.itemRings = itemRings;
  T.cards = cards; T.stats = stats; T.slots = slots; T.botPlan = botPlan; T.waitHuman = waitHuman;
  T.lastBotDir = lastBotDir; T.botTarget = botTarget; T.netFx = netFx; T.holeFx = holeFx; T.netOn = netOn;
  T.seenGimmick = seenGimmick; T.mazeCache = mazeCache;
  if (maze) T.mnet = maze.net;
}
function loadTeam(i) {
  const T = teams[i];
  char = T.char; queue = T.queue; trail = T.trail; popups = T.popups; items = T.items; itemRings = T.itemRings;
  cards = T.cards; stats = T.stats; slots = T.slots; botPlan = T.botPlan; waitHuman = T.waitHuman;
  lastBotDir = T.lastBotDir; botTarget = T.botTarget; netFx = T.netFx; holeFx = T.holeFx; netOn = T.netOn;
  seenGimmick = T.seenGimmick; mazeCache = T.mazeCache;
  if (maze) maze.net = T.mnet;
  curTeam = i;
}
// i번 팀 상태로 fn 실행 (대결이면 화면 배치도 그 팀 쪽 절반으로)
function withTeam(i, fn) {
  const prev = curTeam, lc = L.card, la = L.area;
  if (i !== prev) { saveTeam(prev); loadTeam(i); }
  if (vsOn() && L.vs) { L.card = L.vs[i].card; L.area = L.vs[i].area; }
  try { return fn(); }
  finally { if (i !== prev) { saveTeam(i); loadTeam(prev); } L.card = lc; L.area = la; }
}
const teamIdx = () => vsOn() ? [0, 1] : [0];

const bestKey = m => m === 'item' ? 'maze-best-item' : 'maze-best';
function readBest(m) { try { const b = Number(localStorage.getItem(bestKey(m))); return b > 0 ? b : null; } catch (e) { return null; } }
bestTotal = readBest('normal');

// ---------------- 유틸 ----------------
// 게임 시계: 일시정지 중에는 멈춤 → 타이머·봇·기믹·애니메이션이 모두 그 자리에 섬
let pausedAt = 0, pausedTotal = 0;
const now = () => (pausedAt || performance.now()) - pausedTotal;
function resumeClock() { if (pausedAt) { pausedTotal += performance.now() - pausedAt; pausedAt = 0; } syncPauseUI(); }
function canPause() { return state === 'countdown' || state === 'play' || state === 'clear'; }
function togglePause() {
  if (pausedAt) { resumeClock(); post('/phase', { phase: state }); return; }
  if (!canPause()) return;
  pausedAt = performance.now(); syncPauseUI();
  if (state === 'countdown') { stopCountVoice(); voiceCount = false; } // 다시 이어갈 땐 남은 숫자를 삐 소리로
  post('/phase', { phase: 'pause' });
}
function syncPauseUI() {
  const b = document.getElementById('pauseBtn');
  if (b) b.textContent = pausedAt ? '▶ 계속하기 (P)' : '⏸ 일시정지 (P)';
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOut = t => 1 - Math.pow(1 - t, 3);
function fmt(ms) {
  if (ms == null) return '--:--.--';
  const s = ms / 1000, m = Math.floor(s / 60), r = s - m * 60;
  return `${String(m).padStart(2, '0')}:${r.toFixed(2).padStart(5, '0')}`;
}
// 미리보기 전용(서버 없이 정적 호스팅, 예: vercel.app 또는 주소 끝 ?demo): 서버와 주고받지 않고 화면만 확인
// 폰 연결은 안 되지만 설정(⚙)의 "봇만으로 진행하기"로 게임 화면을 볼 수 있음
const STATIC_DEMO = /.vercel.app$/.test(location.hostname) || new URLSearchParams(location.search).has('demo');
// 미리보기(서버 없음): 서버가 하던 일 중 화면에서 바꾸는 것(게임 방식·대결 방식)은 여기서 바로 처리
function demoPost(path, b) {
  const free = state === 'lobby' || state === 'result'; // 서버와 같은 규칙: 대기·결과 화면에서만 바꿈
  if (path === '/mode') { if (!free || !['normal', 'item'].includes(b.mode)) return { ok: false, mode }; mode = b.mode; lastActivity = now(); return { ok: true, mode }; }
  if (path === '/match') { if (!free || !['coop', 'vs2', 'vs4'].includes(b.match)) return { ok: false, match }; match = b.match; lastActivity = now(); layout(); return { ok: true, match }; }
  return {};
}
function post(path, body) {
  if (STATIC_DEMO) return Promise.resolve(demoPost(path, body || {}));
  return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
    .then(r => r.json()).catch(() => ({}));
}
// 지금 방식의 자리 중 사람이 들어온 자리 수 / 전체 자리 수 (협동 4, 대결 8)
const matchKeys = () => match === 'coop' ? DIRS : TEAM.flatMap(T => DIRS.map(d => `${T.key}_${d}`));
function joinedCount() { return matchKeys().filter(k => allSlots[k]).length; }
const slotTotal = () => matchKeys().length;
// 사람 수 (2vs2는 한 사람이 자리 2개)
function peopleCount(ti) {
  const ks = ti == null ? matchKeys() : DIRS.map(d => keyFor(ti, d));
  return new Set(ks.map(k => allSlots[k]).filter(Boolean)).size;
}

// ---------------- 사운드 ----------------
let AC = null;
const soundEl = document.getElementById('sound');
function audio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume();
  loadCountVoice();
  return AC;
}
// 카운트다운 목소리 (테마별 녹음). offset = 녹음에서 "삼"이 시작되는 곳(초), step = 숫자가 바뀌는 간격(ms)
// - 기본(네온·자연): "삼·이·일·출발"이 0.40·1.16·1.92·2.78초 → 0.40초부터 틀면 0.8초 간격 숫자와 0.1초 안으로 맞음
// - 크림(쨈민이): 0.32·1.14·2.02·2.90초로 간격이 약 0.86초 → 크림은 숫자도 0.86초 간격으로 바꿔 목소리와 딱 맞춤
// 파일을 아직 못 불러왔거나 실패하면 예전처럼 삐 소리
const COUNT_VOICES = {
  default: { url: 'sounds/countdown.mp3', offset: 0.4, step: 800 },
  classic: { url: 'sounds/countdown_classic.mp3', offset: 0.32, step: 860 },
};
const countVoiceCfg = () => COUNT_VOICES[themeName] || COUNT_VOICES.default;
const countStep = () => countVoiceCfg().step;
const countVoices = {}; // url → AudioBuffer (불러오는 중이면 'loading')
// 소리 크기: 녹음마다 가장 큰 순간이 0.8이 되도록 맞춤 (평균 크기로 키우면 큰 순간이 잘려 소리가 깨짐)
const COUNT_VOICE_PEAK = 0.8;
let countVoiceSrc = null;
function loadCountVoice() {
  if (!AC) return;
  for (const v of Object.values(COUNT_VOICES)) {
    if (countVoices[v.url]) continue;
    countVoices[v.url] = 'loading';
    fetch(v.url).then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(buf => {
      let pk = 0; for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i])); }
      buf.fit = pk > 0 ? COUNT_VOICE_PEAK / pk : 1; countVoices[v.url] = buf;
    }).catch(() => { delete countVoices[v.url]; });
  }
}
function playCountVoice() {
  const v = countVoiceCfg(), buf = countVoices[v.url];
  if (!buf || buf === 'loading' || !soundEl.checked || !AC || AC.state !== 'running') return false;
  stopCountVoice();
  const src = AC.createBufferSource(), g = AC.createGain();
  src.buffer = buf; g.gain.value = buf.fit;
  src.connect(g).connect(AC.destination); src.start(0, v.offset);
  countVoiceSrc = src; src.onended = () => { if (countVoiceSrc === src) countVoiceSrc = null; };
  return true;
}
function stopCountVoice() { if (countVoiceSrc) { try { countVoiceSrc.stop(); } catch (e) {} countVoiceSrc = null; } }
function tone(freq, dur = 0.08, type = 'sine', vol = 0.18, when = 0) {
  if (!soundEl.checked || !AC || AC.state !== 'running') return;
  const t = AC.currentTime + when;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(AC.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
// 딩동댕을 조금 멀리서 들리는 소리로: 높은 소리를 깎고(먹먹하게) + 넓은 공간의 울림을 섞음 (원본 방송 소리처럼)
// 울림은 '잡음이 서서히 사라지는 소리'(약 1.6초)를 만들어 소리에 겹쳐 입힘. 한 번만 만들어 두고 계속 씀
const CHIME = { cutoff: 4500, dry: 0.8, wet: 0.3, tau: 0.17, pre: 0.02, len: 1.2 };
let chimeNodes = null;
function chimeBus() {
  if (chimeNodes && chimeNodes.ac === AC) return chimeNodes.input;
  const input = AC.createGain(), lp = AC.createBiquadFilter(), dry = AC.createGain(), wet = AC.createGain(), conv = AC.createConvolver();
  lp.type = 'lowpass'; lp.frequency.value = CHIME.cutoff; lp.Q.value = 0.5;
  const sr = AC.sampleRate, n = Math.floor(sr * CHIME.len), ir = AC.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch); let lpv = 0;
    for (let i = Math.floor(sr * CHIME.pre); i < n; i++) { const tt = i / sr; lpv += 0.35 * ((Math.random() * 2 - 1) - lpv); d[i] = lpv * Math.exp(-tt / CHIME.tau); } // 뒤로 갈수록 더 먹먹하게
  }
  conv.buffer = ir; dry.gain.value = CHIME.dry; wet.gain.value = CHIME.wet;
  input.connect(lp); lp.connect(dry).connect(AC.destination); lp.connect(conv).connect(wet).connect(AC.destination);
  chimeNodes = { ac: AC, input };
  return input;
}
// 실로폰(쇠 막대) 한 음: 쇠 막대를 채로 '팅' 친 소리
// - 아주 빠른 시작(2ms) + 길게 '이잉' 남는 몸통 (쇠라서 나무보다 훨씬 오래 울림)
// - 쇠 막대 특유의 어긋난 배음(바탕음의 2.76·5.40·8.93배)을 섞어 쨍한 쇳소리. 높은 배음일수록 빨리 사라짐
// - 몸통에 아주 살짝 떨림(맥놀이)을 줘서 쇠가 울리는 느낌 + 채가 닿는 순간의 높고 짧은 '칭' 소리
function xylo(freq, when, dur) {
  if (!soundEl.checked || !AC || AC.state !== 'running') return;
  const t = AC.currentTime + when, out = AC.createGain();
  out.gain.value = 0.75; out.connect(chimeBus());
  const ring = dur * 3.2; // 쇠는 길게 울림
  const part = (f, vol, decay) => {
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.connect(g).connect(out); o.start(t); o.stop(t + decay + 0.02);
  };
  part(freq, 0.22, ring);                    // 몸통
  part(freq * 1.003, 0.06, ring * 0.9);      // 살짝 어긋난 몸통 → 이잉 하는 맥놀이
  // 쇠 막대 배음들. 낮은 음(첫 음 미)은 2.76배 배음이 멜로디 음역(약 900Hz)에 떨어져 다른 음처럼 섞여 들리므로 낮을수록 줄임
  const low = Math.min(1, Math.max(0.2, (freq - 300) / 300));
  part(freq * 2.756, 0.12 * low, ring * 0.45);
  part(freq * 5.404, 0.06 * (0.5 + 0.5 * low), ring * 0.22);
  part(freq * 8.933, 0.03, ring * 0.1);
  // 채 소리: 높은 잡음을 아주 짧게 (칭)
  const n = Math.floor(AC.sampleRate * 0.012), buf = AC.createBuffer(1, n, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
  const src = AC.createBufferSource(), hp = AC.createBiquadFilter(), ng = AC.createGain();
  src.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 5000; ng.gain.value = 0.1;
  src.connect(hp).connect(ng).connect(out); src.start(t);
}
const sfx = {
  move: d => tone(P[d].note, 0.09, 'triangle', 0.2),
  bump: () => { tone(110, 0.12, 'square', 0.08); tone(90, 0.1, 'sine', 0.15, 0.02); },
  wrong: () => tone(220, 0.1, 'sawtooth', 0.05),
  join: () => { tone(523, 0.08); tone(784, 0.12, 'sine', 0.18, 0.08); },
  beep: hi => tone(hi ? 880 : 440, hi ? 0.25 : 0.12, 'sine', 0.2),
  // 스테이지 클리어: 전국노래자랑 합격 실로폰 "딩동댕동댕~" (영상에서 잰 음정: 미4 · 라4 · 도#5 · 미5 · 라5, 약 0.48초 간격, 마지막 음은 길게)
  // 딩동댕동댕: 원본 영상과 같은 음 시작 시점(초) — 약 0.47초 간격
  clear: () => [329.63, 440, 554.37, 659.26, 880].forEach((f, i) => xylo(f, [0, 0.49, 0.97, 1.43, 1.89][i], i === 4 ? 1.4 : 0.5)),
  star: () => [880, 1175, 1568].forEach((f, i) => tone(f, 0.12, 'triangle', 0.2, i * 0.06)),
  freeze: () => { tone(1320, 0.3, 'sine', 0.15); tone(990, 0.4, 'sine', 0.12, 0.08); },
  boost: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, 0.07, 'square', 0.06, i * 0.05)),
  hole: () => [880, 660, 440, 300].forEach((f, i) => tone(f, 0.09, 'sine', 0.16, i * 0.05)),
  pop: () => [330, 523, 784].forEach((f, i) => tone(f, 0.08, 'triangle', 0.18, i * 0.04)),
  net: () => { tone(180, 0.18, 'square', 0.08); tone(140, 0.25, 'triangle', 0.18, 0.05); },
  netShake: n => tone(300 + n * 28, 0.06, 'triangle', 0.16),
  netFree: () => [392, 523, 659, 1047].forEach((f, i) => tone(f, 0.12, 'triangle', 0.2, i * 0.05)),
  swap: () => [700, 500, 800, 400, 900].forEach((f, i) => tone(f, 0.07, 'square', 0.07, i * 0.05)),
  slide: () => { tone(1500, 0.28, 'sine', 0.06); tone(1900, 0.22, 'sine', 0.04, 0.06); },
  poke: () => { tone(1200, 0.05, 'square', 0.06); tone(1500, 0.05, 'square', 0.06, 0.07); },
  dash: i => tone(500 + i * 90, 0.05, 'triangle', 0.12),
  win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, 0.2, 'triangle', 0.2, i * 0.11)),
};
addEventListener('pointerdown', audio);

// ---------------- 미로 ----------------
const lastPick = {}; // 난이도별 직전 맵 번호
function loadStage(i) {
  stageIdx = i;
  const pool = STAGES[i].maps;
  let k = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && k === lastPick[i]) k = (k + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length;
  lastPick[i] = k;
  const map = pool[k];
  // 갈래길을 무작위로 뚫다 보면 아이템 둘 자리가 모자랄 때가 있어서, 그럴 땐 몇 번 다시 뚫어 봄
  for (let attempt = 0; attempt < 30; attempt++) {
    const grid = map.map(r => [...r]);
    let start, exit;
    grid.forEach((row, y) => row.forEach((c, x) => {
      if (c === 'S') start = { x, y };
      if (c === 'E') exit = { x, y };
    }));
    maze = { grid, cols: grid[0].length, rows: grid.length, start, exit };
    addLoops();
    placeHoles();
    placeIce();
    placeNet();
    maze.dist = distTo(exit); // 출구까지 거리표 (도우미 봇 길찾기용, 블랙홀 반영)
    placeItems();
    const itemsOk = runMode !== 'item' || items.length >= (ITEM_COUNT[i] || 1);
    const holesOk = maze.holes.length >= (HOLE_PAIRS[i] || 0);
    const netOk = !!maze.net || !(NET_COUNT[i] || 0);
    if (itemsOk && holesOk && netOk) break;
  }
  // 두 팀 모두 같은 미로에서 새로 출발 (그물·아이템은 팀마다 따로)
  // 대결 아이템전: 2팀 아이템은 같은 종류·비슷한 우회 거리로, 자리는 1팀과 다르게 새로 뽑음
  const baseNet = maze.net, baseItems = items;
  for (const ti of [0, 1]) withTeam(ti, () => {
    maze.net = baseNet ? { ...baseNet } : null;
    items = baseItems.map(it => ({ ...it, taken: false }));
    if (ti === 1 && runMatch !== 'coop' && runMode === 'item' && baseItems.length) {
      placeItems(baseItems.map(it => it.type), baseItems);
      if (items.length < baseItems.length) items = baseItems.map(it => ({ ...it, taken: false })); // 자리가 모자라면 1팀과 같게
    }
    botTarget = null;
    botPlan = null; waitHuman = null; lastBotDir = null;
    char.x = char.fx = maze.start.x; char.y = char.fy = maze.start.y;
    char.t0 = 0; char.bump = null; char.face = 'right'; char.boost = null; char.dur = MOVE_MS; char.hole = null; char.pop = 0;
    char.net = null; netFx = null; netSync(false);
    char.frozenUntil = 0; char.swapUntil = 0; // 대결 방해 아이템 효과
    holeFx = null;
    queue = []; trail = []; popups = [];
  });
  freezes = []; stageBonus = 0;
}
// 갈래길 만들기: 통로 사이 벽을 무작위로 뚫어 출구까지 가는 길을 여러 개로 (판마다 다름)
// - 벽 양쪽이 원래 LOOP_MIN칸 이상 돌아가야 이어지던 곳만 뚫음 → 의미 있는 '다른 길'이 생김
// - 최단 거리가 원래보다 LOOP_KEEP 미만으로 짧아지면 되돌림 → 난이도 유지
const LOOPS = [3, 5, 8];
const LOOP_MIN = 6, LOOP_KEEP = 0.8;
function addLoops() {
  const g = maze.grid;
  const len = () => bfs(maze.start)[maze.exit.y][maze.exit.x];
  const base = len();
  const open = (x, y) => g[y][x] !== '#';
  const walls = [];
  for (let y = 1; y < maze.rows - 1; y++) for (let x = 1; x < maze.cols - 1; x++) {
    if (g[y][x] !== '#') continue;
    // 좌우로 통로, 위아래는 벽 (또는 그 반대) — 넓은 빈 공간이 생기지 않게
    if (open(x - 1, y) && open(x + 1, y) && !open(x, y - 1) && !open(x, y + 1)) walls.push({ x, y, a: { x: x - 1, y }, b: { x: x + 1, y } });
    else if (open(x, y - 1) && open(x, y + 1) && !open(x - 1, y) && !open(x + 1, y)) walls.push({ x, y, a: { x, y: y - 1 }, b: { x, y: y + 1 } });
  }
  walls.sort(() => Math.random() - 0.5);
  let made = 0;
  for (const w of walls) {
    if (made >= (LOOPS[stageIdx] ?? 3)) break;
    if (bfs(w.a)[w.b.y][w.b.x] < LOOP_MIN) continue;
    g[w.y][w.x] = '.';
    if (len() < base * LOOP_KEEP) { g[w.y][w.x] = '#'; continue; }
    made++;
  }
  maze.loops = made;
}
// ---------------- 미로 기믹 ----------------
const cellKey = (x, y) => x + ',' + y;
function holeAt(x, y) { return (maze.holes || []).find(h => h.b.x === x && h.b.y === y) || null; }
function isHoleCell(x, y) { return (maze.holes || []).some(h => (h.b.x === x && h.b.y === y) || (h.w.x === x && h.w.y === y)); }
function isIce(x, y) { return !!maze.ice && maze.ice.has(cellKey(x, y)); }
function isNet(x, y) { return !!maze.net && maze.net.x === x && maze.net.y === y; }
// 그 칸에 들어가면 실제로 서게 되는 곳 (블랙홀이면 짝 화이트홀)
function landAt(x, y) { const h = holeAt(x, y); return h ? h.w : { x, y }; }
// 출발점에서 각 칸까지 (블랙홀 반영)
function distFrom(from) {
  const dist = maze.grid.map(r => r.map(() => Infinity));
  dist[from.y][from.x] = 0;
  const q = [from];
  while (q.length) {
    const c = q.shift();
    for (const d of DIRS) {
      const nx = c.x + P[d].dx, ny = c.y + P[d].dy;
      if (isWall(nx, ny)) continue;
      const l = landAt(nx, ny);
      if (dist[l.y][l.x] === Infinity) { dist[l.y][l.x] = dist[c.y][c.x] + 1; q.push(l); }
    }
  }
  return dist;
}
// 각 칸에서 목표까지 (블랙홀 반영, 거꾸로 탐색). 블랙홀 칸 자체는 설 수 없어서 Infinity
function distTo(target) {
  const dist = maze.grid.map(r => r.map(() => Infinity));
  dist[target.y][target.x] = 0;
  const q = [target];
  while (q.length) {
    const c = q.shift(), v = dist[c.y][c.x];
    const addAround = (cx, cy) => {
      for (const d of DIRS) {
        const nx = cx + P[d].dx, ny = cy + P[d].dy;
        if (isWall(nx, ny) || holeAt(nx, ny)) continue;
        if (dist[ny][nx] === Infinity) { dist[ny][nx] = v + 1; q.push({ x: nx, y: ny }); }
      }
    };
    addAround(c.x, c.y);
    for (const h of maze.holes || []) if (h.w.x === c.x && h.w.y === c.y) addAround(h.b.x, h.b.y);
  }
  return dist;
}
// 블랙홀을 넣어도 출구까지 가는 데 문제가 없는지 (어디서든 출구로 갈 수 있어야 함)
function holesSafe() {
  const dS = distFrom(maze.start), dE = distTo(maze.exit);
  if (dS[maze.exit.y][maze.exit.x] === Infinity) return false;
  for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
    if (dS[y][x] !== Infinity && dE[y][x] === Infinity) return false;
  }
  return true;
}
// 블랙홀→화이트홀 (한쪽 방향) — Codex와 상의한 배치 규칙
// - 블랙홀 B: 출구 가는 길(최단 경로)에서 다른 방향으로 2~3칸 들어간 갈래에. 길 위엔 절대 안 둠 → '탈까 말까' 선택
// - 화이트홀 W: 그 갈림길 J보다 출구 쪽으로 5~8칸 앞, 길 위에 (타면 앞쪽 길로 합류)
// - 순간이동 거리(화면상 칸 거리)는 2~5칸 (큰 맵은 6칸까지) → 짧은 점프
// - 순이득(갈림길에서 출발해 블랙홀 타는 게 몇 칸 빠른지)은 2~4칸 → 고민되지만 대체로 이득, 손해 함정은 없음
// - 후보가 없으면 조건을 단계적으로 완화, 그래도 없으면 그 판은 블랙홀 없이
const HOLE_RULES = [ // [W 앞쪽 최소, 최대, B 갈래 깊이 최소, 최대, 순이득 최소, 최대]
  [5, 8, 2, 3, 2, 4],
  [4, 9, 2, 3, 2, 4],
  [4, 9, 1, 3, 2, 4],
  [4, 9, 1, 3, 1, 5],
];
function placeHoles() {
  maze.holes = [];
  const n = HOLE_PAIRS[stageIdx] || 0;
  const maxJump = maze.cols >= 21 ? 6 : 5;
  for (let p = 0; p < n; p++) {
    const dS = distFrom(maze.start), dE = distTo(maze.exit), base = dS[maze.exit.y][maze.exit.x];
    const onPath = (x, y) => dS[y][x] + dE[y][x] === base;
    const marks = [maze.start, maze.exit, ...maze.holes.flatMap(h => [h.b, h.w])];
    const near = (c, r) => marks.some(o => Math.abs(o.x - c.x) + Math.abs(o.y - c.y) < r);
    // 길 밖 칸마다: 어느 갈림길(J)에서 몇 칸 들어갔는지 (길 위 칸 전체에서 동시에 퍼져 나감)
    const depth = maze.grid.map(r => r.map(() => Infinity)), root = maze.grid.map(r => r.map(() => null));
    const q = [];
    for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
      if (!isWall(x, y) && !holeAt(x, y) && dS[y][x] !== Infinity && onPath(x, y)) { depth[y][x] = 0; root[y][x] = { x, y }; q.push({ x, y }); }
    }
    while (q.length) {
      const c = q.shift();
      for (const d of DIRS) {
        const nx = c.x + P[d].dx, ny = c.y + P[d].dy;
        if (isWall(nx, ny) || isHoleCell(nx, ny) || depth[ny][nx] !== Infinity) continue;
        depth[ny][nx] = depth[c.y][c.x] + 1; root[ny][nx] = root[c.y][c.x]; q.push({ x: nx, y: ny });
      }
    }
    const pathCells = [];
    for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) if (depth[y][x] === 0) pathCells.push({ x, y });

    let placed = false;
    for (const [fMin, fMax, dMin, dMax, gMin, gMax] of HOLE_RULES) {
      const pairs = [];
      for (let y = 0; y < maze.rows && !placed; y++) for (let x = 0; x < maze.cols; x++) {
        const dp = depth[y][x];
        if (dp < dMin || dp > dMax || dE[y][x] === Infinity || near({ x, y }, 3)) continue;
        const J = root[y][x];
        if (dS[J.y][J.x] < 4) continue;
        for (const w of pathCells) {
          const fwd = dS[w.y][w.x] - dS[J.y][J.x];
          if (fwd < fMin || fwd > fMax || dE[w.y][w.x] < 5 || near(w, 2)) continue;
          const jump = Math.abs(x - w.x) + Math.abs(y - w.y);
          if (jump < 2 || jump > maxJump) continue;
          const gain = fwd - dp; // 갈림길에서: 본길로 fwd칸 vs 갈래 dp칸 + 순간이동
          if (gain < gMin || gain > gMax) continue;
          pairs.push({ b: { x, y }, w: { x: w.x, y: w.y }, J, gain });
        }
      }
      pairs.sort(() => Math.random() - 0.5);
      for (const pr of pairs.slice(0, 80)) {
        maze.holes.push({ b: pr.b, w: pr.w, color: HOLE_COLORS[p % HOLE_COLORS.length] });
        // 실제 거리로 검증: 갈림길에서 출구까지가 정말 gMin~gMax칸 줄었는지 (다른 갈래길 지름길까지 반영)
        const real = dE[pr.J.y][pr.J.x] - distTo(maze.exit)[pr.J.y][pr.J.x];
        if (holesSafe() && real >= gMin && real <= gMax) { placed = true; break; }
        maze.holes.pop();
      }
      if (placed) break;
    }
  }
}
// 얼음: 양옆이 벽인 곧은 통로에 ICE_LEN칸. 들어가면 반대편 끝까지 미끄러짐 (출구 가는 길 위 우선)
function placeIce() {
  maze.ice = new Set();
  const n = ICE_SEGS[stageIdx] || 0;
  if (!n) return;
  const dS = distFrom(maze.start), dE = distTo(maze.exit), base = dS[maze.exit.y][maze.exit.x];
  const special = (x, y) => isHoleCell(x, y) || (x === maze.start.x && y === maze.start.y) || (x === maze.exit.x && y === maze.exit.y);
  const segs = [];
  for (let y = 1; y < maze.rows - 1; y++) for (let x = 1; x < maze.cols - 1; x++) {
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const cells = [];
      let ok = true;
      for (let i = 0; i < ICE_LEN && ok; i++) {
        const cx = x + dx * i, cy = y + dy * i;
        const side = dx ? isWall(cx, cy - 1) && isWall(cx, cy + 1) : isWall(cx - 1, cy) && isWall(cx + 1, cy);
        if (isWall(cx, cy) || !side || special(cx, cy) || dS[cy][cx] === Infinity) ok = false;
        cells.push({ x: cx, y: cy });
      }
      // 얼음 앞뒤는 평범한 바닥 (멈추는 칸)
      const bx = x - dx, by = y - dy, ax = x + dx * ICE_LEN, ay = y + dy * ICE_LEN;
      if (!ok || isWall(bx, by) || isWall(ax, ay) || holeAt(bx, by) || holeAt(ax, ay)) continue;
      const onPath = cells.every(c => dS[c.y][c.x] + dE[c.y][c.x] === base);
      segs.push({ cells, onPath });
    }
  }
  const pathSegs = segs.filter(sg => sg.onPath);
  const pool = pathSegs.length ? pathSegs : segs;
  for (let i = 0; i < n && pool.length; i++) {
    const sg = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    if (sg.cells.some(c => isIce(c.x, c.y))) { i--; continue; }
    for (const c of sg.cells) maze.ice.add(cellKey(c.x, c.y));
  }
}
// 그물 덫 놓기: 최단 길 위의 통로 칸(갈림길 아님), 출발·출구에서 3칸 이상,
// 블랙홀·화이트홀·얼음 바로 옆은 피함. 그 칸을 막아도 출구로 돌아가는 길이 있어야 함.
function placeNet() {
  maze.net = null;
  if (!(NET_COUNT[stageIdx] || 0)) return;
  const nearSpecial = (x, y) => {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (isHoleCell(x + dx, y + dy) || isIce(x + dx, y + dy)) return true;
    return false;
  };
  const tryPlace = () => {
    const dS = distFrom(maze.start), dE = distTo(maze.exit), base = dS[maze.exit.y][maze.exit.x];
    const cand = [];
    for (let y = 1; y < maze.rows - 1; y++) for (let x = 1; x < maze.cols - 1; x++) {
      if (isWall(x, y) || dS[y][x] === Infinity || dE[y][x] === Infinity) continue;
      if (dS[y][x] + dE[y][x] !== base || dS[y][x] < 2 || dE[y][x] < 2 || nearSpecial(x, y)) continue;
      let open = 0;
      for (const d of DIRS) if (!isWall(x + P[d].dx, y + P[d].dy)) open++;
      const good = open === 2 && dS[y][x] >= 3 && dE[y][x] >= 3; // 통로 칸 우선, 없으면 갈림길·가까운 칸도
      const ch = maze.grid[y][x];
      maze.grid[y][x] = '#';
      const alt = distFrom(maze.start)[maze.exit.y][maze.exit.x];
      maze.grid[y][x] = ch;
      if (alt !== Infinity) cand.push({ x, y, detour: alt - base, good });
    }
    for (const [lo, hi] of NET_DETOUR) for (const strict of [true, false]) {
      const cs = cand.filter(c => c.detour >= lo && c.detour <= hi && (c.good || !strict));
      if (cs.length) { const c = pickOne(cs); maze.net = { x: c.x, y: c.y }; return true; }
    }
    return false;
  };
  if (tryPlace()) return;
  // 돌아갈 길이 하나도 없는 맵: 벽 하나를 더 뚫어 그물을 피해 가는 길을 만듦 (블랙홀·얼음 근처 벽은 건드리지 않음)
  const g = maze.grid, open = (x, y) => g[y][x] !== '#';
  const len = () => bfs(maze.start)[maze.exit.y][maze.exit.x], base = len();
  const walls = [];
  for (let y = 1; y < maze.rows - 1; y++) for (let x = 1; x < maze.cols - 1; x++) {
    if (g[y][x] !== '#' || nearSpecial(x, y)) continue;
    if ((open(x - 1, y) && open(x + 1, y) && !open(x, y - 1) && !open(x, y + 1)) || (open(x, y - 1) && open(x, y + 1) && !open(x - 1, y) && !open(x + 1, y))) walls.push({ x, y });
  }
  walls.sort(() => Math.random() - 0.5);
  for (const w of walls) {
    g[w.y][w.x] = '.';
    if (len() >= base * LOOP_KEEP && tryPlace()) return;
    g[w.y][w.x] = '#';
  }
}
// 한 칸에서 모든 칸까지의 거리표 (기믹 무시 — 갈래길 만들 때용)
function bfs(from) {
  const grid = maze.grid;
  const dist = grid.map(r => r.map(() => Infinity));
  dist[from.y][from.x] = 0;
  const q = [from];
  while (q.length) {
    const c = q.shift();
    for (const d of DIRS) {
      const nx = c.x + P[d].dx, ny = c.y + P[d].dy;
      if (grid[ny] && grid[ny][nx] && grid[ny][nx] !== '#' && dist[ny][nx] === Infinity) {
        dist[ny][nx] = dist[c.y][c.x] + 1; q.push({ x: nx, y: ny });
      }
    }
  }
  return dist;
}
const pickOne = a => a[Math.floor(Math.random() * a.length)];
// 아이템전: 최단 경로에서 살짝 벗어난 곳(막다른 길 우선)에 아이템 자동 배치
// 우회 칸수 = (출발→아이템) + (아이템→출구) − (출발→출구). 별은 4칸, 모래시계·부스트는 2칸 우회 자리에.
// fixedTypes: 이 종류들로 배치(대결 2팀이 1팀과 같은 종류를 받게), avoid: 되도록 피할 칸(1팀 아이템 자리)
function placeItems(fixedTypes = null, avoid = []) {
  items = []; botTarget = null;
  if (runMode !== 'item') return;
  const dS = distFrom(maze.start), dE = maze.dist, base = dE[maze.start.y][maze.start.x];
  const cells = [];
  for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
    if (maze.grid[y][x] === '#' || dS[y][x] < 3 || dE[y][x] === 0 || dS[y][x] === Infinity || dE[y][x] === Infinity) continue;
    if (isHoleCell(x, y) || isIce(x, y) || isNet(x, y)) continue;
    if ((maze.holes || []).some(h => Math.abs(h.b.x - x) + Math.abs(h.b.y - y) < 3)) continue; // 블랙홀 갈래와 겹치지 않게
    let open = 0;
    for (const d of DIRS) if (!isWall(x + P[d].dx, y + P[d].dy)) open++;
    const detour = dS[y][x] + dE[y][x] - base;
    // junc = 갈림길(최단 경로에서 아이템 쪽으로 꺾는 칸)에서 출구까지 거리 — 출구 바로 옆 아이템은 고민거리가 안 됨
    const junc = dE[y][x] - detour / 2;
    if (detour === 0 || junc < 3) continue;
    cells.push({ x, y, detour, junc, dead: open === 1 });
  }
  const types = fixedTypes || itemKeys().slice().sort(() => Math.random() - 0.5).slice(0, ITEM_COUNT[stageIdx] || 1);
  const free = c => !avoid.some(a => a.x === c.x && a.y === c.y);
  for (const type of types) {
    const want = ITEM[type].detour;
    let cand = null;
    // 조건을 단계적으로 완화: [출구까지 최소 거리, 우회 최소, 우회 최대, 아이템끼리 최소 거리]
    for (const [mj, lo, hi, gap, av] of [[ITEM_MIN_EXIT, want, want, 4, 1], [ITEM_MIN_EXIT, want, want + 2, 4, 1], [ITEM_MIN_EXIT, 2, 8, 4, 1], [ITEM_MIN_EXIT, want, want, 4, 0], [4, 2, 10, 3, 0], [3, 2, 12, 2, 0]]) {
      const cs = cells.filter(c => c.junc >= mj && c.detour >= lo && c.detour <= hi && items.every(it => it.dist[c.y][c.x] >= gap) && (!av || free(c)));
      if (cs.length) { const dead = cs.filter(c => c.dead); cand = pickOne(dead.length ? dead : cs); break; }
    }
    if (cand) items.push({ x: cand.x, y: cand.y, type, dist: distTo(cand), taken: false });
  }
}
// 모래시계로 멈춘 시간, 스테이지 기록(정지·별 반영)
function frozenMs(t) { let s = 0; for (const [a, b] of freezes) s += Math.max(0, Math.min(t, b) - a); return s; }
const isFrozen = t => freezes.some(([a, b]) => t >= a && t < b);
function stageElapsed(t) { return Math.max(0, t - stageStart - frozenMs(t) - stageBonus); }
// ---------------- 도우미 봇 ----------------
// 빈 자리(참가자 없는 방향)는 봇이 맡음. 출구까지 최단 경로의 다음 방향이
// 봇 담당이면 잠깐 뒤 대신 1칸 이동, 사람 담당이면 그 사람을 기다림.
let botPlan = null;    // { dir, at }
let waitHuman = null; // { dir, since }
let lastBotDir = null;
// 테스트(⚙ 설정): botsOnly = 참가한 폰이 있어도 이 판은 도우미 봇이 네 방향을 모두 맡음
// testRun = 봇만 진행했거나 스테이지를 건너뛴 판 → 최고 기록에 남기지 않음
let botsOnly = false, testRun = false;
const isBot = d => botsOnly || !slots[d];
const hasBots = () => DIRS.some(isBot);

function stepToward(dist, x, y) {
  const d0 = dist[y][x];
  for (const d of DIRS) {
    const nx = x + P[d].dx, ny = y + P[d].dy;
    if (isWall(nx, ny)) continue;
    const l = landAt(nx, ny);
    if (dist[l.y][l.x] === d0 - 1) return d;
  }
  return null;
}
function nextDir() {
  return stepToward(botTarget ? botTarget.dist : maze.dist, char.x, char.y);
}
// 아이템전: 사람이 출구에서 멀어지면서 어떤 아이템 쪽으로 다가가면 도우미도 그 아이템으로.
// 사람이 다시 아이템에서 멀어지면 출구로 복귀.
function followHuman(slot, fx, fy) {
  if (runMode !== 'item' || isBot(slot)) return;
  const x = char.x, y = char.y;
  if (botTarget) {
    if (botTarget.dist[y][x] > botTarget.dist[fy][fx]) botTarget = null;
    return;
  }
  if (maze.dist[y][x] <= maze.dist[fy][fx]) return;
  let best = null;
  for (const it of items) {
    if (!it.taken && it.dist[y][x] < it.dist[fy][fx] && (!best || it.dist[y][x] < best.dist[y][x])) best = it;
  }
  botTarget = best;
}

function updateBots(t) {
  // 그물에 걸렸을 때: 도우미 봇도 자기 박자로 같이 흔들어 줌
  if (char.net) {
    botPlan = null; waitHuman = null;
    for (const d of DIRS) {
      if (!char.net) break;
      if (!isBot(d)) continue;
      const n = char.net;
      if (!n.bot[d]) n.bot[d] = t + 500 + Math.random() * 700;
      else if (t >= n.bot[d]) { n.bot[d] = t + NET_BOT_MS * (0.8 + Math.random() * 0.4); stats[d].bot = true; netShake(d); }
    }
    return;
  }
  const idle = !queue.length && (!char.t0 || t - char.t0 >= (char.dur || MOVE_MS)) && !char.bump && !char.boost && !char.hole;
  if (!idle || isFrozenChar(char, t)) { botPlan = null; return; }
  const want = nextDir();
  if (!want) return;
  // 뒤죽박죽 중에는 가고 싶은 방향의 반대 담당이 움직여야 그쪽으로 감
  const d = isSwapped(char, t) ? OPP[want] : want;
  if (isBot(d)) {
    waitHuman = null;
    if (!botPlan || botPlan.dir !== d) {
      // 같은 방향으로 이어서 갈 때는 빠르게, 방향이 바뀌면 살짝 뜸 들이기
      const delay = lastBotDir === d ? 260 : 650 + Math.random() * 450;
      botPlan = { dir: d, at: t + delay };
    } else if (t >= botPlan.at) {
      botPlan = null;
      lastBotDir = d;
      cards[d].pulse = 1;
      stats[d].bot = true;
      queue.push(d);
    }
  } else {
    botPlan = null;
    lastBotDir = null;
    if (!waitHuman || waitHuman.dir !== d) waitHuman = { dir: d, since: t };
  }
}

function isWall(x, y) {
  return y < 0 || y >= maze.rows || x < 0 || x >= maze.cols || maze.grid[y][x] === '#';
}

// ---------------- 상태 전환 ----------------
function setState(s) {
  resumeClock();
  state = s; stateT = now();
  post('/phase', { phase: s });
}
function toLobby() {
  resumeClock();
  stopCountVoice();
  state = 'lobby'; // 배치(협동/대결)를 먼저 대기 화면 기준으로
  loadStage(0);
  stageTimes = [];
  botsOnly = false; testRun = false;
  setState('lobby');
}
function startRun() {
  botsOnly = false; testRun = false; // 테스트 판은 startBotRun()이 다시 켬
  runMatch = match;
  runMode = mode; // 대결 아이템전은 부스트·얼리기·뒤죽박죽
  score = [0, 0]; stageWinners = [];
  bestTotal = readBest(runMode);
  runItems = { count: 0, saved: 0 };
  stageTimes = [];
  for (const ti of [0, 1]) withTeam(ti, () => {
    seenGimmick = {};
    stats = {};
    for (const d of DIRS) stats[d] = { moves: 0, bumps: 0, wrong: 0 };
  });
  newRecord = false;
  loadStage(0);
  setState('countdown');
}
function nextStage() {
  if (runMatch !== 'coop' && Math.max(...score) >= WIN_NEED) return finishRun();
  if (stageIdx + 1 < STAGES.length) { loadStage(stageIdx + 1); setState('countdown'); }
  else finishRun();
}
function finishRun() {
  const total = stageTimes.reduce((a, b) => a + b, 0);
  if (runMatch !== 'coop') { setState('result'); sfx.win(); burst(70); return; } // 대결은 최고 기록 저장 안 함
  if (!testRun && (!bestTotal || total < bestTotal)) { // 테스트 판은 기록에 안 남김
    newRecord = true;
    bestTotal = total;
    try { localStorage.setItem(bestKey(runMode), String(total)); } catch (e) {}
  }
  setState('result');
  sfx.win();
  burst(70);
}

// ---------------- 입력 ----------------
function handleSwipe(slot, dir, kind) {
  lastActivity = now();
  if (pausedAt) return; // 일시정지 중엔 폰·키 입력 무시
  const card = cards[slot];
  if (botsOnly && state !== 'lobby' && state !== 'result') return; // 봇만 진행 중엔 폰 입력 무시
  if (state === 'play' && char.net) {
    // 그물: 흔들기(센서 없는 폰은 톡톡, PC는 키)만 게이지를 채움. 드래그는 무시
    if (kind === 'shake' || kind === 'tap' || kind === 'key') netShake(slot);
    else card.shake = 1;
    return;
  }
  if (state === 'play' && isFrozenChar(char, now())) { card.shake = 1; return; } // ❄ 얼어 있는 동안은 입력 무시
  if (state === 'play') {
    if (dir === slot) { card.pulse = 1; queue.length < 3 && queue.push(slot); }
    else { card.wrong = 1; card.shake = 1; stats[slot] && stats[slot].wrong++; sfx.wrong(); }
  } else if (state === 'lobby') {
    card.pulse = 1;
    if (dir === slot) sfx.move(slot);
  } else if (state === 'result') {
    card.pulse = 1;
    if (now() - stateT > 4000) startRun();
  } else {
    card.pulse = 1;
  }
}

function stepChar(slot) {
  // 🔀 뒤죽박죽에 걸린 동안은 반대로 움직임 (↑ 담당이 흔들면 아래로)
  const mv = isSwapped(char, now()) ? OPP[slot] : slot;
  const p = P[mv];
  const nx = char.x + p.dx, ny = char.y + p.dy;
  char.face = mv;
  if (isWall(nx, ny)) {
    char.bump = { dx: p.dx, dy: p.dy, t0: now() };
    cards[slot].shake = 1;
    stats[slot].bumps++;
    sfx.bump();
    return;
  }
  // 얼음: 얼음이 끝날 때까지(또는 벽 앞까지) 쭉 미끄러짐
  let ex = nx, ey = ny, slid = 0;
  while (isIce(ex, ey) && !isWall(ex + p.dx, ey + p.dy)) {
    trail.push({ x: ex, y: ey, color: '#7DD3FC' });
    ex += p.dx; ey += p.dy; slid++;
  }
  char.fx = char.x; char.fy = char.y;
  char.x = ex; char.y = ey;
  char.t0 = now(); char.by = slot; char.dur = slid ? MOVE_MS + slid * ICE_MS : MOVE_MS;
  trail.push({ x: char.fx, y: char.fy, color: p.color });
  while (trail.length > 80) trail.shift();
  stats[slot].moves++;
  sfx.move(slot);
  if (slid) {
    sfx.slide();
    if (!seenGimmick.ice) { seenGimmick.ice = 1; popup(ex, ey, '🧊 쭈욱~', '#38BDF8'); }
  }
  // 블랙홀: 빨려 들어간 뒤 화이트홀로 튀어나옴
  const h = holeAt(ex, ey);
  if (h) {
    char.hole = { h, slot, from: { x: char.fx, y: char.fy }, t0: now(), at: now() + char.dur + 260 };
    queue = [];
    sfx.hole();
    if (!seenGimmick.hole) { seenGimmick.hole = 1; popup(ex, ey, '슝!', h.color); }
    return;
  }
  followHuman(slot, char.fx, char.fy);
  if (!checkExit() && !enterNet(ex, ey)) pickItem(ex, ey);
}

// ---------------- 그물 덫 ----------------
let netFx = null, netOn = null;
// 폰들에게 그물 상태 알리기 (서버 → /ping·/swipe 응답)
function netSync(on, fill = 0) {
  if (!on && netOn === false) return;
  netOn = on;
  post('/net', { team: vsOn() ? TEAM[curTeam].key : '', on, fill, need: NET_NEED });
}
function enterNet(x, y) {
  if (!isNet(x, y)) return false;
  char.net = { fill: 0, t0: now(), shakeT: 0, by: { up: 0, right: 0, down: 0, left: 0 }, bot: {} };
  queue = []; char.boost = null; botPlan = null; waitHuman = null;
  sfx.net();
  netSync(true);
  return true;
}
function netShake(slot) {
  const n = char.net;
  if (!n) return;
  n.fill++; n.by[slot]++; n.shakeT = now();
  cards[slot].pulse = 1;
  if (stats[slot]) stats[slot].shakes = (stats[slot].shakes || 0) + 1;
  sfx.netShake(n.fill);
  if (n.fill >= NET_NEED) {
    char.net = null; maze.net = null; queue = [];
    netFx = { x: char.x, y: char.y, t0: now() };
    sfx.netFree();
    popup(char.x, char.y, '풀려났다!', netColor());
    netSync(false);
  } else netSync(true, n.fill);
}

function exitHole(t) {
  const { h, slot, from } = char.hole;
  char.hole = null;
  char.x = char.fx = h.w.x; char.y = char.fy = h.w.y;
  char.t0 = 0; char.dur = MOVE_MS; char.pop = t;
  holeFx = { x: h.w.x, y: h.w.y, t0: t, color: h.color };
  queue = []; // 빨려 들어가는 동안 쌓인 입력은 버림
  sfx.pop();
  if (slot) followHuman(slot, from.x, from.y);
  if (!checkExit()) pickItem(h.w.x, h.w.y);
}

function checkExit() {
  if (char.x !== maze.exit.x || char.y !== maze.exit.y) return false;
  const t = now();
  const rec = stageElapsed(t);
  runItems.saved += (t - stageStart) - rec;
  stageTimes.push(rec);
  if (runMatch !== 'coop') { stageWinners.push(curTeam); score[curTeam]++; }
  queue = [];
  setTimeout(() => { sfx.clear(); burst(40); }, MOVE_MS);
  setState('clear');
  return true;
}

let itemToast = null, legendFlash = {}, itemRings = [];
const effectFx = [null, null]; // 팀별: 방해 아이템에 맞은 순간 (화면 번쩍)
const isFrozenChar = (c, t) => (c.frozenUntil || 0) > t;
const isSwapped = (c, t) => (c.swapUntil || 0) > t;
function popup(x, y, str, color) { popups.push({ x, y, str, color, t0: now() }); }

function pickItem(x, y) {
  const it = items.find(i => !i.taken && i.x === x && i.y === y);
  if (!it) return;
  it.taken = true;
  runItems.count++;
  if (botTarget === it) botTarget = null;
  const t = now(), I = ITEM[it.type];
  itemToast = { type: it.type, t0: t };
  legendFlash[it.type] = t;
  itemRings.push({ x, y, color: I.color, t0: t });
  if (it.type === 'star') {
    stageBonus += 4000;
    sfx.star();
  } else if (it.type === 'glass') {
    const last = freezes[freezes.length - 1];
    if (last && t < last[1]) last[1] += 2000; else freezes.push([t, t + 2000]);
    sfx.freeze();
  } else if (it.type === 'freeze' || it.type === 'swap') {
    // 대결 방해: 상대 팀 캐릭터에 효과 (상대 팀 char 객체는 teams[상대].char 에 그대로 있음)
    const oc = teams[1 - curTeam].char, oi = 1 - curTeam;
    if (it.type === 'freeze') { oc.frozenUntil = Math.max(oc.frozenUntil || 0, t) + FREEZE_MS; sfx.freeze(); }
    else { oc.swapUntil = Math.max(oc.swapUntil || 0, t) + SWAP_MS; sfx.swap(); }
    teams[oi].queue.length = 0; // 상대가 쌓아 둔 입력은 버림
    popup(x, y, `${I.icon} ${I.label}`, I.color);
    effectFx[oi] = { type: it.type, t0: t };
  } else {
    // 부스트: 아이템 칸 도착 직후부터 출구 쪽 최단 경로를 따라 5칸 자동 질주 (눈에 보이게 한 칸씩)
    sfx.boost();
    char.boost = { left: BOOST_STEPS, next: t + MOVE_MS + 60, i: 0 };
  }
}

function boostStep(t) {
  const b = char.boost;
  const d = stepToward(maze.dist, char.x, char.y);
  if (!d) { char.boost = null; return; }
  char.fx = char.x; char.fy = char.y;
  char.x += P[d].dx; char.y += P[d].dy;
  char.face = d; char.by = null; char.t0 = t; char.dur = BOOST_MS;
  const bh = holeAt(char.x, char.y);
  if (bh) {
    char.x = char.fx = bh.w.x; char.y = char.fy = bh.w.y; char.t0 = 0; char.pop = t;
    holeFx = { x: bh.w.x, y: bh.w.y, t0: t, color: bh.color }; sfx.pop();
  }
  if (enterNet(char.x, char.y)) { trail.push({ x: char.fx, y: char.fy, color: ITEM.boost.color }); return; } // 질주하다 그물에 걸리면 멈춤
  trail.push({ x: char.fx, y: char.fy, color: ITEM.boost.color });
  if (trail.length > 80) trail.shift();
  sfx.dash(b.i++);
  b.left--;
  if (checkExit()) { char.boost = null; return; }
  if (b.left <= 0) { char.boost = null; queue = []; } // 질주 중 쌓인 입력은 버림
  else b.next = t + BOOST_MS;
}

// 서버 이벤트
let themeSynced = false;
// 게임 화면에서 테마 바꾸기 (⚙ 설정 또는 T키) → 서버를 거쳐 폰들도 같이 바뀜
function setTheme(name) {
  applyTheme(name);
  post('/theme', { theme: themeName });
}
function connect() {
  if (STATIC_DEMO) { connected = true; loadInfo(); return; }
  const es = new EventSource('/events');
  es.onopen = () => {
    connected = true; post('/phase', { phase: state }); loadInfo(); // 서버를 다시 켜면 터널 주소가 바뀌므로 QR도 새로
    // 서버가 새로 켜졌을 수 있으니 이 화면의 테마를 먼저 알려 주고, 그 뒤부터 서버(폰에서 바꾼 테마)를 따름
    themeSynced = false;
    post('/theme', { theme: themeName }).then(() => { themeSynced = true; });
  };
  es.onerror = () => { connected = false; themeSynced = false; };
  es.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.t === 'slots') {
      const before = joinedCount();
      if (m.match && m.match !== match) { match = m.match; lastActivity = now(); }
      allSlots = m.slots || {};
      // 팀별 자리표(방향 → pid)로 나눠 담기. 협동이면 팀 0만
      for (const ti of [0, 1]) withTeam(ti, () => {
        const next = {};
        for (const d of DIRS) next[d] = (match === 'coop' && ti === 1) ? null : (allSlots[keyFor(ti, d)] || null);
        for (const d of DIRS) if (!slots[d] && next[d]) { cards[d].pulse = 1; sfx.join(); }
        slots = next;
      });
      if (m.mode && m.mode !== mode) { mode = m.mode; lastActivity = now(); }
      syncModeUI();
      if (themeSynced && m.theme && m.theme !== themeName) applyTheme(m.theme);
      if (joinedCount() !== before) lastActivity = now();
    } else if (m.t === 'swipe') {
      const { ti, d } = parseSlot(m.slot);
      withTeam(ti, () => handleSwipe(d, m.dir, m.kind));
    } else if (m.t === 'poke') {
      const to = parseSlot(m.to), from = parseSlot(m.from);
      if (to.ti === from.ti && P[to.d] && P[from.d]) withTeam(to.ti, () => {
        cards[to.d].poked = 1; cards[to.d].pokeFrom = from.d; cards[to.d].shake = 1; cards[from.d].pulse = 1; sfx.poke(); lastActivity = now();
      });
    } else if (m.t === 'shutdown') {
      es.close(); showShutdown();
    } else if (m.t === 'tunnel') {
      loadInfo(); // 터널 주소가 생기거나 끊기면 QR 다시 만들기
    } else if (m.t === 'start') {
      // 폰의 '지금 시작' / '다시 도전' 버튼
      if ((state === 'lobby' && joinedCount() > 0) || state === 'result') { lastActivity = now(); startRun(); }
    }
  };
}

const KEYMAP = {
  ArrowUp: 'up', ArrowRight: 'right', ArrowDown: 'down', ArrowLeft: 'left',
  w: 'up', d: 'right', s: 'down', a: 'left', W: 'up', D: 'right', S: 'down', A: 'left',
};
addEventListener('keydown', e => {
  audio();
  if (e.target && e.target.tagName === 'SELECT') return;
  const k = e.key;
  if (KEYMAP[k]) {
    e.preventDefault();
    // 대결: WASD = 1팀(왼쪽), 방향키 = 2팀(오른쪽)
    const ti = vsOn() && k.startsWith('Arrow') ? 1 : 0;
    withTeam(ti, () => handleSwipe(KEYMAP[k], KEYMAP[k], 'key'));
    return;
  }
  if (k === 'q' || k === 'Q') { const o = Object.keys(RATIOS); setAspect(o[(o.indexOf(aspect) + 1) % o.length]); return; }
  if (k === '-' || k === '_') { setAspect(aspect, fit - 5); return; }
  if (k === '=' || k === '+') { setAspect(aspect, fit + 5); return; }
  if (k === 'v' || k === 'V') {
    if (state === 'lobby' || state === 'result') post('/match', { match: { coop: 'vs2', vs2: 'vs4', vs4: 'coop' }[match] });
    return;
  }
  if (k === 'Enter') {
    if (state === 'lobby' || state === 'result') startRun();
  } else if (k === 'Escape') {
    // 설정 창이 열려 있으면 창만 닫고, 아니면 처음 화면으로
    if (settingsEl.classList.contains('open')) settingsEl.classList.remove('open');
    else toLobby();
  } else if (k === 'r' || k === 'R') {
    post('/reset'); toLobby();
  } else if (k === 'f' || k === 'F') {
    toggleFull();
  } else if (k === 'n' || k === 'N') {
    skipStage();
  } else if (k === 'm' || k === 'M') {
    if (state === 'lobby' || state === 'result') setMode(mode === 'item' ? 'normal' : 'item');
  } else if (k === 't' || k === 'T') {
    const names = Object.keys(THEMES);
    setTheme(names[(names.indexOf(themeName) + 1) % names.length]);
  } else if (k === 'p' || k === 'P' || k === ' ') {
    e.preventDefault(); togglePause();
  } else if (k === 'Tab') {
    e.preventDefault(); toggleSettings();
  }
});

// ---------------- 설정 패널 ----------------
const settingsEl = document.getElementById('settings');
function toggleSettings() { settingsEl.classList.toggle('open'); }
function toggleFull() {
  const d = document, el = d.documentElement;
  try {
    if (d.fullscreenElement || d.webkitFullscreenElement) { const p = (d.exitFullscreen || d.webkitExitFullscreen).call(d); if (p && p.catch) p.catch(() => {}); }
    else { const f = el.requestFullscreen || el.webkitRequestFullscreen; if (f) { const p = f.call(el); if (p && p.catch) p.catch(() => {}); } }
  } catch (e) {}
}
document.getElementById('gear').onclick = toggleSettings;
document.getElementById('themeSel').value = themeName;
document.getElementById('themeSel').onchange = e => setTheme(e.target.value);
// 게임 방식(일반전/아이템전): PC 설정에서도 바꿈. 게임 중이면 서버가 거절 → 원래 값으로 되돌리고 안내
function syncModeUI() { const s = document.getElementById('modeSel'); if (s) s.value = mode; }
function setMode(m) {
  post('/mode', { mode: m }).then(r => {
    if (r && r.ok) { mode = r.mode; lastActivity = now(); }
    else fitNote = { text: '게임 방식은 대기·결과 화면에서만 바꿀 수 있어요', until: performance.now() + 2200 };
    syncModeUI();
  });
}
document.getElementById('modeSel').onchange = e => setMode(e.target.value);
syncModeUI();
// 게임 종료: 실수 방지로 3초 안에 두 번 눌러야 종료
const quitBtn = document.getElementById('quitBtn');
let quitArmed = 0;
quitBtn.onclick = async () => {
  if (now() - quitArmed > 3000) {
    quitArmed = now();
    quitBtn.textContent = '정말 종료? 한 번 더 누르기';
    setTimeout(() => { if (now() - quitArmed >= 3000) quitBtn.textContent = '게임 종료'; }, 3100);
    return;
  }
  quitBtn.disabled = true;
  await post('/shutdown');
  showShutdown();
};
function showShutdown() {
  document.body.innerHTML =
    '<div style="height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;' +
    'font-family:' + FONT.replace(/"/g, "'") + ';color:#2B2D42;background:#F4F1EA">' +
    '<div style="font-size:40px;font-weight:800">게임이 종료됐어요</div>' +
    '<div style="font-size:18px;color:#8A8C9E">서버와 인터넷 터널이 꺼졌어요. 이 탭은 닫아도 돼요.</div>' +
    '<div style="font-size:15px;color:#8A8C9E">다시 하려면 게임실행.bat을 실행하세요.</div></div>';
}
document.getElementById('closeSettings').onclick = () => settingsEl.classList.remove('open');
// 설정 창 바깥(게임 화면)을 클릭해도 닫힘
cv.addEventListener('pointerdown', e => {
  settingsEl.classList.remove('open');
  if (state === 'lobby' && overModeBadge(e)) setMode(mode === 'item' ? 'normal' : 'item');
});
// 대기 화면의 모드 배지: 마우스를 올리면 손가락 모양 + 테두리
let modeBadgeBox = null, modeBadgeHover = false;
function overModeBadge(e) {
  const b = modeBadgeBox; if (!b) return false;
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height;
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
}
cv.addEventListener('pointermove', e => {
  modeBadgeHover = state === 'lobby' && overModeBadge(e);
  cv.style.cursor = modeBadgeHover ? 'pointer' : '';
});
document.getElementById('resetSlots').onclick = () => { post('/reset'); toLobby(); };
document.getElementById('toLobby').onclick = toLobby;
document.getElementById('fullscreen').onclick = toggleFull;
// ---- 테스트 (발표·점검용) ----
// 봇만으로 진행: 폰 없이(또는 폰이 있어도) 도우미 봇 넷이 처음부터 끝까지 진행
function startBotRun() {
  startRun();
  botsOnly = true; testRun = true;
  settingsEl.classList.remove('open');
}
// 스테이지 넘기기: 지금 스테이지를 바로 클리어 처리 (카운트다운 중이면 그 스테이지를 건너뜀)
// '탈출 성공!' 화면에서 누르면 기다리지 않고 바로 다음 스테이지(마지막이면 결과)로
function skipStage() {
  if (state === 'clear') { nextStage(); return; }
  if (state !== 'play' && state !== 'countdown') return;
  testRun = true;
  stageTimes.push(state === 'play' ? stageElapsed(now()) : 0);
  if (runMatch !== 'coop') stageWinners.push(null);
  setState('clear');
}
document.getElementById('botRun').onclick = startBotRun;
document.getElementById('pauseBtn').onclick = togglePause;
document.getElementById('skipStage').onclick = skipStage;

// QR
let padURL = '';
let qrMods = null;
const ipSel = document.getElementById('ipSel');
function makeQR(url) {
  padURL = url;
  try {
    // 'H'(30% 복원): 가운데에 캐릭터를 얹어도 인식되게
    const q = qrcode(0, 'H');
    q.addData(url); q.make();
    const n = q.getModuleCount();
    // 가운데 캐릭터 자리(정사각, 홀짝 맞춰 정확히 가운데) — 전체 면적의 약 7%만 가림
    const cz = Math.max(5, Math.round(n * 0.27) | 1), c0 = (n - cz) / 2;
    const inLogo = (r, c) => r >= c0 && r < c0 + cz && c >= c0 && c < c0 + cz;
    qrMods = { n, dark: (r, c) => q.isDark(r, c), inLogo, logo: { c0, cz } };
  } catch (e) { qrMods = null; }
  drawSettingsQR();
}
// ⚙ 설정 창 안의 QR (게임 중 추가 참가용)
function drawSettingsQR() {
  const c = document.getElementById('setQR');
  if (!c) return;
  const g = c.getContext('2d'), S = c.width;
  g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
  if (qrMods) {
    const n = qrMods.n, q = 2, m = S / (n + q * 2);
    g.fillStyle = '#0A0F1E';
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (!qrMods.inLogo(r, k) && qrMods.dark(r, k)) g.fillRect((k + q) * m, (r + q) * m, Math.ceil(m), Math.ceil(m));
    const { c0, cz } = qrMods.logo;
    qrChar(g, (c0 + cz / 2 + q) * m, (c0 + cz / 2 + q) * m, cz * m * 0.5, '#FFFFFF');
  }
  document.getElementById('setQRUrl').textContent = padURL.replace(/^https?:\/\//, '');
}
// QR 주소 후보: 인터넷 터널(있으면 1순위) + 같은 Wi-Fi용 IP들
let tunnelState = 'off';
let usingTunnel = false;
function loadInfo() {
  return fetch('/info').then(r => r.json()).then(info => {
    tunnelState = info.tunnelState || 'off';
    const host = location.hostname;
    let ips = info.ips || [];
    if (host !== 'localhost' && host !== '127.0.0.1' && host !== '::1' && !ips.includes(host)) ips = [host, ...ips];
    const opts = [];
    if (info.tunnel) opts.push({ v: info.tunnel, label: '인터넷 (LTE/5G 가능) — 추천' });
    for (const ip of ips) opts.push({ v: `http://${ip}:${info.port}`, label: `같은 Wi-Fi · ${ip}` });
    if (!opts.length) opts.push({ v: location.origin, label: location.origin });

    let saved = null;
    try { saved = localStorage.getItem('maze-base'); } catch (e) {}
    ipSel.innerHTML = opts.map(o => `<option value="${o.v}">${o.label}</option>`).join('');
    // 터널이 새로 생기면 항상 터널 우선, 아니면 이전 선택 유지
    if (info.tunnel) ipSel.value = info.tunnel;
    else if (saved && opts.some(o => o.v === saved)) ipSel.value = saved;
    applyQR();
  }).catch(() => { makeQR(location.origin + '/pad'); });
}
function applyQR() {
  usingTunnel = /trycloudflare\.com/.test(ipSel.value);
  makeQR(ipSel.value + '/pad');
}
ipSel.onchange = () => { try { localStorage.setItem('maze-base', ipSel.value); } catch (e) {} applyQR(); };
loadInfo();

// ---------------- 파티클 ----------------
function burst(n) {
  const cx = W / 2, cy = H * 0.4;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = (0.3 + Math.random()) * Math.min(W, H) * 0.012;
    particles.push({
      x: cx + (Math.random() - 0.5) * W * 0.5, y: cy + (Math.random() - 0.5) * H * 0.2,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - Math.min(W, H) * 0.008,
      r: Math.min(W, H) * (0.006 + Math.random() * 0.008), rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      color: P[DIRS[i % 4]].color, life: 1,
    });
  }
}

// ---------------- 레이아웃 ----------------
let L = {};
// 화면 비율·크기 (⚙ 설정 / Q·-·= 키, 이 PC에 저장)
//  aspect: 'auto' 창 전체 | 'square' 1:1 | '4:3' | '16:9' — 창 안에서 그 비율 상자에만 그림 (남는 곳은 검은 여백)
//  fit: 화면 크기 % — 모니터가 가장자리를 잘라먹을 때(오버스캔) 줄여서 안쪽에 그림
const RATIOS = { auto: 0, square: 1, '4:3': 4 / 3, '16:9': 16 / 9 };
const RATIO_NAME = { auto: '창 전체', square: '1:1', '4:3': '4:3', '16:9': '16:9' };
let aspect = 'square', fit = 100; // 기본 화면 비율 1:1 (설정에서 바꾸면 이 PC에 저장된 값이 우선)
try {
  const a = localStorage.getItem('maze-aspect'); if (a in RATIOS) aspect = a;
  const f = +localStorage.getItem('maze-fit'); if (f >= 60 && f <= 100) fit = f;
} catch (e) {}
{
  const q = new URLSearchParams(location.search);
  if (q.get('square') === '1') aspect = 'square';
  if (q.get('ratio') in RATIOS) aspect = q.get('ratio');
  if (+q.get('fit') >= 60 && +q.get('fit') <= 100) fit = +q.get('fit');
}
let fitNote = null; // 바꿀 때 잠깐 띄우는 안내 {text, until}
function setAspect(a, f = fit) {
  aspect = a in RATIOS ? a : 'auto';
  fit = clamp(Math.round(f), 60, 100);
  try { localStorage.setItem('maze-aspect', aspect); localStorage.setItem('maze-fit', fit); } catch (e) {}
  syncAspectUI();
  fitNote = { text: `화면 비율 ${RATIO_NAME[aspect]} · 크기 ${fit}%`, until: performance.now() + 1800 };
  bgCache = null; mazeCache = null; frameCache = null;
  for (const T of teams) T.mazeCache = null;
  layout();
}
function syncAspectUI() {
  const sel = document.getElementById('aspectSel'); if (sel) sel.value = aspect;
  const fs = document.getElementById('fitSel'); if (fs) fs.value = fit;
  const fv = document.getElementById('fitVal'); if (fv) fv.textContent = fit + '%';
}
syncAspectUI();
document.getElementById('aspectSel').onchange = e => setAspect(e.target.value);
document.getElementById('fitSel').oninput = e => setAspect(aspect, +e.target.value);
// 게임을 그릴 상자: 창 × 크기% 안에서 고른 비율로 가장 크게, 가운데 정렬
function gameBox() {
  const vw = innerWidth, vh = innerHeight;
  let w = vw * fit / 100, h = vh * fit / 100;
  const r = RATIOS[aspect];
  if (r) { if (w / h > r) w = h * r; else h = w / r; }
  w = Math.floor(w); h = Math.floor(h);
  return { x: Math.floor((vw - w) / 2), y: Math.floor((vh - h) / 2), w, h };
}
function layout() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  // 고른 비율·크기 상자에만 그림 → 캔버스와 ⚙/설정 창 위치를 그 상자에 맞춤
  const B = gameBox();
  W = B.w; H = B.h;
  Object.assign(cv.style, { left: B.x + 'px', top: B.y + 'px', width: W + 'px', height: H + 'px' });
  const rs = document.documentElement.style;
  rs.setProperty('--bx', B.x + 'px'); rs.setProperty('--by', B.y + 'px'); rs.setProperty('--bh', H + 'px');
  document.documentElement.classList.toggle('boxed', W < innerWidth - 1 || H < innerHeight - 1);
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const u = Math.min(W, H);
  const pad = u * (C.padK || 0.025); // 세 테마 모두 같은 배치 (청사초롱 테두리는 이 여백 안에 얇게)
  const tbW = clamp(u * 0.34, 180, 520), tbH = clamp(u * 0.085, 48, 120);
  const sW = clamp(u * 0.13, 80, 200), sH = clamp(u * 0.22, 120, 300);
  L = { u, pad, tbW, tbH, sW, sH };
  const side = pad * 2 + sW;
  L.card = {
    up:    { x: W / 2 - tbW / 2, y: pad, w: tbW, h: tbH, vertical: false },
    down:  { x: W / 2 - tbW / 2, y: H - pad - tbH, w: tbW, h: tbH, vertical: false },
    left:  { x: pad, y: H / 2 - sH / 2, w: sW, h: sH, vertical: true },
    right: { x: W - pad - sW, y: H / 2 - sH / 2, w: sW, h: sH, vertical: true },
  };
  L.area = { x: side, y: pad * 2 + tbH, w: W - side * 2, h: H - (pad * 2 + tbH) * 2 };
  // 정사각형(1:1)에 가까운 화면: 사용자 요청으로 네 방향 칸을 각 면에 하나씩 두되,
  // 칸을 조금 작게(특히 옆 칸을 좁게) 해서 미로 폭을 최대한 확보
  L.square = W / H < 1.3;
  if (L.square) {
    const tW = clamp(u * 0.3, 160, 460), tH = clamp(u * 0.075, 44, 104);
    const s2W = clamp(u * 0.105, 66, 160), s2H = clamp(u * 0.2, 110, 270);
    const pd = pad * 0.7; // 옆 칸과 미로 사이 간격도 살짝 좁힘
    L.card.up = { x: W / 2 - tW / 2, y: pad, w: tW, h: tH, vertical: false };
    L.card.down = { x: W / 2 - tW / 2, y: H - pad - tH, w: tW, h: tH, vertical: false };
    L.card.left = { x: pad, y: H / 2 - s2H / 2, w: s2W, h: s2H, vertical: true };
    L.card.right = { x: W - pad - s2W, y: H / 2 - s2H / 2, w: s2W, h: s2H, vertical: true };
    const sx = pad + s2W + pd;
    L.area = { x: sx, y: pad * 2 + tH, w: W - sx * 2, h: H - (pad * 2 + tH) * 2 };
  }
  if (true) { // 사용자 요청: 대결은 화면비와 상관없이 항상 위아래로
    // 대결: 위 점수판, 그 아래 1팀 / 2팀을 위아래로. 팀마다 왼쪽에 [이름표 + 방향 칸 4개] 세로 줄, 오른쪽에 미로
    const hudH = clamp(u * 0.09, 56, 130);
    const top = pad + hudH + pad * 0.6, gapY = pad * 1.4; // 팀 구역 상자 사이가 붙지 않게 조금 띄움
    const blockH = (H - top - pad - gapY) / 2;
    const gap = pad * 0.3;
    const badgeH = blockH * 0.2, ch = (blockH - badgeH - gap * 4) / 4;
    // 세로로 긴 화면은 칸이 높아져 글자가 커짐 → 칸 폭도 높이에 맞춰 넓힘 (글자 넘침 방지)
    const colW = clamp(Math.max(u * 0.17, ch * 2.1), 110, Math.max(260, W * 0.3));
    L.vsHud = { y: pad, h: hudH };
    L.vs = [0, 1].map(i => {
      const y0 = top + i * (blockH + gapY);
      const card = {};
      ['up', 'down', 'left', 'right'].forEach((d, j) => {
        card[d] = { x: pad, y: y0 + badgeH + gap + j * (ch + gap), w: colW, h: ch, vertical: false };
      });
      const ax = pad + colW + pad * 0.6;
      return { badge: { x: pad, y: y0, w: colW, h: badgeH }, card, area: { x: ax, y: y0, w: W - pad - ax, h: blockH } };
    });
  } else {
  // 대결 배치: 맨 위 가운데 점수판, 그 아래 왼쪽 1팀 / 오른쪽 2팀. 팀마다 [팀 이름표 + 방향 칸 4개] 줄 아래 미로
    const hudH = clamp(u * 0.11, 64, 150);
    const top = pad + hudH + pad * 0.7;
    const halfW = (W - pad * 3) / 2;
    const rowH = clamp(u * 0.075, 44, 100);
    const badgeW = clamp(u * 0.12, 80, 190), gap = pad * 0.4;
    const cw = (halfW - badgeW - gap * 4) / 4;
    L.vsHud = { y: pad, h: hudH };
    L.vs = [0, 1].map(i => {
      const x0 = pad + i * (halfW + pad);
      const card = {};
      ['up', 'down', 'left', 'right'].forEach((d, j) => {
        card[d] = { x: x0 + badgeW + gap + j * (cw + gap), y: top, w: cw, h: rowH, vertical: false };
      });
      const ay = top + rowH + pad * 0.7;
      return { x: x0, w: halfW, badge: { x: x0, y: top, w: badgeW, h: rowH }, card, area: { x: x0, y: ay, w: halfW, h: H - pad - ay } };
    });
  }
}
addEventListener('resize', layout);

function mazeGeom() {
  const a = L.area;
  let cs = Math.floor(Math.min(a.w / maze.cols, a.h / maze.rows));
  const mw = cs * maze.cols, mh = cs * maze.rows;
  const ox = a.x + (a.w - mw) / 2, oy = a.y + (a.h - mh) / 2;
  // 아이템전도 일반전과 같은 크기로 화면을 가득 채움 (아이템 설명은 미로 바깥 벽 줄에 작게 적음)
  return { cs, ox: Math.round(ox), oy: Math.round(oy), mw, mh };
}

// ---------------- 그리기 ----------------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(str, x, y, size, color, weight = 700, align = 'center', base = 'middle') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
  ctx.fillText(str, x, y);
}

// 화면 크기 캔버스를 하나 만들어 draw()로 그려 둠 (그리는 동안만 ctx를 바꿔치기)
function offscreen(draw) {
  const c = document.createElement('canvas');
  // 창이 0 크기일 때(숨은 탭·최소화)도 0×0 캔버스가 생기지 않게 (0×0을 그리면 오류가 나서 화면이 멈춤)
  c.width = Math.max(1, Math.round(W * DPR)); c.height = Math.max(1, Math.round(H * DPR));
  const main = ctx;
  ctx = c.getContext('2d'); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  try { draw(); } finally { ctx = main; }
  return c;
}

// 네온 미로: 어두운 벽 + 길과 맞닿은 벽 가장자리를 하늘색→보라 네온선으로
function neonMazeLayer(cs, ox, oy, mw, mh) {
  const k = cs * 0.6;
  ctx.save();
  ctx.shadowColor = 'rgba(88,213,242,.25)'; ctx.shadowBlur = cs * 1.2;
  shape(ox, oy, mw, mh, k); ctx.fillStyle = C.wall; ctx.fill();
  ctx.restore();
  ctx.save();
  shape(ox, oy, mw, mh, k); ctx.clip();
  const isWall = (x, y) => y < 0 || y >= maze.rows || x < 0 || x >= maze.cols || maze.grid[y][x] === '#';
  // 길(바닥) + 칸마다 작은 점
  for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
    if (isWall(x, y)) continue;
    ctx.fillStyle = C.floor; ctx.fillRect(ox + x * cs, oy + y * cs, cs + 0.5, cs + 0.5);
    ctx.fillStyle = 'rgba(127,140,255,.18)';
    ctx.fillRect(ox + (x + 0.5) * cs - 1, oy + (y + 0.5) * cs - 1, 2, 2);
  }
  // 네온 가장자리
  ctx.beginPath();
  for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
    if (!isWall(x, y)) continue;
    const px = ox + x * cs, py = oy + y * cs;
    if (!isWall(x, y - 1)) { ctx.moveTo(px, py); ctx.lineTo(px + cs, py); }
    if (!isWall(x, y + 1)) { ctx.moveTo(px, py + cs); ctx.lineTo(px + cs, py + cs); }
    if (!isWall(x - 1, y)) { ctx.moveTo(px, py); ctx.lineTo(px, py + cs); }
    if (!isWall(x + 1, y)) { ctx.moveTo(px + cs, py); ctx.lineTo(px + cs, py + cs); }
  }
  const g = ctx.createLinearGradient(ox, oy, ox + mw, oy + mh);
  g.addColorStop(0, C.edgeA); g.addColorStop(1, C.edgeB);
  ctx.strokeStyle = g; ctx.lineCap = 'square';
  ctx.shadowColor = C.edgeA; ctx.shadowBlur = cs * 0.3;
  ctx.lineWidth = Math.max(1.5, cs * 0.05); ctx.stroke();
  ctx.shadowBlur = 0; ctx.globalAlpha = 0.9; ctx.lineWidth = Math.max(1, cs * 0.025); ctx.strokeStyle = '#DDF6FF'; ctx.stroke();
  ctx.restore();
  // 바깥 테두리
  shape(ox, oy, mw, mh, k); neonStroke(ox, oy, mw, mh, C.edgeA, C.edgeB, Math.max(2, cs * 0.06));
}

// 네온 배경: 남색 그라데이션 + 화면 모서리 쪽 회로선 (고정) + 회로를 따라 흐르는 빛 (매 프레임)
function rand(seed) { return () => (seed = seed * 16807 % 2147483647) / 2147483647; }
function buildCircuit() {
  const R = rand(20261116), u = L.u, traces = [];
  for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]]) {
    for (let i = 0; i < 6; i++) { // 위·아래 가장자리에서 들어오는 선
      const x0 = cx + sx * (u * 0.05 + i * u * 0.03 + R() * u * 0.008);
      const a = u * (0.03 + R() * 0.12), d = u * (0.015 + R() * 0.05), b = u * (0.03 + R() * 0.12);
      traces.push({ w: R() < 0.3 ? 2 : 1, pts: [[x0, cy - sy * 4], [x0, cy + sy * a], [x0 + sx * d, cy + sy * (a + d)], [x0 + sx * d, cy + sy * (a + d + b)]] });
    }
    for (let i = 0; i < 5; i++) { // 옆 가장자리에서 들어오는 선
      const y0 = cy + sy * (u * 0.2 + i * u * 0.028 + R() * u * 0.006);
      const a = u * (0.02 + R() * 0.08), d = u * (0.015 + R() * 0.04), b = u * (0.02 + R() * 0.08);
      traces.push({ w: R() < 0.3 ? 2 : 1, pts: [[cx - sx * 4, y0], [cx + sx * a, y0], [cx + sx * (a + d), y0 + sy * d], [cx + sx * (a + d + b), y0 + sy * d]] });
    }
  }
  for (const tr of traces) {
    tr.segs = []; tr.len = 0;
    for (let i = 1; i < tr.pts.length; i++) {
      const [x1, y1] = tr.pts[i - 1], [x2, y2] = tr.pts[i], l = Math.hypot(x2 - x1, y2 - y1);
      tr.segs.push({ x1, y1, x2, y2, l, at: tr.len }); tr.len += l;
    }
  }
  return traces;
}
// 선 끝을 r만큼 짧게: 끝에 빈 링이 달릴 때 선이 링 안까지 삐져 들어가지 않게
function trimEnd(pts, r) {
  const [a, b] = pts.slice(-2), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (l <= r) return pts;
  return [...pts.slice(0, -1), [b[0] - (b[0] - a[0]) / l * r, b[1] - (b[1] - a[1]) / l * r]];
}
function tracePoint(tr, d) {
  for (const sg of tr.segs) if (d <= sg.at + sg.l) { const k = (d - sg.at) / sg.l; return [sg.x1 + (sg.x2 - sg.x1) * k, sg.y1 + (sg.y2 - sg.y1) * k]; }
  const e = tr.segs[tr.segs.length - 1]; return [e.x2, e.y2];
}
let pulses = [], bgFade = 0; // bgFade: 게임 중 회로를 옅게 하는 정도 (0 그대로 ~ 1 옅게)
const CIRCUIT_FADE = 0.6; // 게임 중 회로·칩 다리를 얼마나 옅게 할지 (0.6 = 40%만 보임)
// 크림(인쇄) 배경: 미색 종이 + 종이 섬유 티끌 + 왼쪽 위 분홍·오른쪽 아래 파랑 망점 (리소 인쇄 느낌)
function paperBackground() {
  const key = `print|${W}x${H}|${DPR}`;
  if (!bgCache || bgCache.key !== key) {
    bgCache = { key, cv: offscreen(() => {
      ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
      const R = rand(4813), u = L.u || Math.min(W, H);
      // 종이 티끌
      for (let i = 0; i < (W * H) / 900; i++) {
        ctx.fillStyle = R() < 0.5 ? 'rgba(94,86,75,.10)' : 'rgba(255,255,255,.35)';
        ctx.fillRect(R() * W, R() * H, 1 + R() * 1.5, 1);
      }
      // 모서리 망점: 모서리에서 멀어질수록 점이 작아짐
      const step = Math.max(7, u * 0.014);
      const corner = (cx, cy, color, reach) => {
        ctx.fillStyle = color;
        for (let y = step / 2; y < H; y += step) for (let x = (Math.round(y / step) % 2) * step / 2; x < W; x += step) {
          const k = 1 - Math.hypot(x - cx, y - cy) / reach;
          if (k <= 0) continue;
          ctx.beginPath(); ctx.arc(x, y, step * 0.42 * k, 0, Math.PI * 2); ctx.fill();
        }
      };
      corner(0, 0, 'rgba(255,79,123,.22)', u * 0.55);
      corner(W, H, 'rgba(45,107,255,.18)', u * 0.6);
    }) };
  }
  ctx.drawImage(bgCache.cv, 0, 0, W, H);
}
function drawBackground(t) {
  if (C.nature) return natureBackground();
  if (C.print) return paperBackground();
  if (!C.neon) { ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); return; }
  const key = `${W}x${H}|${DPR}`;
  if (!bgCache || bgCache.key !== key) {
    const traces = buildCircuit();
    bgCache = { key, traces, cv: offscreen(() => {
      const g = ctx.createRadialGradient(W / 2, -H * 0.1, 0, W / 2, -H * 0.1, Math.max(W, H) * 1.05);
      g.addColorStop(0, C.bgTop); g.addColorStop(0.55, '#06101F'); g.addColorStop(1, C.bg);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      const lg = ctx.createLinearGradient(0, 0, 0, H);
      lg.addColorStop(0, '#3F5BFF'); lg.addColorStop(0.5, '#5546FF'); lg.addColorStop(1, '#8B45FF');
      ctx.globalAlpha = 0.55; ctx.strokeStyle = lg; ctx.fillStyle = lg; ctx.lineJoin = 'round';
      // 빈 링 자리: 링으로 끝나는 선은 링 가장자리에서 멈추고, 같은 자리에서 끝나는 가는 선도 링 안으로 들어가지 않게
      const RING = L.u * 0.006, rings = traces.filter(tr => tr.w > 1).map(tr => tr.pts[tr.pts.length - 1]);
      for (const tr of traces) {
        const [ex, ey] = tr.pts[tr.pts.length - 1];
        const inRing = tr.w === 1 && rings.some(([rx, ry]) => Math.hypot(rx - ex, ry - ey) < RING * 1.5);
        ctx.lineWidth = tr.w * Math.max(1, L.u * 0.0012);
        ctx.beginPath(); (tr.w > 1 || inRing ? trimEnd(tr.pts, RING) : tr.pts).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
        if (inRing) continue;
        ctx.beginPath(); ctx.arc(ex, ey, tr.w > 1 ? RING : L.u * 0.004, 0, Math.PI * 2);
        if (tr.w > 1) { ctx.globalAlpha = 0.8; ctx.strokeStyle = '#DDE6FF'; ctx.stroke(); ctx.strokeStyle = lg; ctx.globalAlpha = 0.55; }
        else ctx.fill();
      }
      ctx.globalAlpha = 1;
    }) };
    pulses = [];
  }
  // 게임 중(카운트다운·플레이·클리어)에는 회로가 옅어져(투명도↑) 미로가 또렷하게 떠 보임. 대기·결과 화면은 그대로
  // 회로 없는 바탕을 깔고, 그 위에 회로 있는 배경을 옅게 겹침 (서서히 바뀜)
  const fadeOn = state === 'countdown' || state === 'play' || state === 'clear';
  bgFade += ((fadeOn ? 1 : 0) - bgFade) * Math.min(1, Math.max(0, t - (bgCache.fadeT || t)) / 350); bgCache.fadeT = t;
  if (bgFade > 0.01) {
    if (!bgCache.plain) bgCache.plain = offscreen(() => {
      const g = ctx.createRadialGradient(W / 2, -H * 0.1, 0, W / 2, -H * 0.1, Math.max(W, H) * 1.05);
      g.addColorStop(0, C.bgTop); g.addColorStop(0.55, '#06101F'); g.addColorStop(1, C.bg);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    });
    ctx.drawImage(bgCache.plain, 0, 0, W, H);
  }
  ctx.globalAlpha = 1 - CIRCUIT_FADE * bgFade; ctx.drawImage(bgCache.cv, 0, 0, W, H); ctx.globalAlpha = 1;
  // 흐르는 빛
  const tr = bgCache.traces;
  while (pulses.length < 6) pulses.push({ tr: tr[Math.floor(Math.random() * tr.length)], t0: t + Math.random() * 1500, sp: L.u * (0.05 + Math.random() * 0.04) / 1000 }); // 천천히 흐르게
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const p of pulses) {
    const d = (t - p.t0) * p.sp;
    if (d < 0) continue;
    if (d > p.tr.len) { p.done = true; continue; }
    const fade = Math.min(1, d / (L.u * 0.03), (p.tr.len - d) / (L.u * 0.03)) * (1 - CIRCUIT_FADE * bgFade); // 게임 중엔 빛도 같이 옅게
    // 광섬유 빛: 선을 따라 가늘고 긴 빛줄기가 흐름 (바깥 은은한 번짐 + 아주 가는 밝은 심, 뒤로 갈수록 흐려짐)
    const TAIL = L.u * 0.07, M = 16, seg = [];
    for (let i = 0; i <= M; i++) seg.push(tracePoint(p.tr, Math.max(0, d - TAIL * i / M)));
    for (const [w, col, k0] of [[L.u * 0.005, '#5A6CFF', 0.35], [Math.max(1, L.u * 0.0016), '#E8F4FF', 1]]) {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = k0 < 1 ? 'butt' : 'round'; // 번짐은 조각끼리 안 겹치게 (겹치면 마디가 밝게 뜸)
      for (let i = 0; i < M; i++) {
        ctx.globalAlpha = fade * k0 * Math.pow(1 - i / M, 1.6);
        ctx.beginPath(); ctx.moveTo(seg[i][0], seg[i][1]); ctx.lineTo(seg[i + 1][0], seg[i + 1][1]); ctx.stroke();
      }
    }
    // 머리: 작고 또렷한 빛점
    const hg = ctx.createRadialGradient(seg[0][0], seg[0][1], 0, seg[0][0], seg[0][1], L.u * 0.006);
    hg.addColorStop(0, 'rgba(255,255,255,1)'); hg.addColorStop(0.35, 'rgba(190,210,255,.7)'); hg.addColorStop(1, 'rgba(120,140,255,0)');
    ctx.globalAlpha = fade; ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(seg[0][0], seg[0][1], L.u * 0.006, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  pulses = pulses.filter(p => !p.done);
}

// ---------------- 자연 테마 (숲속 산울타리 미로) ----------------
// 게임 지도처럼 위에서 내려다본 숲속 미로: 빽빽한 숲에 둘러싸인 풀밭 길 + 가운데로 밟혀 난 흙길 +
// 작은 잎이 촘촘한 산울타리(둘레 바닥에 짙은 그늘) + 울타리 끝마다 등불 + 가운데는 밝고 가장자리는 어두운 조명.
// 질감(잎·풀·흙)은 타일을 한 번 만들어 패턴으로 채움 → 큰 동그라미를 흩뿌린 것보다 훨씬 촘촘하고 자연스러움
// 화면 테두리 장식 자리 (지금 테마들은 쓰지 않음, 그리기 순서는 그대로 둠)
function drawScreenFrame() {}
function drawFrameCorners() {}
const HEDGE_PAL = ['#0F1C0B', '#162812', '#1F3517', '#29441D', '#345423', '#41662B', '#527A35'];
const CANOPY_PAL = ['#0B150A', '#11200E', '#182C13', '#203819', '#2A471F', '#365726'];

// 질감 타일 (화면 배율 DPR까지 반영해 선명하게). key마다 한 번만 만듦
const texCache = {};
function texTile(key, size, draw) {
  const k = `${key}|${DPR}`;
  if (texCache[k]) return texCache[k];
  const c = document.createElement('canvas'); c.width = c.height = Math.round(size * DPR);
  const g = c.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
  draw(g, size);
  const pat = g.createPattern(c, 'repeat');
  pat.setTransform(new DOMMatrix().scale(1 / DPR)); // 그리는 쪽 ctx도 DPR배라서 되돌림
  return (texCache[k] = pat);
}
// 잎 타일: 작은 잎(가늘고 긴 타원)을 어두운 것부터 밝은 것 순으로 빽빽하게 겹침. 이음매가 안 보이게 가장자리는 반대편에도 찍음
function leafTile(key, pal, size = 140, n = 2600, leaf = 2.4) {
  return texTile(key, size, (g, S) => {
    let sd = key.length * 977 + 13; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    g.fillStyle = pal[0]; g.fillRect(0, 0, S, S);
    for (let i = 0; i < n; i++) {
      const t = i / n, ci = Math.min(pal.length - 1, Math.floor(t * (pal.length - 1) + R() * 1.6));
      const x = R() * S, y = R() * S, rx = leaf * (0.6 + R() * 0.8), ry = rx * (0.35 + R() * 0.25), a = R() * Math.PI;
      g.fillStyle = pal[ci]; g.globalAlpha = 0.65 + R() * 0.35;
      for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) {
        if (ox && Math.abs(x + ox - S / 2) > S / 2 + rx * 2) continue;
        if (oy && Math.abs(y + oy - S / 2) > S / 2 + rx * 2) continue;
        g.beginPath(); g.ellipse(x + ox, y + oy, rx, ry, a, 0, Math.PI * 2); g.fill();
      }
    }
    g.globalAlpha = 1;
  });
}
// 풀밭 타일: 얼룩진 큰 반점 + 가는 풀잎
function grassTile() {
  return texTile('grass', 180, (g, S) => {
    let sd = 4401; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    g.fillStyle = '#66763A'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 70; i++) {
      const x = R() * S, y = R() * S, r = 8 + R() * 22, light = R() < 0.5;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, light ? 'rgba(150,160,80,.3)' : 'rgba(40,50,18,.22)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr;
      for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S], [S, S], [-S, -S], [S, -S], [-S, S]]) { g.beginPath(); g.arc(x + ox, y + oy, r, 0, Math.PI * 2); g.fill(); }
    }
    g.lineCap = 'round';
    for (let i = 0; i < 1400; i++) {
      const x = R() * S, y = R() * S, l = 1.5 + R() * 3, a = -Math.PI / 2 + (R() - 0.5) * 0.9;
      g.strokeStyle = R() < 0.5 ? `rgba(18,28,8,${0.35 + R() * 0.3})` : `rgba(${120 + R() * 40},${135 + R() * 40},${60 + R() * 20},${0.18 + R() * 0.22})`;
      g.lineWidth = 0.6 + R() * 0.6;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
  });
}
// 흙길 타일: 마른 흙 + 잔돌 + 풀 조금
function dirtTile() {
  return texTile('dirt', 150, (g, S) => {
    let sd = 9127; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    g.fillStyle = '#94804E'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 50; i++) {
      const x = R() * S, y = R() * S, r = 6 + R() * 16;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, R() < 0.5 ? 'rgba(150,128,80,.3)' : 'rgba(45,38,18,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 900; i++) {
      const s = 0.6 + R() * 1.6;
      g.fillStyle = R() < 0.6 ? `rgba(40,32,15,${0.3 + R() * 0.3})` : `rgba(185,165,115,${0.25 + R() * 0.3})`;
      g.fillRect(R() * S, R() * S, s, s);
    }
  });
}

// 나무 꼭대기 하나: 잎 질감 원 + 둥근 명암(왼쪽 위 밝고 오른쪽 아래 어둡게) + 바닥 그림자
function canopy(x, y, r, pat, shade = 1) {
  ctx.save();
  blurOn(ctx, Math.max(2, r * 0.18), 'rgba(0,0,0,.6)');
  ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.beginPath(); ctx.ellipse(x + r * 0.22, y + r * 0.28, r * 1.02, r * 0.96, 0, 0, Math.PI * 2); ctx.fill();
  blurOff(ctx);
  ctx.fillStyle = pat; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05);
  g.addColorStop(0, `rgba(150,190,90,${0.16 * shade})`); g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.55 * shade})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// 숲 배경: 화면 전체를 겹겹이 나무 꼭대기로
function natureBackground() {
  const key = `nature|${W}x${H}|${DPR}`;
  if (!bgCache || bgCache.key !== key) bgCache = { key, cv: offscreen(() => {
    const u = Math.min(W, H), R = rand(7302);
    const deep = leafTile('canopyDeep', CANOPY_PAL.slice(0, 4), 160, 2400, 3);
    const leaf = leafTile('canopy', CANOPY_PAL, 160, 2600, 3.2);
    ctx.fillStyle = deep; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, 0, W, H);
    // 큰 나무부터 작은 나무 순으로 (나중 것이 위에 겹침)
    const area = (W * H) / (1280 * 800);
    for (const [k, n] of [[0.11, 26], [0.085, 40], [0.065, 55]]) {
      for (let i = 0; i < n * area; i++) canopy(R() * W, R() * H, u * k * (0.7 + R() * 0.5), leaf, 1);
    }
    // 가장자리로 갈수록 더 어둡게
    const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  }) };
  ctx.drawImage(bgCache.cv, 0, 0, W, H);
}

// 숲속 산울타리 미로판
function natureMazeLayer(cs, ox, oy, mw, mh) {
  const inside = (x, y) => y >= 0 && y < maze.rows && x >= 0 && x < maze.cols;
  const isWall = (x, y) => inside(x, y) && maze.grid[y][x] === '#';
  const isFloor = (x, y) => inside(x, y) && maze.grid[y][x] !== '#';
  const cx = x => ox + (x + 0.5) * cs, cy = y => oy + (y + 0.5) * cs;
  const m = cs * 0.6; // 울타리 바깥 풀밭 테두리
  const linkPath = (g, test) => {
    g.beginPath();
    for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
      if (!test(x, y)) continue;
      g.moveTo(cx(x), cy(y)); g.lineTo(cx(x) + 0.01, cy(y));
      if (test(x + 1, y)) { g.moveTo(cx(x), cy(y)); g.lineTo(cx(x + 1), cy(y)); }
      if (test(x, y + 1)) { g.moveTo(cx(x), cy(y)); g.lineTo(cx(x), cy(y + 1)); }
    }
  };
  // 1) 풀밭 (숲과의 경계는 흐리게 번짐)
  ctx.save();
  blurOn(ctx, Math.max(3, cs * 0.3), '#2E3A18');
  rr(ox - m, oy - m, mw + m * 2, mh + m * 2, cs * 0.35); ctx.fillStyle = '#2E3A18'; ctx.fill();
  blurOff(ctx);
  rr(ox - m * 0.75, oy - m * 0.75, mw + m * 1.5, mh + m * 1.5, cs * 0.25); ctx.fillStyle = grassTile(); ctx.fill();
  ctx.clip();
  // 2) 밟혀 난 흙길: 선 하나로 긋지 않고, 길 가운데를 따라 흐릿한 흙 자국을 불규칙하게 찍음
  //    (좌우로 구불구불 + 크기·짙기 들쭉날쭉 + 군데군데 풀이 다시 덮인 곳) → 사람들이 다니며 닳은 길처럼
  {
    const R2 = rand(maze.grid.join('').split('#').length * 53 + 7);
    const mk = document.createElement('canvas'); mk.width = Math.round(W * DPR); mk.height = Math.round(H * DPR);
    const g2 = mk.getContext('2d'); g2.setTransform(DPR, 0, 0, DPR, 0, 0);
    const blot = (x, y, r, a) => {
      const gr = g2.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(0.6, `rgba(0,0,0,${a * 0.55})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g2.fillStyle = gr; g2.beginPath(); g2.arc(x, y, r, 0, Math.PI * 2); g2.fill();
    };
    const step = cs * 0.1;
    const segs = [];
    for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
      if (!isFloor(x, y)) continue;
      if (isFloor(x + 1, y)) segs.push([cx(x), cy(y), cx(x + 1), cy(y)]);
      if (isFloor(x, y + 1)) segs.push([cx(x), cy(y), cx(x), cy(y + 1)]);
      // 갈림길·모퉁이는 많이 밟혀서 넓게 닳음
      const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => isFloor(x + dx, y + dy)).length;
      if (n >= 3 || n === 2 && !(isFloor(x + 1, y) && isFloor(x - 1, y)) && !(isFloor(x, y + 1) && isFloor(x, y - 1))) blot(cx(x), cy(y), cs * (0.28 + R2() * 0.08), 0.45);
    }
    for (const [x1, y1, x2, y2] of segs) {
      const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
      const ph = R2() * 6.28, fq = 1.5 + R2() * 2, amp = cs * (0.04 + R2() * 0.06);
      const worn = 0.55 + R2() * 0.45; // 구간마다 닳은 정도가 다름
      for (let d = 0; d <= len; d += step) {
        if (R2() < 0.1) continue; // 군데군데 풀이 덮인 곳
        const k = d / len, wob = Math.sin(ph + k * fq * Math.PI) * amp + (R2() - 0.5) * cs * 0.05;
        const px = x1 + (x2 - x1) * k + nx * wob, py = y1 + (y2 - y1) * k + ny * wob;
        blot(px, py, cs * (0.1 + R2() * 0.12), (0.35 + R2() * 0.35) * worn);
      }
    }
    // 흙 질감을 자국 모양대로만 남김
    g2.globalCompositeOperation = 'source-in';
    g2.fillStyle = dirtTile(); g2.fillRect(0, 0, W, H);
    ctx.drawImage(mk, 0, 0, W, H);
  }
  ctx.restore();
  const lw = cs * 0.84;
  // 3) 울타리 둘레 그늘: 바닥에 짙고 흐리게 (오른쪽 아래가 조금 더)
  ctx.save();
  linkPath(ctx, isWall); ctx.lineCap = 'square'; ctx.lineJoin = 'round';
  blurOn(ctx, Math.max(3, cs * 0.2), 'rgba(4,8,2,.72)');
  ctx.lineWidth = lw * 1.4; ctx.strokeStyle = 'rgba(4,8,2,.72)'; ctx.stroke();
  ctx.translate(cs * 0.08, cs * 0.11); linkPath(ctx, isWall); ctx.lineWidth = lw * 1.05; ctx.strokeStyle = 'rgba(4,8,2,.62)'; ctx.stroke();
  blurOff(ctx);
  ctx.restore();
  // 4) 울타리 본체: 따로 그려서(무늬·명암을 울타리 안에만) 한 번에 얹음
  const hc = document.createElement('canvas'); hc.width = Math.round(W * DPR); hc.height = Math.round(H * DPR);
  const g = hc.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
  linkPath(g, isWall); g.lineCap = 'square'; g.lineJoin = 'round'; g.lineWidth = lw;
  g.strokeStyle = leafTile('hedge', HEDGE_PAL, 140, 3200, Math.max(1.6, Math.min(3, cs * 0.06))); g.stroke();
  // 울타리 가장자리를 들쭉날쭉하게: 길 쪽 면을 따라 잎이 삐져나오게 찍음 (곧은 선 대신 덤불 가장자리)
  {
    const RF = rand(maze.cols * 977 + maze.rows * 31);
    const half = lw / 2, leaf = Math.max(1.4, Math.min(3, cs * 0.055));
    for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
      if (!isWall(x, y)) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (isWall(x + dx, y + dy)) continue; // 울타리끼리 붙은 면은 건너뜀
        // 이 면을 따라: 가로(t)는 칸 너비 전체, 바깥쪽(o)은 면에서 조금 안팎으로
        const n = Math.round(cs / leaf * 2.2);
        for (let i = 0; i < n; i++) {
          const t = (RF() - 0.5) * cs * (isWall(x - dy, y - dx) || isWall(x + dy, y + dx) ? 1 : 0.86);
          const o = half - leaf * 0.6 + RF() * leaf * 2.4 * (RF() < 0.75 ? 1 : 1.8);
          const px = cx(x) + dx * o + dy * t, py = cy(y) + dy * o + dx * t;
          g.fillStyle = HEDGE_PAL[1 + Math.floor(RF() * 4)]; g.globalAlpha = 0.7 + RF() * 0.3;
          g.beginPath(); g.ellipse(px, py, leaf * (0.7 + RF() * 0.7), leaf * (0.35 + RF() * 0.3), RF() * Math.PI, 0, Math.PI * 2); g.fill();
        }
      }
    }
    g.globalAlpha = 1;
  }
  g.globalCompositeOperation = 'source-atop';
  // 명암: 오른쪽 아래 가장자리는 어둡게, 왼쪽 위 가장자리는 밝게 (빛은 왼쪽 위)
  blurOn(g, Math.max(1, cs * 0.05), 'rgba(2,6,1,.5)');
  g.save(); g.translate(cs * 0.09, cs * 0.12); linkPath(g, isWall); g.lineWidth = lw; g.strokeStyle = 'rgba(2,6,1,.5)'; g.stroke(); g.restore();
  g.save(); g.translate(-cs * 0.07, -cs * 0.09); linkPath(g, isWall); g.lineWidth = lw * 0.7; g.strokeStyle = 'rgba(160,205,100,.2)'; g.stroke(); g.restore();
  blurOff(g);
  ctx.drawImage(hc, 0, 0, W, H);
  // 5) 등불: 미로 안쪽 울타리 끝(이웃 울타리가 하나뿐인 칸)마다 작은 등 + 따뜻한 빛 웅덩이
  ctx.save();
  for (let y = 1; y < maze.rows - 1; y++) for (let x = 1; x < maze.cols - 1; x++) {
    if (!isWall(x, y)) continue;
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => isWall(x + dx, y + dy));
    if (nb.length !== 1) continue;
    const [dx, dy] = nb[0];
    const lx = cx(x) - dx * cs * 0.47, ly = cy(y) - dy * cs * 0.47; // 울타리 끝머리 바로 앞
    ctx.globalCompositeOperation = 'lighter';
    const pool = ctx.createRadialGradient(lx, ly, 0, lx, ly, cs * 1.5);
    pool.addColorStop(0, 'rgba(255,196,100,.55)'); pool.addColorStop(0.25, 'rgba(245,165,70,.24)'); pool.addColorStop(1, 'rgba(240,150,50,0)');
    ctx.fillStyle = pool; ctx.beginPath(); ctx.arc(lx, ly, cs * 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    // 위에서 본 작은 등: 그림자 → 쇠 테두리 → 호박색 유리(가운데가 하얗게 밝음) → 유리 위 가는 십자 쇠살 → 빛 번짐 → 반짝임
    const r = Math.max(1.8, cs * 0.075);
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.arc(lx + r * 0.45, ly + r * 0.55, r * 1.25, 0, Math.PI * 2); ctx.fill();
    const rim = ctx.createRadialGradient(lx - r * 0.4, ly - r * 0.4, 0, lx, ly, r * 1.25);
    rim.addColorStop(0, '#7A5A2E'); rim.addColorStop(1, '#2A1B0B');
    ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(lx, ly, r * 1.2, 0, Math.PI * 2); ctx.fill();
    const fg = ctx.createRadialGradient(lx - r * 0.2, ly - r * 0.2, 0, lx, ly, r * 0.9);
    fg.addColorStop(0, '#FFFBE6'); fg.addColorStop(0.3, '#FFD978'); fg.addColorStop(0.7, '#F59A2E'); fg.addColorStop(1, '#B8531A');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(lx, ly, r * 0.85, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(70,40,14,.45)'; ctx.lineWidth = Math.max(0.5, r * 0.09); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx - r * 0.85, ly); ctx.lineTo(lx + r * 0.85, ly); ctx.moveTo(lx, ly - r * 0.85); ctx.lineTo(lx, ly + r * 0.85); ctx.stroke();
    ctx.globalCompositeOperation = 'lighter'; // 유리 가장자리의 은은한 빛 번짐
    const bloom = ctx.createRadialGradient(lx, ly, r * 0.6, lx, ly, r * 2.4);
    bloom.addColorStop(0, 'rgba(255,200,110,.35)'); bloom.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = bloom; ctx.beginPath(); ctx.arc(lx, ly, r * 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(255,255,240,.85)'; ctx.beginPath(); ctx.arc(lx - r * 0.45, ly - r * 0.45, Math.max(0.6, r * 0.16), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // 6) 조명: 가운데는 은은하게 밝고 가장자리로 갈수록 어둡게
  const v = ctx.createRadialGradient(ox + mw / 2, oy + mh / 2, Math.min(mw, mh) * 0.1, ox + mw / 2, oy + mh / 2, Math.max(mw, mh) * 0.78);
  v.addColorStop(0, 'rgba(255,235,170,.1)'); v.addColorStop(0.6, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)');
  ctx.fillStyle = v; ctx.fillRect(ox - m, oy - m, mw + m * 2, mh + m * 2);
}

// 비상구 표지판: 받은 그림(themes/exit-sign.png, 'EXIT' 글자 부분은 잘라냄)을 그대로 씀.
// 그림 왼쪽 절반 = 문과 뛰는 사람, 오른쪽 절반 = 화살표. (dx, dy) = 들어가는 방향:
// 왼쪽이면 그림 전체를 좌우로 뒤집고, 위·아래면 사람은 그대로 두고 화살표 절반만 돌려서 그림
const exitImg = new Image();
exitImg.onload = () => { mazeCache = null; };
exitImg.src = 'themes/exit-sign.png';
let exitSprite = null;
// 비상구 그림(문 + 달리는 사람 + 화살표)을 쓰임새별로 나눔 (h = 그릴 높이 CSS px, 기기 픽셀 크기로 직접 만듦)
//  fill = 흰 부분 전체(문 + 화살표, 사람 자리 포함) / man = 문 안의 사람 / arrow = 오른쪽 화살표 / outline = fill의 바깥 윤곽선
let exitArtCache = null;
function exitArt(h) {
  if (!(exitImg.complete && exitImg.naturalWidth > 0)) return null;
  // 작게 줄이면 사람 둘레의 가는 흰 틈이 끊겨 사람을 못 찾으므로, 최소 160픽셀 높이에서 나눈 뒤 줄여서 그림
  const H = Math.max(160, Math.round(h * DPR));
  const hk = Math.round(h * DPR);
  if (exitArtCache && exitArtCache.H === H && exitArtCache.hk === hk) return exitArtCache;
  const iw = exitImg.naturalWidth, ih = exitImg.naturalHeight, Wd = Math.max(16, Math.round(H * iw / ih));
  const c = document.createElement('canvas'); c.width = Wd; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(exitImg, 0, 0, iw, ih, 0, 0, Wd, H);
  const px = g.getImageData(0, 0, Wd, H).data, white = new Uint8Array(Wd * H);
  for (let i = 0; i < Wd * H; i++) white[i] = px[i * 4] > 170 && px[i * 4 + 1] > 170 && px[i * 4 + 2] > 170 ? 1 : 0;
  // 흰 문 안에 갇힌 초록 = 사람: 가장자리에서 흰색이 아닌 곳을 따라 번져 나가 닿지 않는 곳
  const out = new Uint8Array(Wd * H), q = [];
  for (let x = 0; x < Wd; x++) q.push(x, (H - 1) * Wd + x);
  for (let y = 0; y < H; y++) q.push(y * Wd, y * Wd + Wd - 1);
  while (q.length) {
    const i = q.pop(); if (out[i] || white[i]) continue; out[i] = 1;
    const x = i % Wd, y = (i / Wd) | 0;
    if (x > 0) q.push(i - 1); if (x < Wd - 1) q.push(i + 1); if (y > 0) q.push(i - Wd); if (y < H - 1) q.push(i + Wd);
  }
  const Ht = Math.max(1, h * DPR), t = Math.max(1, Math.round(Math.max(1.3, Ht * 0.022) * H / Ht)); // 줄여 그린 뒤에도 선이 1.3픽셀 이상
  const near = (x, y, test, r) => { for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (dx * dx + dy * dy <= r * r && xx >= 0 && yy >= 0 && xx < Wd && yy < H && test(yy * Wd + xx)) return true; } return false; };
  const mk = test => {
    const o = document.createElement('canvas'); o.width = Wd; o.height = H;
    const og = o.getContext('2d'), im = og.createImageData(Wd, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < Wd; x++) if (test(x, y)) { const k = (y * Wd + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = im.data[k + 3] = 255; }
    og.putImageData(im, 0, 0); return o;
  };
  const split = Wd * 0.52;
  // 사람 몸은 손끝이 문 가장자리에 닿아 바깥 초록과 이어져 있음 → 문 네모를 찾고, 그 안에서 몸통부터 번져 나가 사람을 찾음
  let x0 = -1, x1 = -1;
  for (let x = 0; x < split; x++) { let n = 0; for (let y = 0; y < H; y++) n += white[y * Wd + x]; if (n > H * 0.5) { if (x0 < 0) x0 = x; x1 = x; } }
  let y0 = -1, y1 = -1;
  if (x0 >= 0) for (let y = 0; y < H; y++) { let n = 0; for (let x = x0; x <= x1; x++) n += white[y * Wd + x]; if (n > (x1 - x0 + 1) * 0.3) { if (y0 < 0) y0 = y; y1 = y; } }
  const body = new Uint8Array(Wd * H);
  if (x0 >= 0 && y0 >= 0) {
    const bw = x1 - x0, bh = y1 - y0, st = [];
    for (let y = Math.round(y0 + bh * 0.25); y <= y0 + bh * 0.6; y++) for (let x = Math.round(x0 + bw * 0.3); x <= x0 + bw * 0.7; x++) if (!white[y * Wd + x]) st.push(y * Wd + x);
    while (st.length) {
      const i = st.pop(); if (body[i] || white[i]) continue;
      const x = i % Wd, y = (i / Wd) | 0; if (x < x0 || x > x1 || y < y0 || y > y1) continue;
      body[i] = 1;
      st.push(i - 1, i + 1, i - Wd, i + Wd);
    }
  }
  const isFill = i => !out[i] || body[i], isMan = i => (!white[i] && !out[i]) || body[i];
  const fill = mk((x, y) => isFill(y * Wd + x));
  const man = mk((x, y) => isMan(y * Wd + x) || near(x, y, isMan, Math.max(1, t - 1))); // 사람은 살짝 굵게
  const arrow = mk((x, y) => x > split && white[y * Wd + x]);
  const outline = mk((x, y) => { const i = y * Wd + x; return isFill(i) ? near(x, y, j => !isFill(j), t) || x === 0 || y === 0 || x === Wd - 1 || y === H - 1 : near(x, y, isFill, t); });
  return (exitArtCache = { H, hk, fill, man, arrow, outline, aspect: Wd / H, tints: new Map() });
}
// 그림에 색 입히기 (worn = 도장처럼 잉크가 군데군데 덜 묻게)
function exitTint(art, which, color, worn = false) {
  const key = which + color + worn;
  if (art.tints.has(key)) return art.tints.get(key);
  const m = art[which], o = document.createElement('canvas'); o.width = m.width; o.height = m.height;
  const g = o.getContext('2d'); g.drawImage(m, 0, 0);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, o.width, o.height);
  if (worn) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = inkWearTile(); g.fillRect(0, 0, o.width, o.height); }
  art.tints.set(key, o);
  return o;
}
// 출구 간판: 가로로 긴 판에 문·사람·화살표 그림. 출구가 왼쪽으로 열리면 그림을 뒤집음
function drawExitSign(t, cs, ox, oy) {
  const EXIT_GREEN = '#1F9849', NEON_GREEN = '#43F08C', INK_GREEN = '#1E6B36';
  const glow = 0.5 + 0.5 * Math.sin(t / 300);
  const open = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([dx, dy]) => !isWall(maze.exit.x - dx, maze.exit.y - dy)) || [1, 0];
  const flip = open[0] < 0;
  // 한 칸에 딱 맞는 정사각형 판: 가운데에 비상구 마크(문 + 달리는 사람)만 (화살표 없음)
  const sh = cs * 0.9, ih = sh * 0.78, cx = ox + (maze.exit.x + 0.5) * cs, cy = oy + (maze.exit.y + 0.5) * cs;
  const art = exitArt(ih);
  const key = `${cs}|${sh}|${DPR}|${themeName}|${flip}|${!!art}`;
  if (!exitSprite || exitSprite.key !== key) {
    // 그림의 왼쪽 52%(문 + 사람)만 씀
    const SPLIT = 0.52, doorAsp = art ? art.aspect * SPLIT : 0.82;
    const dh = ih, dw = dh * doorAsp;
    const sw = sh, r = sh * 0.12, x = -sw / 2, y = -sh / 2;
    const doorX = -dw / 2;
    const icon = (which, color, worn) => {
      if (!art) return;
      const img = exitTint(art, which, color, worn), W0 = img.width, H0 = img.height;
      ctx.save(); if (flip) ctx.scale(-1, 1);
      ctx.imageSmoothingQuality = 'high'; // 크게 만든 그림을 줄일 때 뭉개지지 않게
      ctx.drawImage(img, 0, 0, W0 * SPLIT, H0, doorX, -dh / 2, dw, dh);
      ctx.restore();
    };
    // 정사각형 판에서는 화살표를 그리지 않음 (출구 방향은 문·사람 그림이 뒤집혀서 알려 줌)
    const paint = (lw) => {
      if (C.nature) {
        // 자연: 양피지 판에 초록 잉크 도장 (문은 잉크, 사람은 종이색으로 남김)
        parchment(() => rr(x, y, sw, sh, sh * 0.06), x, y, sw, sh, C.panel, { shadow: 0.4 });
        rr(x + sh * 0.05, y + sh * 0.05, sw - sh * 0.1, sh * 0.9, sh * 0.03); ctx.lineWidth = Math.max(1, sh * 0.025); ctx.strokeStyle = 'rgba(30,107,54,.7)'; ctx.stroke();
        ctx.globalAlpha = 0.92; icon('fill', INK_GREEN, true); ctx.globalAlpha = 1; icon('man', C.panel);
      } else if (C.print) {
        // 크림: 두께 있는 보드게임 판에 초록 인쇄 + 종이색 사람 + 먹 윤곽선
        tile(x, y, sw, sh, sh * 0.06, C.panel, C.ink, Math.max(2, cs * 0.05), lw);
        icon('fill', EXIT_GREEN); icon('outline', C.ink); icon('man', '#FBF7EE'); // 사람이 윤곽선에 묻히지 않게 맨 위에
      } else if (C.neon) {
        // 네온: 어두운 판 + 초록 네온관 테두리, 문은 윤곽선, 사람·화살표는 밝게
        shape(x, y, sw, sh, r); ctx.fillStyle = neonFill(y, sh); ctx.fill();
        shape(x, y, sw, sh, r); neonStroke(x, y, sw, sh, NEON_GREEN, NEON_GREEN, lw);
        // 빛 번짐은 은은하게 한 번, 그 위에 번짐 없는 선명한 그림을 다시 얹어 또렷하게
        ctx.save(); ctx.shadowColor = NEON_GREEN; ctx.shadowBlur = sh * 0.05;
        icon('outline', NEON_GREEN);
        const BRIGHT = '#C8FFDF'; // 사람은 밝게 꽉 채움 (문 안은 어둡게 두어 사람이 또렷하게)
        ctx.shadowBlur = sh * 0.04; icon('man', BRIGHT);
        ctx.shadowBlur = 0; icon('outline', NEON_GREEN); icon('man', BRIGHT);
        ctx.restore();
      } else {
        rr(x, y, sw, sh, r); ctx.fillStyle = EXIT_GREEN; ctx.fill();
        ctx.lineWidth = lw; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
        icon('fill', '#FFFFFF'); icon('man', EXIT_GREEN);
      }
    };
    const size = Math.ceil((sw + cs * 1.2) / 2) * 2; // 빛 번짐까지 넉넉히. 짝수 정수 크기 → 가운데가 픽셀 경계에 맞고, 붙일 때 늘어나지 않음
    const sign = sprite(size, () => paint(Math.max(1.5, cs * 0.04)));
    // 네온만 빛 번짐: 판을 멀리 옆에 그리고 그림자만 제자리로 옮겨 옴 (그림자 거리·번짐은 기기 픽셀 단위)
    const halo = sprite(size, () => {
      const off = size * 2;
      ctx.shadowColor = NEON_GREEN; ctx.shadowBlur = cs * 0.45 * DPR; ctx.shadowOffsetX = off * DPR;
      rr(x - off, y, sw, sh, r); ctx.lineWidth = cs * 0.06; ctx.strokeStyle = NEON_GREEN; ctx.stroke();
    });
    exitSprite = { key, sign, halo, size, paint };
  }
  const { size } = exitSprite;
  if (C.print) {
    // 크림(인쇄): 빛 대신 먹색 테두리가 숨 쉬듯 굵어졌다 얇아짐 → 가벼우니 그때그때 그림
    ctx.save(); ctx.translate(Math.round(cx), Math.round(cy)); exitSprite.paint(Math.max(1.5, cs * (0.04 + glow * 0.03))); ctx.restore();
    return;
  }
  // 그림을 화면 픽셀에 딱 맞춰 원래 크기 그대로 붙임 (반 픽셀 어긋나거나 살짝 줄면 전체가 흐려 보임)
  const px = Math.round((cx - size / 2) * DPR) / DPR, py = Math.round((cy - size / 2) * DPR) / DPR, ds = exitSprite.sign.width / DPR;
  ctx.save();
  if (C.neon) { ctx.globalAlpha = 0.4 + glow * 0.6; ctx.drawImage(exitSprite.halo, px, py, ds, ds); ctx.globalAlpha = 1; }
  ctx.drawImage(exitSprite.sign, px, py, ds, ds);
  ctx.restore();
}

function drawMaze(t) {
  const { cs, ox, oy, mw, mh } = mazeGeom();
  if (C.dark || C.nature) {
    // 바닥·벽·빛나는 테두리(자연: 산울타리)는 미로가 바뀔 때만 다시 그림 (빛 번짐이 무거워서)
    const key = `${themeName}|${maze.grid.join('')}|${cs}|${ox}|${oy}|${W}x${H}|${DPR}`;
    if (!mazeCache || mazeCache.key !== key) mazeCache = { key, cv: offscreen(() => (C.nature ? natureMazeLayer : neonMazeLayer)(cs, ox, oy, mw, mh)) };
    // 화면 전체 크기 그림이지만 미로 둘레(바깥 테두리·그림자 여유 포함)만 잘라 붙임
    if (C.neon) {
      // 칩 다리·배선: 게임 중엔 배경 회로처럼 옅게 (미로를 가리지 않게)
      // 핀 간격·크기는 화면 크기(L.u) 기준 최소값을 둠 → 칸이 작은 3단계에서도 핀이 촘촘해지지 않음
      // 대결: 팀마다 다른 모양(씨앗값) + 간소하게, 다른 팀 미로를 마주 보는 변은 비움 (변 순서: 위·아래·왼쪽·오른쪽)
      const vs = vsOn(), mx = ox + mw / 2, my = oy + mh / 2;
      const chip = chipLayer(ox, oy, mw, mh, vs
        ? { pitch: Math.max(cs * 0.6, L.u * 0.034), pinW: Math.max(cs * 0.16, L.u * 0.0075), pinL: Math.max(cs * 0.24, L.u * 0.012), ring: cs * 0.12, k: cs * 0.6, maxLen: cs * 1.1, margin: cs * 1.0, sparse: true, seed: 977 * (curTeam + 1),
            sides: [my < H * 0.55, my > H * 0.45, mx < W * 0.55, mx > W * 0.45].map(Number).join('') }
        : { pitch: Math.max(cs * 0.55, L.u * 0.034), pinW: Math.max(cs * 0.16, L.u * 0.0075), pinL: Math.max(cs * 0.28, L.u * 0.014), extra: 0.15, voids: true, ring: cs * 0.14, k: cs * 0.6, maxLen: L.u * 0.17, margin: cs * 1.0 });
      ctx.globalAlpha = 1 - CIRCUIT_FADE * bgFade; ctx.drawImage(chip, 0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    const e = cs * 1.6, sx = Math.max(0, ox - e), sy = Math.max(0, oy - e);
    const sw = Math.min(W - sx, mw + e * 2), sh = Math.min(H - sy, mh + e * 2);
    ctx.drawImage(mazeCache.cv, sx * DPR, sy * DPR, sw * DPR, sh * DPR, sx, sy, sw, sh);
    ctx.save();
  } else {
  // 바닥
  const mr = C.print ? cs * 0.06 : cs * 0.3; // 인쇄 테마는 판을 거의 각지게
  if (C.print) {
    // 파랑 판이 살짝 어긋나 찍힌 것처럼 (그림자 아님: 흐림 없이 반투명 잉크)
    const off = Math.max(2, Math.round(cs * 0.09));
    ctx.save(); ctx.globalAlpha = 0.55;
    rr(ox + off, oy + off, mw, mh, mr); ctx.fillStyle = C.wallShade; ctx.fill();
    ctx.restore();
  }
  ctx.save();
  if (!C.print) { ctx.shadowColor = `rgba(${C.shadowRGB},.16)`; ctx.shadowBlur = cs * 0.6; ctx.shadowOffsetY = cs * 0.18; }
  rr(ox, oy, mw, mh, mr); ctx.fillStyle = C.wall; ctx.fill();
  ctx.restore();
  // 미로 바깥 모서리를 둥글게: 이후 바닥·벽은 모두 이 안에만 그림
  ctx.save();
  rr(ox, oy, mw, mh, mr); ctx.clip();
  ctx.fillStyle = C.floor; ctx.fillRect(ox, oy, mw, mh);
  }


  // 출발점
  const sx = ox + maze.start.x * cs, sy = oy + maze.start.y * cs;
  ctx.beginPath(); ctx.arc(sx + cs / 2, sy + cs / 2, cs * 0.32, 0, Math.PI * 2);
  ctx.fillStyle = C.startMark; ctx.fill();

  // 지나온 길
  // 점마다 방향 색으로 은은하게 빛남: 둘레 빛 번짐 + 색 점 + 하얀 심. 최근 점일수록 크고 밝게, 살짝 반짝임
  // 밝은 판(크림)은 빛을 더하면 안 보이므로 보통 칠하기, 나머지(자연·네온)는 빛을 더해 밝게
  ctx.save();
  const add = !C.print;
  trail.forEach((p, i) => {
    const a = (i + 1) / trail.length, px = ox + (p.x + 0.5) * cs, py = oy + (p.y + 0.5) * cs;
    const tw = 0.85 + 0.15 * Math.sin(t / 220 + i * 1.7), rgb = rgbOf(p.color), r = cs * (0.06 + 0.06 * a);
    const hr = r * 3.4, g = ctx.createRadialGradient(px, py, 0, px, py, hr);
    g.addColorStop(0, `rgba(${rgb},${(add ? 0.7 : 0.35) * (0.35 + 0.65 * a) * tw})`); g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.globalCompositeOperation = add ? 'lighter' : 'source-over';
    ctx.fillStyle = g; ctx.fillRect(px - hr, py - hr, hr * 2, hr * 2);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.45 + 0.55 * a;
    ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.fill();
    ctx.globalAlpha = (0.3 + 0.6 * a) * tw;
    ctx.beginPath(); ctx.arc(px, py, r * 0.45, 0, Math.PI * 2); ctx.fillStyle = '#FFFFFF'; ctx.fill();
    ctx.globalAlpha = 1;
  });
  ctx.restore();

  // 벽 (그림자 → 본체)
  if (!C.dark && !C.nature) {
  const sh = Math.max(2, cs * 0.12);
  // 크림(인쇄): 아래 그림자 대신 오른쪽 아래로 어긋난 반투명 파랑 판
  const sdx = C.print ? Math.max(2, Math.round(cs * 0.09)) : 0, sdy = C.print ? sdx : Math.round(sh);
  ctx.fillStyle = C.wallShade;
  if (C.print) ctx.globalAlpha = 0.55;
  for (let y = 0; y < maze.rows; y++) for (let x = 0; x < maze.cols; x++) {
    if (maze.grid[y][x] === '#') ctx.fillRect(ox + x * cs + sdx, oy + y * cs + sdy, cs, cs);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = C.wall;
  for (let y = 0; y < maze.rows; y++) {
    // 가로로 이어진 벽은 한 번에 그려서 이음새 줄이 안 생기게
    let x = 0;
    while (x < maze.cols) {
      if (maze.grid[y][x] !== '#') { x++; continue; }
      let x2 = x;
      while (x2 + 1 < maze.cols && maze.grid[y][x2 + 1] === '#') x2++;
      ctx.fillRect(ox + x * cs, oy + y * cs, (x2 - x + 1) * cs, cs);
      x = x2 + 1;
    }
  }
  }
  ctx.restore();
  drawExitSign(t, cs, ox, oy); // 표지판이 칸보다 커서 벽 위에도 걸치도록 맨 나중에
  return { cs, ox, oy };
}

const EMOJI_FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
function emoji(str, x, y, size) {
  ctx.font = `${size}px ${EMOJI_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000'; ctx.fillText(str, x, y);
}
// '#RRGGBB' → 'r,g,b' (반투명 색을 만들 때)
function rgbOf(hex) { const n = parseInt(hex.slice(1), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; }

// 블랙홀: 비스듬히 누운 강착원반(뒤쪽 절반 → 검은 사건의 지평선 → 앞쪽 절반) + 위로 휘어 보이는 빛 고리
// + 빨려 들어가는 빛 알갱이. 원반은 한쪽이 더 밝게(도는 방향 쪽) 천천히 돌아감
function drawBlackHole(x, y, cs, t, color) {
  const rgb = rgbOf(color), tilt = -0.32, rx = cs * 0.47, ry = cs * 0.15, core = cs * 0.17;
  ctx.save(); ctx.translate(x, y);
  // 주변이 살짝 어두워지며 빨려 드는 느낌
  const halo = ctx.createRadialGradient(0, 0, core, 0, 0, cs * 0.6);
  halo.addColorStop(0, `rgba(${rgb},.35)`); halo.addColorStop(0.55, `rgba(${rgb},.12)`); halo.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, cs * 0.6, 0, Math.PI * 2); ctx.fill();
  // 원반 한 조각씩: 도는 방향 쪽이 밝음
  const spin = t / 420;
  const disk = (from, to) => {
    const N = 28;
    ctx.save(); ctx.rotate(tilt); ctx.lineCap = 'butt'; // 둥근 끝은 조각끼리 겹쳐 얼룩져 보임
    for (let i = 0; i < N; i++) {
      const a0 = from + (to - from) * i / N, a1 = from + (to - from) * (i + 1) / N;
      const bright = 0.5 + 0.5 * Math.cos((a0 + a1) / 2 - spin);
      for (const [k, w, al] of [[1, 0.11, 0.35], [0.82, 0.07, 0.9]]) {
        ctx.strokeStyle = bright > 0.75 ? `rgba(255,244,230,${al * bright})` : `rgba(${rgb},${al * (0.35 + 0.65 * bright)})`;
        ctx.lineWidth = Math.max(1, cs * w);
        ctx.beginPath(); ctx.ellipse(0, 0, rx * k, ry * k, 0, a0, a1); ctx.stroke();
      }
    }
    ctx.restore();
  };
  disk(Math.PI, Math.PI * 2);           // 뒤쪽 절반 (지평선 뒤로 숨는 쪽)
  // 위로 휘어 보이는 빛 고리 (중력 렌즈)
  ctx.save();
  ctx.strokeStyle = `rgba(${rgb},.55)`; ctx.lineWidth = Math.max(1, cs * 0.05);
  ctx.beginPath(); ctx.arc(0, 0, core * 1.45, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,248,236,.85)'; ctx.lineWidth = Math.max(1, cs * 0.022);
  ctx.beginPath(); ctx.arc(0, 0, core * 1.18, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // 사건의 지평선
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(0, 0, core, 0, Math.PI * 2); ctx.fill();
  disk(0, Math.PI);                     // 앞쪽 절반 (지평선 앞을 지나감)
  // 빨려 들어가는 빛 알갱이: 바깥에서 나선을 그리며 안으로
  for (let i = 0; i < 7; i++) {
    const k = ((t / 1400 + i / 7) % 1);
    const rad = cs * 0.55 * (1 - k) + core * k, ang = i * 2.4 - k * 5;
    ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9;
    ctx.fillStyle = i % 2 ? '#FFF4E6' : color;
    ctx.beginPath(); ctx.arc(Math.cos(ang) * rad, Math.sin(ang) * rad * 0.55, Math.max(1, cs * 0.025 * (1 - k * 0.6)), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// 화이트홀: 하얀 핵 + 바깥으로 휘감기며 도는 소용돌이 팔 + 소용돌이를 타고 흘러나가는 빛 알갱이 + 옅게 퍼지는 고리
function drawWhiteHole(x, y, cs, t, color) {
  const rgb = rgbOf(color);
  ctx.save(); ctx.translate(x, y);
  ctx.globalCompositeOperation = C.dark ? 'lighter' : 'source-over';
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, cs * 0.55);
  glow.addColorStop(0, `rgba(${rgb},.45)`); glow.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, cs * 0.55, 0, Math.PI * 2); ctx.fill();
  // 퍼져 나가는 고리 2개 (소용돌이가 주인공이라 옅게)
  for (let i = 0; i < 2; i++) {
    const k = (t / 1600 + i / 2) % 1;
    ctx.globalAlpha = (1 - k) * 0.4;
    ctx.strokeStyle = i % 2 ? '#FFFFFF' : color; ctx.lineWidth = Math.max(1, cs * 0.04 * (1 - k * 0.5));
    ctx.beginPath(); ctx.arc(0, 0, cs * (0.14 + k * 0.38), 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // 소용돌이 팔 4개: 핵에서 나와 바깥으로 휘감기며 돌아감 (안쪽은 하얗고 굵게, 바깥은 색이 옅어지며 가늘게)
  const spinA = t / 520, ARMS = 4, SEG = 18;
  const spiral = (arm, s) => {
    const r = cs * (0.08 + 0.44 * s), a = spinA + arm * Math.PI * 2 / ARMS + s * 3.1;
    return [Math.cos(a) * r, Math.sin(a) * r];
  };
  // 팔마다 끝이 가늘어지는 한 덩어리 도형으로 채움 (조각을 이어 그리면 이음새가 보임)
  const armFill = ctx.createRadialGradient(0, 0, 0, 0, 0, cs * 0.53);
  armFill.addColorStop(0, 'rgba(255,255,255,.95)'); armFill.addColorStop(0.35, `rgba(${rgb},.9)`); armFill.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = armFill;
  for (let arm = 0; arm < ARMS; arm++) {
    const left = [], right = [];
    for (let j = 0; j <= SEG; j++) {
      const s = j / SEG, [px, py] = spiral(arm, s), [qx, qy] = spiral(arm, Math.min(1, s + 0.01));
      const len = Math.hypot(qx - px, qy - py) || 1, nx = -(qy - py) / len, ny = (qx - px) / len;
      const half = cs * (0.045 * (1 - s) + 0.004);
      left.push([px + nx * half, py + ny * half]); right.push([px - nx * half, py - ny * half]);
    }
    ctx.beginPath();
    left.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
    for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath(); ctx.fill();
  }
  // 소용돌이를 따라 바깥으로 흘러나가는 빛 알갱이
  for (let i = 0; i < 10; i++) {
    const s = (t / 1500 + i / 10) % 1, [px, py] = spiral(i % ARMS, s);
    ctx.globalAlpha = Math.sin(s * Math.PI) * 0.95; ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(px, py, Math.max(1, cs * 0.028 * (1 - s * 0.5)), 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 하얀 핵
  const pulse = 1 + 0.08 * Math.sin(t / 220);
  const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, cs * 0.16 * pulse);
  cg.addColorStop(0, '#FFFFFF'); cg.addColorStop(0.6, '#FFFFFF'); cg.addColorStop(1, `rgba(${rgb},.0)`);
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(0, 0, cs * 0.16 * pulse, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  // 밝은 바닥(크림)에서도 보이게 가는 테두리
  if (!C.dark) { ctx.strokeStyle = `rgba(${rgb},.9)`; ctx.lineWidth = Math.max(1, cs * 0.025); ctx.beginPath(); ctx.arc(0, 0, cs * 0.12 * pulse, 0, Math.PI * 2); ctx.stroke(); }
  ctx.restore();
}

// 얼음: 칸마다 일러스트풍 각얼음 하나 (세 칸이면 세 개가 맞닿음) + 그 위로 이어지는 빙판 느낌.
// 각얼음 = 모서리가 둥근 네모(칸마다 아주 살짝 기울어짐), 왼쪽 위 테두리는 짙은 하늘색 · 오른쪽 아래로 갈수록 옅음, 안쪽은 밝은 얼음 면,
//          가장자리를 따라 하얀 가는 결 + 반짝이는 점, 오른쪽 아래로 부드러운 그림자.
// 빙판 = 세 개를 가로지르는 미끄러진 자국(하얀 곡선) + 천천히 지나가는 반사광 → 밟으면 미끄러질 것 같은 느낌
// 안내판용 작은 각얼음 (미로 속 얼음과 같은 색·하얀 테두리·반짝이)
function iceIcon(x, y, s) {
  const px = x - s / 2, py = y - s / 2, r = s * 0.16;
  ctx.save();
  rr(px + s * 0.1, py + s * 0.16, s, s, r); ctx.fillStyle = 'rgba(95,90,70,.3)'; ctx.fill();
  rr(px, py, s, s, r);
  const body = ctx.createLinearGradient(px, py, px + s, py + s);
  body.addColorStop(0, '#6FB2E2'); body.addColorStop(0.45, '#9CCBEA'); body.addColorStop(1, '#C6E4F3');
  ctx.fillStyle = body; ctx.fill();
  ctx.lineWidth = Math.max(1, s * 0.05); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
  rr(px + s * 0.18, py + s * 0.18, s * 0.64, s * 0.62, r * 0.6); ctx.fillStyle = 'rgba(225,242,250,.75)'; ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(px + s * 0.3, py + s * 0.28, s * 0.07, s * 0.04, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(px + s * 0.7, py + s * 0.66, s * 0.035, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawIce(t, cs, ox, oy) {
  const cells = [...maze.ice].map(k => k.split(',').map(Number));
  const m = cs * 0.03, sz = cs - m * 2, r = cs * 0.14;
  // 1) 그림자: 레퍼런스처럼 가장자리가 또렷한 납작한 그림자가 오른쪽 아래로 길게 드리움 (빛은 왼쪽 위)
  //    얼음끼리 겹치는 곳이 두 번 칠해지지 않게 한 경로로 모아 한 번에 칠함
  ctx.save();
  ctx.beginPath();
  for (const [x, y] of cells) ctx.roundRect(ox + x * cs + m + cs * 0.13, oy + y * cs + m + cs * 0.22, sz, sz, r);
  ctx.fillStyle = 'rgba(95,90,70,.38)'; ctx.fill();
  ctx.restore();
  // 2) 각얼음
  for (const [x, y] of cells) {
    const px = ox + x * cs + m, py = oy + y * cs + m;
    let sd = (x + 3) * 7919 + (y + 5) * 104729; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    ctx.save();
    ctx.translate(px + sz / 2, py + sz / 2); ctx.rotate((R() - 0.5) * 0.08); ctx.translate(-px - sz / 2, -py - sz / 2);
    rr(px, py, sz, sz, r);
    const body = ctx.createLinearGradient(px, py, px + sz, py + sz);
    body.addColorStop(0, '#6FB2E2'); body.addColorStop(0.45, '#9CCBEA'); body.addColorStop(1, '#C6E4F3');
    ctx.fillStyle = body; ctx.fill();
    ctx.lineWidth = Math.max(1, cs * 0.018); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.stroke();
    ctx.clip();
    // 안쪽 얼음 면: 밝고 살짝 비침
    const ins = sz * 0.17;
    rr(px + ins, py + ins * 1.05, sz - ins * 1.9, sz - ins * 2, r * 0.6);
    const face = ctx.createLinearGradient(px + ins, py + ins, px + sz - ins, py + sz - ins);
    face.addColorStop(0, '#DDF0F9'); face.addColorStop(0.6, '#C9E6F4'); face.addColorStop(1, '#EAF6FB');
    ctx.save(); if (CANVAS_BLUR) ctx.filter = `blur(${Math.max(1, cs * 0.04)}px)`; ctx.fillStyle = face; ctx.fill(); ctx.restore(); // 가장자리를 흐리게 → 테두리 없이 비치는 면
    // 안쪽 면의 옅은 얼룩 (얼음 속 결)
    for (let i = 0; i < 3; i++) {
      const cx = px + sz * (0.3 + R() * 0.4), cy = py + sz * (0.3 + R() * 0.4), rr2 = sz * (0.12 + R() * 0.12);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr2);
      g.addColorStop(0, R() < 0.5 ? 'rgba(255,255,255,.5)' : 'rgba(140,195,230,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(cx - rr2, cy - rr2, rr2 * 2, rr2 * 2);
    }
    // 테두리 쪽 하얀 결: 짧은 곡선 몇 개 (왼쪽 위 짙은 테두리 위에)
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const along = R(), onTop = R() < 0.55, l = sz * (0.08 + R() * 0.12);
      const sx = onTop ? px + sz * (0.15 + along * 0.6) : px + sz * 0.06 + R() * sz * 0.04;
      const sy = onTop ? py + sz * 0.06 + R() * sz * 0.04 : py + sz * (0.15 + along * 0.6);
      ctx.lineWidth = Math.max(0.7, cs * (0.01 + R() * 0.01));
      ctx.beginPath(); ctx.moveTo(sx, sy);
      if (onTop) ctx.quadraticCurveTo(sx + l / 2, sy - sz * 0.02, sx + l, sy + sz * 0.01); else ctx.quadraticCurveTo(sx - sz * 0.02, sy + l / 2, sx + sz * 0.01, sy + l);
      ctx.stroke();
    }
    // 반짝이는 점
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 6; i++) { const s2 = Math.max(0.8, cs * (0.012 + R() * 0.02)); ctx.beginPath(); ctx.ellipse(px + sz * (0.1 + R() * 0.8), py + sz * (0.1 + R() * 0.8), s2, s2 * 0.6, R() * 3, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  // 3) 빙판: 세 개를 가로지르는 미끄러진 자국 + 천천히 지나가는 반사광 (얼음 칸 안에서만)
  ctx.save();
  ctx.beginPath(); for (const [x, y] of cells) ctx.roundRect(ox + x * cs + m, oy + y * cs + m, sz, sz, r); ctx.clip();
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of cells) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const bx = ox + x0 * cs, by = oy + y0 * cs, bw = (x1 - x0 + 1) * cs, bh = (y1 - y0 + 1) * cs, horiz = bw >= bh;
  ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) { // 미끄러진 자국: 얼음 방향을 따라 옅은 곡선 두 줄
    const k = 0.38 + i * 0.22, wob = cs * (0.06 + i * 0.04);
    ctx.lineWidth = Math.max(0.7, cs * (0.012 - i * 0.002));
    ctx.beginPath();
    const s0 = 0.18 + i * 0.12, s1 = 0.82 - i * 0.08; // 양 끝은 비워 둠
    if (horiz) { const yy = by + bh * k; ctx.moveTo(bx + bw * s0, yy); ctx.bezierCurveTo(bx + bw * 0.4, yy - wob, bx + bw * 0.6, yy + wob, bx + bw * s1, yy - wob * 0.4); }
    else { const xx = bx + bw * k; ctx.moveTo(xx, by + bh * s0); ctx.bezierCurveTo(xx - wob, by + bh * 0.4, xx + wob, by + bh * 0.6, xx - wob * 0.4, by + bh * s1); }
    ctx.stroke();
  }
  ctx.restore();
  // 4) 각얼음이 하나씩 차례로 반짝: 미끄러지는 방향 순서대로 1 → 2 → 3, 잠깐 쉬고 다시
  const order = cells.slice().sort((a, b) => horiz ? a[0] - b[0] : a[1] - b[1]);
  const STEP = 0.2, LIT = 0.42, CYCLE = order.length * STEP + 0.6; // 초 단위. 한 칸이 다 꺼지기 전에 다음 칸이 켜짐
  order.forEach(([x, y], i) => {
    const local = (((t / 1000 - i * STEP) % CYCLE) + CYCLE) % CYCLE;
    if (local >= LIT) return;
    const k = local / LIT, env = Math.sin(Math.PI * k);
    const px = ox + x * cs + m, py = oy + y * cs + m;
    ctx.save();
    // 바깥으로 번지는 차가운 빛
    ctx.shadowColor = `rgba(190,240,255,${env})`; ctx.shadowBlur = cs * 0.6;
    rr(px, py, sz, sz, r); ctx.lineWidth = Math.max(1.5, cs * 0.06); ctx.strokeStyle = `rgba(255,255,255,${0.95 * env})`; ctx.stroke(); ctx.stroke();
    ctx.shadowBlur = 0;
    // 얼음 안: 환해지면서 빛줄기가 왼쪽 위 → 오른쪽 아래로 지나감
    rr(px, py, sz, sz, r); ctx.clip();
    const g = ctx.createRadialGradient(px + sz * 0.4, py + sz * 0.4, 0, px + sz / 2, py + sz / 2, sz * 0.75);
    g.addColorStop(0, `rgba(255,255,255,${0.85 * env})`); g.addColorStop(1, `rgba(215,245,255,${0.35 * env})`);
    ctx.fillStyle = g; ctx.fillRect(px, py, sz, sz);
    const d = -sz * 0.6 + k * sz * 2.2;
    ctx.translate(px + d, py + d * 0.15); ctx.rotate(0.6);
    const sg = ctx.createLinearGradient(-sz * 0.14, 0, sz * 0.14, 0);
    sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, `rgba(255,255,255,${0.85 * env})`); sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg; ctx.fillRect(-sz * 0.14, -sz * 1.5, sz * 0.28, sz * 3);
    ctx.restore();
  });
}
// 블랙홀·화이트홀을 잇는 빛줄기
// - 블랙홀 쪽 빛이 더 굵고 밝게 뻗어 나오고, 화이트홀 쪽 빛은 조금 약하게 마중 나옴. 둘 다 가운데로 갈수록 가늘어짐
// - 가운데 틈이 숨 쉬듯 좁아졌다 넓어짐 (만날 듯 말 듯)
// - 블랙홀에서 화이트홀 쪽으로 빛 알갱이가 흘러감 (틈은 건너뜀)
// - 90ms마다 가끔 조각 몇 개가 옆으로 튀고 빨강·하늘색으로 어긋나는 약한 글리치
function holeBeam(bx, by, mx, my, wx, wy, cs, t, color) {
  const Q = u => [(1 - u) * (1 - u) * bx + 2 * (1 - u) * u * mx + u * u * wx, (1 - u) * (1 - u) * by + 2 * (1 - u) * u * my + u * u * wy];
  const Nm = u => { const dx = 2 * (1 - u) * (mx - bx) + 2 * u * (wx - mx), dy = 2 * (1 - u) * (my - by) + 2 * u * (wy - my), l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
  const add = !C.print, gap = 0.04 + 0.03 * Math.sin(t / 420), rgb = rgbOf(color);
  const R = rand(Math.floor(t / 90) * 131 + 7), glitchOn = R() < 0.5;
  ctx.save();
  if (add) ctx.globalCompositeOperation = 'lighter';
  // 구멍 가장자리 위치(u): 구멍 중심에서 r만큼 떨어진 곳 → 빛이 원반 위를 가로지르지 않고 가장자리에서 새어 나옴
  const edgeU = (end, r) => {
    const [cx0, cy0] = Q(end);
    for (let i = 1; i <= 60; i++) { const u = end ? 1 - i / 120 : i / 120, [px, py] = Q(u); if (Math.hypot(px - cx0, py - cy0) >= r) return u; }
    return end ? 0.5 : 0.5;
  };
  // 빛줄기 한 가닥 (s: 뿌리 0 → 끝 1): 구멍에 붙은 뿌리가 가장 굵고 밝으며, 끝으로 갈수록 가늘고 흐려짐
  // off: 옆으로 밀기(글리치용), from~to: 그릴 구간
  const strand = (u0, u1, wMax, str, from = 0, to = 1, off = 0, col = rgb) => {
    const N = 36, L = [], Rr = [];
    for (let i = 0; i <= N; i++) {
      const s = from + (to - from) * i / N, u = u0 + (u1 - u0) * s;
      const [px, py] = Q(u), [nx, ny] = Nm(u);
      const f = Math.pow(1 - s, 1.4); // 뿌리(구멍)가 가장 굵고 끝으로 갈수록 가늘게
      const w = (wMax * f + cs * 0.008) / 2;
      L.push([px + nx * (w + off), py + ny * (w + off)]); Rr.push([px - nx * (w - off), py - ny * (w - off)]);
    }
    const [ax, ay] = Q(u0), [ex, ey] = Q(u1), gr = ctx.createLinearGradient(ax, ay, ex, ey);
    gr.addColorStop(0, `rgba(${col},${str})`); gr.addColorStop(1, `rgba(${col},${0.1 * str})`);
    ctx.fillStyle = gr; ctx.beginPath();
    L.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    for (let i = Rr.length - 1; i >= 0; i--) ctx.lineTo(Rr[i][0], Rr[i][1]);
    ctx.closePath(); ctx.fill();
  };
  // [구멍 쪽 끝(0 블랙홀, 1 화이트홀), 가운데 쪽 끝, 세기]
  for (const [end, u1, str] of [[0, 0.5 - gap, 1], [1, 0.5 + gap, 0.7]]) {
    // 구멍 그림 밑(중심 가까이)에서 시작 → 위에 구멍을 그리면 빛이 원반 가장자리에 바로 붙어서 뻗어 나옴
    const u0 = edgeU(end, cs * 0.12), wm = cs * 0.13 * (0.7 + 0.3 * str);
    strand(u0, u1, wm * 2.6, 0.15 * str);                           // 바깥 번짐
    strand(u0, u1, wm, 0.8 * str);                                   // 빛줄기
    strand(u0, u1, wm * 0.3, 0.75 * str, 0, 1, 0, '255,255,255');   // 밝은 심
    // 글리치: 가끔 짧은 조각이 옆으로 튀고, 빨강·하늘색으로 어긋남
    if (glitchOn) for (let k = 0, n = 1 + (R() < 0.4 ? 1 : 0); k < n; k++) {
      const a = 0.18 + R() * 0.6, b = a + 0.06 + R() * 0.08, jump = (R() < 0.5 ? -1 : 1) * cs * (0.07 + R() * 0.08);
      strand(u0, u1, wm, 0.9 * str, a, b, jump);
      strand(u0, u1, wm * 0.7, 0.6, a, b, jump + cs * 0.04, '255,59,107');
      strand(u0, u1, wm * 0.7, 0.6, a, b, jump - cs * 0.04, '59,224,255');
    }
  }
  // 흐르는 빛 알갱이: 블랙홀 → 화이트홀. 알갱이마다 빠르기·크기·출발 시점이 다르고,
  // 한 바퀴마다 운에 따라 쉬기도 하며, 블랙홀을 나설 땐 빠르게 튀어 나갔다가 가운데서 느려지고 화이트홀 쪽에서 다시 빨라짐
  const DROPS = [[1500, 1, 0.13], [2300, 0.7, 0.61], [1150, 0.85, 0.37], [2900, 0.6, 0.83], [1800, 0.75, 0.05]];
  DROPS.forEach(([per, sz, ph], j) => {
    const v = t / per + ph, lap = Math.floor(v), f = v - lap;
    if (rand(lap * 977 + j * 131 + 17)() < 0.35) return; // 이번 바퀴는 쉼 → 간격이 들쭉날쭉
    const w = f + 0.12 * Math.sin(f * Math.PI * 2);        // 처음·끝은 빠르게, 가운데는 느리게
    const u = 0.1 + w * 0.8;
    if (Math.abs(u - 0.5) < gap) return;
    const tw = 0.75 + 0.25 * Math.sin(t / 90 + j * 2.3);   // 살짝 반짝임
    const [px, py] = Q(u), r = cs * sz * (u < 0.5 ? 0.13 - (u - 0.1) * 0.12 : 0.08 + (u - 0.5) * 0.1);
    const gr = ctx.createRadialGradient(px, py, 0, px, py, r);
    gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(0.35, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = (add ? 0.8 : 0.55) * tw; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
  // 빛줄기가 구멍에 닿는 자리 (구멍 가장자리): 구멍 그림 위에 따로 빛을 얹음 → holeContactGlow
  return [[0, 1], [1, 0.7]].map(([e, str]) => ({ p: Q(edgeU(e, cs * 0.34)), str }));
}
// 광섬유 끝처럼 빛줄기가 구멍에 닿는 자리가 가장 밝게, 은은하게 숨 쉬듯 빛남
function holeContactGlow(roots, cs, t, color) {
  const rgb = rgbOf(color), breathe = 0.82 + 0.18 * Math.sin(t / 520);
  ctx.save();
  if (!C.print) ctx.globalCompositeOperation = 'lighter';
  for (const { p: [x, y], str } of roots) {
    const r = cs * 0.42, g = ctx.createRadialGradient(x, y, 0, x, y, r), a = str * breathe;
    g.addColorStop(0, `rgba(255,255,255,${0.85 * a})`);
    g.addColorStop(0.18, `rgba(${rgb},${0.55 * a})`);
    g.addColorStop(0.5, `rgba(${rgb},${0.16 * a})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function drawGimmicks(t, g) {
  const { cs, ox, oy } = g;
  // 얼음
  if (maze.ice && maze.ice.size) drawIce(t, cs, ox, oy);
  // 블랙홀 → 화이트홀: 양쪽에서 뻗어 나와 가늘어지는 빛줄기 (가운데서 만날 듯 말 듯)
  for (const h of maze.holes || []) {
    const bx = ox + (h.b.x + 0.5) * cs, by = oy + (h.b.y + 0.5) * cs;
    const wx = ox + (h.w.x + 0.5) * cs, wy = oy + (h.w.y + 0.5) * cs;
    const mx = (bx + wx) / 2 - (wy - by) * 0.18, my = (by + wy) / 2 + (wx - bx) * 0.18;
    const roots = holeBeam(bx, by, mx, my, wx, wy, cs, t, h.color);
    drawWhiteHole(wx, wy, cs, t, h.color);
    drawBlackHole(bx, by, cs, t, h.color);
    holeContactGlow(roots, cs, t, h.color);
  }
  // 화이트홀에서 튀어나올 때 고리
  if (holeFx) {
    const k = (t - holeFx.t0) / 500;
    if (k >= 1) holeFx = null;
    else {
      ctx.beginPath(); ctx.arc(ox + (holeFx.x + 0.5) * cs, oy + (holeFx.y + 0.5) * cs, cs * (0.3 + k * 0.9), 0, Math.PI * 2);
      ctx.strokeStyle = holeFx.color; ctx.globalAlpha = 1 - k; ctx.lineWidth = cs * 0.1; ctx.stroke(); ctx.globalAlpha = 1;
    }
  }
}

// ---------------- 3D 별 아이템 ----------------
// 진짜 3D 렌더링: 각진 별을 거리 함수(SDF)로 정의하고,
// 픽셀마다 광선을 쏘아(레이마칭) 표면을 찾은 뒤 조명(확산광 + 반사광 + 가장자리 그늘)을 계산해 그림.
// 한 바퀴를 STAR_FRAMES 장으로 나눠 처음 한 번만 그려 두고, 게임 중엔 각도에 맞는 장을 꺼내 씀.
const STAR_FRAMES = 64, STAR_PX = 96;
let starSprites;
// 3D 별 모양: 둥근 별(2D) 윤곽을 앞뒤로 부풀린 것. 가운데가 두툼하고 꼭짓점·가장자리로 갈수록 얇아져서
// 다섯 팔마다 가운데 능선이 서는 '보석을 깎은 듯한' 각진 별 (예전 모양)
// 2D 별까지의 거리 (iq의 sdStar5). 위쪽(+y)으로 꼭짓점 하나
function sdStar5(px, py, r, rf) {
  const k1x = 0.809016994375, k1y = -0.587785252292, k2x = -k1x, k2y = k1y;
  px = Math.abs(px);
  let d = Math.max(k1x * px + k1y * py, 0); px -= 2 * d * k1x; py -= 2 * d * k1y;
  d = Math.max(k2x * px + k2y * py, 0); px -= 2 * d * k2x; py -= 2 * d * k2y;
  px = Math.abs(px); py -= r;
  const bax = rf * -k1y - 0, bay = rf * k1x - 1;
  const h = Math.min(Math.max((px * bax + py * bay) / (bax * bax + bay * bay), 0), r);
  const dx = px - bax * h, dy = py - bay * h;
  return Math.hypot(dx, dy) * Math.sign(py * bax - px * bay);
}
// 둥근 별(2D) + 가장자리는 얇고 가운데로 갈수록 두꺼워지는 두께 + 모서리 살짝 둥글림
function sdStar3D(x, y, z) {
  const d2 = sdStar5(x, y, 0.78, 0.5) - 0.09;
  const puff = Math.min(1, Math.max(0, -d2 / 0.42));
  const hz = 0.07 + 0.2 * puff * (2 - puff);
  const wx = d2, wz = Math.abs(z) - hz;
  return Math.min(Math.max(wx, wz), 0) + Math.hypot(Math.max(wx, 0), Math.max(wz, 0)) - 0.05;
}
function renderStarFrame(a) {
  const S = STAR_PX, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d'), img = g.createImageData(S, S), px = img.data;
  const ca = Math.cos(a), sa = Math.sin(a);
  // 빛(화면 기준): 왼쪽 위 앞에서
  let lx = -0.45, ly = 0.6, lz = 0.66; { const l = Math.hypot(lx, ly, lz); lx /= l; ly /= l; lz /= l; }
  const hx0 = lx, hy0 = ly, hz0 = lz + 1, hl = Math.hypot(hx0, hy0, hz0), hx = hx0 / hl, hy = hy0 / hl, hz = hz0 / hl;
  const e = 0.002;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    // 화면 좌표 → [-1, 1] (y는 위가 +)
    const vx = (i + 0.5) / S * 2 - 1, vy = 1 - (j + 0.5) / S * 2;
    if (vx * vx + vy * vy > 1) continue;
    // 광선: 화면 앞(+z)에서 뒤로. 물체를 a만큼 돌린 것 = 광선을 -a만큼 돌림
    let t = 0, hit = false, ox = 0, oy = vy, oz = 0;
    for (let s = 0; s < 96; s++) {
      const zv = 1.2 - t;
      ox = ca * vx - sa * zv; oz = sa * vx + ca * zv; // y축 회전 (-a)
      const d = sdStar3D(ox, oy, oz);
      if (d < 0.0015) { hit = true; break; }
      t += d * 0.8;
      if (t > 2.4) break;
    }
    if (!hit) continue;
    // 법선 (물체 좌표) → 화면 좌표로 되돌림
    let nx = sdStar3D(ox + e, oy, oz) - sdStar3D(ox - e, oy, oz);
    let ny = sdStar3D(ox, oy + e, oz) - sdStar3D(ox, oy - e, oz);
    let nz = sdStar3D(ox, oy, oz + e) - sdStar3D(ox, oy, oz - e);
    { const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; }
    const wnx = ca * nx + sa * nz, wnz = -sa * nx + ca * nz, wny = ny;
    const diff = Math.max(0, wnx * lx + wny * ly + wnz * lz);
    const spec = Math.pow(Math.max(0, wnx * hx + wny * hy + wnz * hz), 40);
    const facing = Math.max(0, wnz);                       // 화면을 향하는 정도
    const rim = Math.pow(1 - facing, 2.2);                 // 가장자리일수록 진하게 (테두리처럼)
    // 색: 그늘 주황 → 밝은 금색, 가장자리는 진한 갈색 테두리
    let r = 0.88 + 0.12 * diff, gg = 0.42 + 0.48 * diff, b = 0.02 + 0.2 * diff;
    // 눈: 앞면(+z)에 세로로 긴 타원 두 개
    if (oz > 0.05) {
      for (const ex of [-0.15, 0.15]) {
        const u = (ox - ex) / 0.065, v = (oy - 0.02) / 0.15;
        if (u * u + v * v < 1) { r = 0.16; gg = 0.09; b = 0.02; }
      }
    }
    r = r * (1 - rim * 0.75) + 0.45 * rim * 0.75; gg = gg * (1 - rim * 0.75) + 0.2 * rim * 0.75; b = b * (1 - rim * 0.75);
    r += spec * 0.9; gg += spec * 0.9; b += spec * 0.8;
    const k = (j * S + i) * 4;
    px[k] = Math.min(255, r * 255); px[k + 1] = Math.min(255, gg * 255); px[k + 2] = Math.min(255, b * 255); px[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return cv;
}
// 전부 한 번에 만들면 0.5초쯤 화면이 멈추므로, 게임이 뜬 뒤 한 장씩 나눠 미리 만들어 둠
starSprites = [];
function buildStarSprites() {
  while (starSprites.length < STAR_FRAMES) starSprites.push(renderStarFrame(starSprites.length / STAR_FRAMES * Math.PI * 2));
  return starSprites;
}
(function warmStars() {
  if (starSprites.length >= STAR_FRAMES) return;
  starSprites.push(renderStarFrame(starSprites.length / STAR_FRAMES * Math.PI * 2));
  setTimeout(warmStars, 16);
})();
function star3D(cx, cy, cs, a, bob = 0) {
  const fr = buildStarSprites(); // 아직 덜 만들어졌으면 남은 장을 마저 만듦 (보통은 이미 다 만들어져 있음)
  const turn = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const idx = Math.round(turn / (Math.PI * 2) * STAR_FRAMES) % STAR_FRAMES;
  const size = cs * 0.92;
  // 바닥 그림자: 떠오를수록 작고 옅게
  ctx.save();
  ctx.globalAlpha = Math.max(0.06, 0.2 - bob / cs); ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(cx, cy + cs * 0.4 - bob, cs * (0.2 + 0.1 * Math.abs(Math.cos(a))), cs * 0.05, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.drawImage(fr[idx], cx - size / 2, cy - size / 2, size, size);
}

// 아이템 테두리 빛: 아이콘 모양을 따라 아이템 색 빛이 숨 쉬듯 은은하게 번짐 + 얇은 테두리
// (받침·바닥 효과 없이 아이템 자체만 → 흔들려도 같이 움직임, 밝은 판에서도 또렷)
// 빛 번짐은 매 프레임 계산하면 무거워서, 종류·칸 크기마다 한 번만 그려 두고 투명도·크기만 바꿈
const itemGlowCache = {};
function itemGlowSprites(type, cs) {
  const key = `${type}|${cs}|${DPR}|${themeName}`;
  if (itemGlowCache[key]) return itemGlowCache[key];
  const I = ITEM[type], rgb = rgbOf(I.color), fs = cs * 0.62, size = cs * 2;
  const off = size * 2;
  const glow = sprite(size, () => {
    // 아이콘은 멀리 옆에 그리고 빛(그림자)만 제자리로 → 빛만 남음. 두 번 겹쳐 진하게
    ctx.shadowColor = `rgb(${rgb})`; ctx.shadowBlur = cs * 0.3 * DPR; ctx.shadowOffsetX = off * DPR;
    emoji(I.icon, -off, cs * 0.02, fs); emoji(I.icon, -off, cs * 0.02, fs);
  });
  const icon = sprite(size, () => {
    // 바짝 붙은 테두리: 자연(풀밭)은 흰색, 크림·네온은 아이템 색
    ctx.shadowColor = C.nature ? 'rgba(255,255,255,.95)' : `rgb(${rgb})`; ctx.shadowBlur = Math.max(2, cs * 0.05) * DPR;
    emoji(I.icon, 0, cs * 0.02, fs);
  });
  return (itemGlowCache[key] = { glow, icon, size });
}
// (x, y) 아이템 가운데. sx = 빛 가로 비율(빙글 도는 별은 옆모습일 때 좁게). noIcon = 빛만 (별은 따로 그림)
function drawItemGlow(t, type, cs, ph, x, y, sx = 1, noIcon = false) {
  const sp = itemGlowSprites(type, cs), p = 0.5 + 0.5 * Math.sin(t / 420 + ph), h = sp.size / 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.save();
  ctx.globalAlpha = 0.65 + 0.35 * p;
  const k = 0.92 + 0.16 * p; ctx.scale(k * sx, k);
  ctx.drawImage(sp.glow, -h, -h, sp.size, sp.size);
  ctx.restore();
  if (!noIcon) ctx.drawImage(sp.icon, -h, -h, sp.size, sp.size);
  ctx.restore();
}
function drawItems(t, g) {
  const { cs, ox, oy } = g;
  for (const it of items) {
    if (it.taken) continue;
    const I = ITEM[it.type];
    // 원 배지 없이 아이콘만. 별은 세로축으로 빙글빙글, 로켓은 좌우로 살짝살짝, 모래시계는 위아래로 둥실 (예전 그대로)
    const ph = it.x * 1.7 + it.y;
    const bob = it.type === 'boost' ? 0 : Math.sin(t / 260 + ph) * cs * 0.06;
    const sway = it.type === 'boost' ? Math.sin(t / 170 + ph) * cs * 0.07 : 0;
    const cx = ox + (it.x + 0.5) * cs + sway, cy = oy + (it.y + 0.5) * cs + bob;
    if (it.type === 'star') {
      const a = t / 380 + ph;
      drawItemGlow(t, 'star', cs, ph, cx, cy, 0.35 + 0.65 * Math.abs(Math.cos(a)), true);
      star3D(cx, cy, cs, a, bob);
      continue;
    }
    drawItemGlow(t, it.type, cs, ph, cx, cy);
  }
  // 먹은 자리에서 퍼지는 고리
  for (const r of itemRings) {
    const k = (t - r.t0) / 600;
    if (k >= 1) continue;
    ctx.beginPath(); ctx.arc(ox + (r.x + 0.5) * cs, oy + (r.y + 0.5) * cs, cs * (0.35 + easeOut(k) * 0.9), 0, Math.PI * 2);
    ctx.strokeStyle = r.color; ctx.globalAlpha = 1 - k; ctx.lineWidth = cs * 0.1; ctx.stroke(); ctx.globalAlpha = 1;
  }
  itemRings = itemRings.filter(r => t - r.t0 < 600);
  // 부스트 중: 캐릭터 주위 주황 불꽃 고리
  if (char.boost) {
    const k = char.t0 ? clamp((t - char.t0) / (char.dur || MOVE_MS), 0, 1) : 1;
    const e = easeOut(k);
    const cx = ox + (char.fx + (char.x - char.fx) * e + 0.5) * cs, cy = oy + (char.fy + (char.y - char.fy) * e + 0.5) * cs;
    ctx.save();
    ctx.shadowColor = ITEM.boost.color; ctx.shadowBlur = cs * 0.8;
    ctx.beginPath(); ctx.arc(cx, cy, cs * (0.48 + 0.05 * Math.sin(t / 40)), 0, Math.PI * 2);
    ctx.strokeStyle = ITEM.boost.color; ctx.lineWidth = cs * 0.1; ctx.stroke();
    ctx.restore();
  }
}
// 그물 무늬 (한 변 s, 가운데 기준 대각선 격자). cut: 0~1 끊어진 비율
function netMesh(s, color, cut = 0, seed = 1) {
  const n = 4, step = s / n;
  ctx.strokeStyle = color; ctx.lineWidth = Math.max(1.5, s * 0.045); ctx.lineCap = 'round';
  let k = seed;
  const keep = () => { k = (k * 9301 + 49297) % 233280; return k / 233280 >= cut; };
  for (let i = -n; i <= n; i++) {
    const o = i * step;
    if (keep()) { ctx.beginPath(); ctx.moveTo(o - s / 2, -s / 2); ctx.lineTo(o + s / 2, s / 2); ctx.stroke(); }
    if (keep()) { ctx.beginPath(); ctx.moveTo(o + s / 2, -s / 2); ctx.lineTo(o - s / 2, s / 2); ctx.stroke(); }
  }
}
function easeOutBack(k) { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); }
// 둥근 거미줄: 바큇살 9개(조금씩 불규칙) + 가운데로 처지는 나선 3바퀴. cut: 0~1 끊어진 비율(흔들수록 커짐)
function spiderWeb(R, color, cut = 0, seed = 1) {
  let k = seed;
  const rnd = () => { k = (k * 9301 + 49297) % 233280; return k / 233280; };
  const N = 9, spokes = [];
  for (let i = 0; i < N; i++) spokes.push({ a: i / N * Math.PI * 2 + (rnd() - 0.5) * 0.35, r: R * (0.88 + rnd() * 0.18) });
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // 바닥의 그물 칸(netMesh: 한 변 cs*1.4 × 0.045 ≈ cs*0.063)과 같은 굵기. R = cs*0.62 이므로 R*0.1
  const lw = C.neon ? Math.max(1.2, R * 0.05) : Math.max(1.5, R * 0.1); // 네온: 가는 레이저 선
  if (C.neon) { ctx.shadowColor = color; ctx.shadowBlur = R * 0.25; }
  ctx.lineWidth = lw;
  // 자연 테마: 바닥의 밧줄 그물 칸과 같은 밧줄로 엮은 거미줄 (끊기는 순서·모양은 그대로)
  const rope = color === NET_COLOR, knots = []; // 모든 테마에서 밧줄로
  const rw = Math.max(1.6, R * 0.085);
  for (const s of spokes) {
    if (rnd() < cut * 0.6) continue;
    if (rope) { ropeLine(0, 0, Math.cos(s.a) * s.r, Math.sin(s.a) * s.r, rw); continue; }
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(s.a) * s.r, Math.sin(s.a) * s.r); ctx.stroke();
  }
  ctx.lineWidth = lw;
  for (let ring = 1; ring <= 3; ring++) { // 굵은 선이라 3바퀴만 (5바퀴면 가운데가 뭉쳐 보임)
    const f = ring / 3.3;
    for (let i = 0; i < N; i++) {
      if (rnd() < cut) continue;
      const s0 = spokes[i], s1 = spokes[(i + 1) % N];
      const a1 = s1.a < s0.a ? s1.a + Math.PI * 2 : s1.a;
      const p0 = [Math.cos(s0.a) * s0.r * f, Math.sin(s0.a) * s0.r * f], p1 = [Math.cos(a1) * s1.r * f, Math.sin(a1) * s1.r * f];
      const mid = (s0.a + a1) / 2, sag = (s0.r + s1.r) / 2 * f * 0.82; // 가운데 쪽으로 살짝 처짐
      if (rope) { // 처진 곡선을 두 토막 밧줄로 + 바큇살과 만나는 곳에 매듭
        const mx = Math.cos(mid) * (sag + (s0.r + s1.r) / 2 * f) / 2, my = Math.sin(mid) * (sag + (s0.r + s1.r) / 2 * f) / 2;
        ropeLine(p0[0], p0[1], mx, my, rw * 0.85); ropeLine(mx, my, p1[0], p1[1], rw * 0.85);
        knots.push(p0, p1); continue;
      }
      ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(Math.cos(mid) * sag, Math.sin(mid) * sag, p1[0], p1[1]); ctx.stroke();
    }
  }
  if (rope) { for (const [kx, ky] of knots) ropeKnot(kx, ky, rw * 0.9); ropeKnot(0, 0, rw * 1.3); }
}
// 자연 테마의 그물 칸: 원래 그물 칸 배치(칸을 꽉 채운 네모 + 비스듬한 격자 + 주황) 그대로, 선을 꼬인 밧줄로 그림.
// 밧줄 = 어두운 테두리 + 주황 몸통 + 윗면 빛 + 비스듬한 꼬임 무늬, 줄이 만나는 곳엔 둥근 매듭, 테두리도 한 가닥 밧줄
function ropeLine(x1, y1, x2, y2, w) {
  const len = Math.hypot(x2 - x1, y2 - y1); if (len < 1) return;
  const dx = (x2 - x1) / len, dy = (y2 - y1) / len, nx = -dy, ny = dx;
  ctx.lineCap = 'round';
  const line = (ox, oy, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1 + ox, y1 + oy); ctx.lineTo(x2 + ox, y2 + oy); ctx.stroke(); };
  line(w * 0.12, w * 0.16, 'rgba(40,18,4,.55)', w * 1.35); // 바닥에 지는 그림자
  line(0, 0, '#7A3E14', w * 1.18);                         // 밧줄 테두리
  line(0, 0, NET_COLOR, w * 0.9);                          // 몸통
  line(-nx * w * 0.18, -ny * w * 0.18, 'rgba(255,205,150,.7)', w * 0.28); // 윗면 빛
  // 꼬임: 밧줄을 따라 비스듬한 가닥 무늬
  ctx.strokeStyle = 'rgba(110,52,14,.7)'; ctx.lineWidth = Math.max(0.6, w * 0.16); ctx.lineCap = 'butt';
  ctx.beginPath();
  for (let d = w * 0.5; d < len - w * 0.3; d += w * 0.85) {
    const px = x1 + dx * d, py = y1 + dy * d;
    ctx.moveTo(px - nx * w * 0.42 - dx * w * 0.28, py - ny * w * 0.42 - dy * w * 0.28);
    ctx.lineTo(px + nx * w * 0.42 + dx * w * 0.28, py + ny * w * 0.42 + dy * w * 0.28);
  }
  ctx.stroke();
}
function ropeKnot(x, y, w) {
  ctx.fillStyle = 'rgba(40,18,4,.5)'; ctx.beginPath(); ctx.arc(x + w * 0.15, y + w * 0.2, w * 0.85, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7A3E14'; ctx.beginPath(); ctx.arc(x, y, w * 0.8, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(x - w * 0.25, y - w * 0.25, 0, x, y, w * 0.68);
  g.addColorStop(0, '#FFC98F'); g.addColorStop(0.55, NET_COLOR); g.addColorStop(1, '#A9541C');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, w * 0.66, 0, Math.PI * 2); ctx.fill();
}
// 작은 그림을 한 번만 그려 두는 캔버스 (size×size, 가운데가 원점). 그리는 동안만 ctx를 바꿔 씀
function sprite(size, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = Math.max(1, Math.ceil(size * DPR));
  const main = ctx;
  ctx = c.getContext('2d'); ctx.setTransform(DPR, 0, 0, DPR, size * DPR / 2, size * DPR / 2);
  try { draw(); } finally { ctx = main; }
  return c;
}
// 밧줄 그물 칸: 격자(밧줄·매듭 수백 번 그리기)와 테두리는 칸 크기마다 한 번만 그려 두고, 매 프레임엔 그림만 붙임
let netSprite = null;
function netSprites(cs) {
  const key = `${cs}|${DPR}`;
  if (netSprite && netSprite.key === key) return netSprite;
  const S = cs * 1.4, n = 4, step = S / n, w = Math.max(1.6, S * 0.045);
  const meshSize = S + w * 4;
  const mesh = sprite(meshSize, () => {
    for (let i = -n; i <= n; i++) ropeLine(i * step - S / 2, -S / 2, i * step + S / 2, S / 2, w);
    for (let i = -n; i <= n; i++) ropeLine(i * step + S / 2, -S / 2, i * step - S / 2, S / 2, w);
    // 매듭: 두 방향 줄이 만나는 곳 (x - y = a, x + y = b 의 교점)
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const kx = (i + j) * step / 2, ky = (j - i) * step / 2;
      if (Math.abs(kx) > cs * 0.75 || Math.abs(ky) > cs * 0.75) continue;
      ropeKnot(kx, ky, w);
    }
  });
  const e = cs / 2 - Math.max(2, cs * 0.04), bw = Math.max(1.8, cs * 0.06), frameSize = cs * 1.3;
  const frame = sprite(frameSize, () => {
    ropeLine(-e, -e, e, -e, bw); ropeLine(e, -e, e, e, bw); ropeLine(e, e, -e, e, bw); ropeLine(-e, e, -e, -e, bw);
    for (const [kx, ky] of [[-e, -e], [e, -e], [e, e], [-e, e]]) ropeKnot(kx, ky, bw * 1.1);
  });
  return (netSprite = { key, mesh, meshSize, frame, frameSize });
}
function natureNetCell(t, x, y, cs) {
  const sp = netSprites(cs);
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = NET_COLOR + '33'; ctx.fillRect(-cs / 2, -cs / 2, cs, cs);
  // 격자: 칸 안에서만 보이게 자르고 살짝 출렁임
  ctx.save(); ctx.beginPath(); ctx.rect(-cs / 2, -cs / 2, cs, cs); ctx.clip();
  ctx.rotate(Math.sin(t / 500) * 0.04);
  ctx.drawImage(sp.mesh, -sp.meshSize / 2, -sp.meshSize / 2, sp.meshSize, sp.meshSize);
  ctx.restore();
  // 테두리: 한 가닥 밧줄로 둘러 묶음 (네 모서리에 매듭)
  ctx.drawImage(sp.frame, -sp.frameSize / 2, -sp.frameSize / 2, sp.frameSize, sp.frameSize);
  ctx.restore();
}
// 번개 줄기 한 가닥: 두 점 사이를 지그재그로 (중간점을 옆으로 흔드는 방식). R: 매번 다른 모양을 주는 난수
function boltPath(x1, y1, x2, y2, amp, R, depth = 4) {
  let pts = [[x1, y1], [x2, y2]];
  for (let d = 0; d < depth; d++) {
    const next = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], [bx, by] = pts[i], len = Math.hypot(bx - ax, by - ay) || 1;
      const o = (R() - 0.5) * amp * Math.pow(0.55, d);
      next.push([(ax + bx) / 2 - (by - ay) / len * o, (ay + by) / 2 + (bx - ax) / len * o], pts[i]);
    }
    pts = next;
  }
  return pts;
}
// 번개 그리기: 넓은 번짐 + 색 선 + 하얀 심
function strokeBolt(pts, w, color, a) {
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color; ctx.lineWidth = w * 3; ctx.globalAlpha = a * 0.25; ctx.stroke();
  ctx.globalAlpha = a; ctx.lineWidth = w; ctx.stroke();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = w * 0.4; ctx.stroke();
  ctx.globalAlpha = 1;
}
// 번개 마크(⚡) 모양 경로 (s = 높이의 절반)
function boltIconPath(s) {
  ctx.beginPath();
  for (const [px, py] of [[0.18, -1], [-0.5, 0.12], [-0.04, 0.12], [-0.22, 1], [0.52, -0.16], [0.06, -0.16]]) ctx.lineTo(px * s, py * s);
  ctx.closePath();
}
// 감전 (네온): 캐릭터 둘레로 핑크 전기가 지지직 감김 (70ms마다 새 모양). fade: 1 → 0 이면 가닥이 줄고 옅어짐
function netShockArcs(t, cs, fade) {
  const R = rand(Math.floor(t / 70) * 101 + 3), r = cs * 0.42, n = Math.ceil(4 * fade);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.7);
  g.addColorStop(0, `rgba(255,190,240,${0.3 * fade})`); g.addColorStop(1, 'rgba(255,79,216,0)');
  ctx.globalAlpha = R() < 0.25 ? 1 : 0.65; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 1.7, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < n; i++) {
    const a0 = R() * Math.PI * 2, a1 = a0 + 0.9 + R() * 1.6, r0 = r * (0.9 + R() * 0.35), r1 = r * (0.9 + R() * 0.35);
    strokeBolt(boltPath(Math.cos(a0) * r0, Math.sin(a0) * r0, Math.cos(a1) * r1, Math.sin(a1) * r1, r * 0.8, R, 4), Math.max(1, cs * 0.03), i % 2 ? '#FFB8F0' : NEON_NET, 0.95 * fade);
  }
  ctx.restore();
}
// 네온 그물 칸: 칸을 채운 비스듬한 레이저 격자(가는 빛 선 + 교차점 빛) + 네온 테두리. 살짝 깜빡이고, 빛 한 줄이 대각선으로 훑고 지나감
let neonNetSprite = null;
function neonNetCell(t, x, y, cs) {
  const key = `${cs}|${DPR}`;
  if (!neonNetSprite || neonNetSprite.key !== key) {
    const S = cs * 1.4, n = 4, step = S / n, lw = Math.max(1, cs * 0.035);
    const mesh = sprite(S, () => {
      ctx.lineCap = 'round'; ctx.shadowColor = NEON_NET; ctx.shadowBlur = cs * 0.18;
      ctx.strokeStyle = NEON_NET; ctx.lineWidth = lw;
      ctx.beginPath();
      for (let i = -n; i <= n; i++) { ctx.moveTo(i * step - S / 2, -S / 2); ctx.lineTo(i * step + S / 2, S / 2); ctx.moveTo(i * step + S / 2, -S / 2); ctx.lineTo(i * step - S / 2, S / 2); }
      ctx.stroke();
      ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,220,250,.85)'; ctx.lineWidth = lw * 0.4; ctx.stroke(); // 밝은 심
      ctx.fillStyle = '#FFE6FA'; ctx.shadowColor = NEON_NET; ctx.shadowBlur = cs * 0.15;
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
        const kx = (i + j) * step / 2, ky = (j - i) * step / 2;
        if (Math.abs(kx) > cs * 0.6 || Math.abs(ky) > cs * 0.6) continue;
        ctx.beginPath(); ctx.arc(kx, ky, lw * 0.9, 0, Math.PI * 2); ctx.fill();
      }
    });
    neonNetSprite = { key, mesh, S };
  }
  const sp = neonNetSprite, flick = 0.82 + 0.18 * Math.sin(t / 90) * Math.sin(t / 37);
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(255,79,216,.12)'; ctx.fillRect(-cs / 2, -cs / 2, cs, cs);
  ctx.save(); ctx.beginPath(); ctx.rect(-cs / 2, -cs / 2, cs, cs); ctx.clip();
  ctx.globalAlpha = flick; ctx.drawImage(sp.mesh, -sp.S / 2, -sp.S / 2, sp.S, sp.S);
  // 훑고 지나가는 빛: 왼쪽 위 → 오른쪽 아래 대각선
  const p = ((t / 1400) % 1) * 2.4 - 1.2, g = ctx.createLinearGradient((p - 0.25) * cs, (p - 0.25) * cs, (p + 0.25) * cs, (p + 0.25) * cs);
  g.addColorStop(0, 'rgba(255,79,216,0)'); g.addColorStop(0.5, 'rgba(255,200,245,.35)'); g.addColorStop(1, 'rgba(255,79,216,0)');
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(-cs / 2, -cs / 2, cs, cs);
  ctx.restore();
  // 테두리: 다른 네온 판과 같은 깎은 모서리 + 빛 번짐
  const e = cs / 2 - Math.max(1.5, cs * 0.05);
  shape(-e, -e, e * 2, e * 2, cs * 0.18); neonStroke(-e, -e, e * 2, e * 2, NEON_NET, NEON_NET, Math.max(1.5, cs * 0.05));
  // 가운데 번개 마크: 칸 높이 거의 가득 핑크로 빛나는 큰 번개. 꼭짓점은 뾰족하게(각지게),
  // 흰 테두리 없이 은은한 번짐만. 숨 쉬듯 천천히 밝아졌다 어두워짐
  const pulse = 0.85 + 0.15 * Math.sin(t / 420), bh = cs * 0.37;
  ctx.save(); ctx.shadowColor = NEON_NET; ctx.shadowBlur = cs * 0.38 * pulse;
  boltIconPath(bh); ctx.fillStyle = NEON_NET;
  ctx.globalAlpha = 0.82 + 0.18 * pulse; ctx.fill();
  ctx.restore();
  ctx.restore();
}
function drawNetCell(t, g) {
  if (!maze.net || char.net) return;
  const { cs, ox, oy } = g, x = ox + (maze.net.x + 0.5) * cs, y = oy + (maze.net.y + 0.5) * cs;
  if (C.neon) return neonNetCell(t, x, y, cs);
  return natureNetCell(t, x, y, cs); // 크림·자연은 밧줄 그물
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = NET_COLOR + '33'; ctx.fillRect(-cs / 2, -cs / 2, cs, cs);
  ctx.save(); ctx.beginPath(); ctx.rect(-cs / 2, -cs / 2, cs, cs); ctx.clip();
  ctx.rotate(Math.sin(t / 500) * 0.04);
  netMesh(cs * 1.4, NET_COLOR);
  ctx.restore();
  ctx.lineWidth = Math.max(2, cs * 0.06); ctx.strokeStyle = NET_COLOR;
  ctx.setLineDash([cs * 0.12, cs * 0.08]); ctx.strokeRect(-cs / 2 + 2, -cs / 2 + 2, cs - 4, cs - 4); ctx.setLineDash([]);
  ctx.restore();
}
// 걸렸을 때: 캐릭터를 덮은 그물(흔들수록 출렁이고 끊어짐) + 머리 위 게이지. 풀리면 조각이 흩어짐
function drawNetTrap(t, g) {
  const { cs, ox, oy } = g;
  if (char.net) {
    // 주황 거미줄이 머리 위에서 툭 떨어져 캐릭터를 덮음 (위로 이어지는 실 없음) → 흔들수록 출렁이고 끊어짐
    const n = char.net, x = ox + (char.x + 0.5) * cs, y = oy + (char.y + 0.5) * cs;
    const wob = n.shakeT ? Math.max(0, 1 - (t - n.shakeT) / 300) : 0;
    const k = clamp((t - n.t0) / 520, 0, 1);
    const fall = easeOutBack(k);                       // 살짝 지나쳤다가 튕겨 올라오며 멈춤
    const startY = y - cs * 2.2;                       // 두 칸쯤 위에서 떨어지기 시작
    const wy = startY + (y - startY) * fall;
    const swing = Math.sin(t / 30) * wob * cs * 0.06;
    const ratio = n.fill / NET_NEED;
    // 네온: 그물 없이 감전만 (얼굴 표정이 보이게)
    if (C.neon) { ctx.save(); ctx.translate(x + swing, y); netShockArcs(t, cs, 1 - ratio * 0.5); ctx.restore(); return; }
    // 거미줄 본체 (떨어지는 동안 세로로 살짝 늘어났다가 자리 잡음)
    ctx.save(); ctx.translate(x + swing, wy);
    ctx.rotate(Math.sin(t / 45) * wob * 0.12);
    ctx.scale(1, 1 + (1 - k) * 0.25);
    ctx.globalAlpha = Math.min(1, k * 3);
    spiderWeb(cs * 0.62, netColor(), ratio * 0.7, 7);
    ctx.restore();
  }
  if (netFx) {
    // 풀릴 때: 거미줄이 살짝 부풀며 가닥가닥 끊어져 사라지고, 끊어진 실 조각 몇 개가 휘며 날아가다 아래로 떨어짐
    const D = 800, k = (t - netFx.t0) / D;
    if (k >= 1) { netFx = null; return; }
    const x = ox + (netFx.x + 0.5) * cs, y = oy + (netFx.y + 0.5) * cs;
    if (C.neon) {
      const fade = Math.pow(1 - k, 1.6);
      ctx.save(); ctx.translate(x, y);
      netShockArcs(t, cs, fade);
      ctx.restore();
      return;
    }
    const e = easeOut(k);
    ctx.save(); ctx.translate(x, y);
    // 1) 거미줄 본체: 끊어지는 비율이 0.7 → 1로 늘며 부풀고 옅어짐
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - k * 1.6);
    ctx.scale(1 + e * 0.35, 1 + e * 0.35);
    spiderWeb(cs * 0.62, netColor(), 0.7 + k * 0.3, 7);
    ctx.restore();
    // 2) 끊어진 실 조각: 바깥으로 튕겨 나가며 돌고, 중력으로 아래로 떨어짐. 끝으로 갈수록 가늘고 옅게
    ctx.lineCap = 'round'; ctx.strokeStyle = netColor();
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + 0.5 + (i % 2) * 0.3;
      const v = cs * (0.55 + (i % 3) * 0.18);
      const px = Math.cos(a) * (cs * 0.25 + v * e), py = Math.sin(a) * (cs * 0.25 + v * e) + cs * 0.9 * k * k;
      const rot = a + (i % 2 ? 1 : -1) * k * 2.2, len = cs * (0.22 + (i % 3) * 0.05) * (1 - k * 0.4);
      ctx.globalAlpha = Math.max(0, 1 - k) * 0.95;
      ctx.lineWidth = Math.max(1.2, cs * 0.05 * (1 - k * 0.6));
      ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
      ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(0, len * 0.35 * (i % 2 ? 1 : -1), len / 2, 0); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
}
// 걸려 있는 동안 안내 패널: "다같이 흔드세요!" + 진행 막대(합계) + 방향별 흔든 횟수
// 캐릭터를 가리지 않게, 캐릭터가 미로 위쪽에 있으면 아래쪽에, 아래쪽에 있으면 위쪽에 띄움
function drawNetBanner(t) {
  if (!char.net) return;
  const n = char.net, u = L.u, g = mazeGeom(), mh = maze.rows * g.cs;
  const size = Math.max(u * 0.028, Math.min(u * 0.04, g.cs * 0.7));
  const w = Math.min(W * 0.9, size * 14, vsOn() ? g.mw : Infinity), h = size * 3.7;
  const top = char.y >= maze.rows / 2;
  // 바깥 벽 줄(아이템 범례가 적히는 줄)은 비워 두고 그 안쪽에 띄움 → 범례 글자가 안내판 위로 겹쳐 보이지 않게
  const cy = top ? g.oy + g.cs + h / 2 + g.cs * 0.15 : g.oy + mh - g.cs - h / 2 - g.cs * 0.15;
  const drop = easeOut(clamp((t - n.t0) / 260, 0, 1));
  const hit = n.shakeT ? Math.max(0, 1 - (t - n.shakeT) / 200) : 0;
  ctx.save();
  ctx.translate(vsOn() ? g.ox + g.mw / 2 : W / 2, cy); ctx.scale(0.7 + 0.3 * drop + hit * 0.03, 0.7 + 0.3 * drop + hit * 0.03);
  ctx.globalAlpha = drop;
  const NC = netColor();
  card(-w / 2, -h / 2, w, h, size * 0.8, C.panel, NC);
  // 제목
  if (C.neon) {
    // 감전: 이모지 대신 분홍으로 빛나는 번개 마크 + 글자
    const title = '감전! 모두 함께 흔들어요!', ty = -h / 2 + size * 1.0, bh = size * 0.72, bw = size * 1.15;
    ctx.font = '900 ' + size + 'px ' + FONT; const tw = ctx.measureText(title).width, x0 = -(bw + tw) / 2;
    ctx.save(); ctx.translate(x0 + bw * 0.38, ty); ctx.shadowColor = NEON_NET; ctx.shadowBlur = size * 0.4;
    boltIconPath(bh); ctx.fillStyle = NEON_NET; ctx.fill();
    ctx.restore();
    text(title, x0 + bw, ty, size, NC, 900, 'left');
  } else text('🕸 그물! 모두 함께 흔들어요!', 0, -h / 2 + size * 1.0, size, NC, 900);
  // 진행 막대 (방향별 흔든 횟수는 각 방향 칸에 표시)
  const ratio = n.fill / NET_NEED, bw = w - size * 2, bh = size * 1.25, bx = -bw / 2, by = -h / 2 + size * 1.9;
  rr(bx, by, bw, bh, bh / 2); ctx.fillStyle = C.track; ctx.fill();
  if (n.fill > 0) { rr(bx, by, Math.max(bh, bw * ratio), bh, bh / 2); ctx.fillStyle = NC; ctx.fill(); }
  if (hit > 0) { rr(bx, by, bw, bh, bh / 2); ctx.strokeStyle = NC; ctx.globalAlpha = drop * hit; ctx.lineWidth = size * 0.2; ctx.stroke(); ctx.globalAlpha = drop; }
  { // 막대 색과 바탕에 걸쳐도 읽히게 글자 테두리
    const s = `앞으로 ${Math.max(0, NET_NEED - n.fill)}번`;
    ctx.font = `900 ${size * 0.85}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.22;
    ctx.strokeStyle = C.dark ? 'rgba(0,0,0,.7)' : 'rgba(255,255,255,.95)';
    ctx.strokeText(s, 0, by + bh / 2 + 1);
    text(s, 0, by + bh / 2 + 1, size * 0.85, C.ink, 900);
  }
  ctx.restore();
}

// 대결: ❄ 얼림 / 🔀 뒤죽박죽에 걸린 팀 미로 위에 표시 (남은 시간 포함)
function drawTeamEffects(t, g) {
  const { cs, ox, oy } = g, mw = cs * maze.cols, mh = cs * maze.rows;
  const fx = effectFx[curTeam];
  if (fx && t - fx.t0 < 350) { // 맞은 순간 번쩍
    ctx.save(); ctx.globalAlpha = 0.35 * (1 - (t - fx.t0) / 350); ctx.fillStyle = ITEM[fx.type].color;
    ctx.fillRect(ox, oy, mw, mh); ctx.restore();
  }
  const fr = isFrozenChar(char, t), sw = isSwapped(char, t);
  if (!fr && !sw) return;
  const I = ITEM[fr ? 'freeze' : 'swap'];
  const left = ((fr ? char.frozenUntil : char.swapUntil) - t) / 1000;
  ctx.save();
  if (fr) { ctx.fillStyle = 'rgba(56,189,248,.18)'; ctx.fillRect(ox, oy, mw, mh); }
  ctx.strokeStyle = I.color; ctx.lineWidth = Math.max(4, cs * 0.12);
  ctx.setLineDash(sw && !fr ? [cs * 0.3, cs * 0.2] : []); ctx.lineDashOffset = -t / 20;
  ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t / 120);
  ctx.strokeRect(ox + ctx.lineWidth / 2, oy + ctx.lineWidth / 2, mw - ctx.lineWidth, mh - ctx.lineWidth);
  ctx.restore();
  // 캐릭터 머리 위 아이콘
  const cx = ox + (char.x + 0.5) * cs, cy = oy + (char.y + 0.5) * cs;
  emoji(I.icon, cx, cy - cs * 0.75, cs * 0.6);
  // 미로 가운데 안내
  const size = Math.max(16, Math.min(L.u * 0.04, cs * 0.75));
  const msg = fr ? `❄ 얼음  ${left.toFixed(1)}` : `🔀 반대로  ${left.toFixed(1)}`;
  ctx.font = `900 ${size}px ${FONT}`;
  const w = ctx.measureText(msg).width + size * 1.6, h = size * 1.8;
  const by = char.y >= maze.rows / 2 ? oy + h * 0.8 : oy + mh - h * 0.8; // 캐릭터 반대쪽
  card(ox + mw / 2 - w / 2, by - h / 2, w, h, h / 2, C.panel, I.color);
  text(msg, ox + mw / 2, by + 1, size, I.ink, 900);
}

function drawPopups(t, g) {
  const { cs, ox, oy } = g;
  for (const p of popups) {
    const k = (t - p.t0) / 1400;
    if (k >= 1) continue;
    const x = ox + (p.x + 0.5) * cs, y = oy + (p.y + 0.2) * cs - easeOut(k) * cs * 1.2;
    const size = Math.max(16, cs * 0.5);
    ctx.save();
    ctx.globalAlpha = k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25;
    ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = size * 0.22; ctx.strokeStyle = C.popupStroke; ctx.lineJoin = 'round';
    ctx.strokeText(p.str, x, y);
    ctx.fillStyle = p.color === ITEM.star.color ? '#E8A500' : p.color; ctx.fillText(p.str, x, y);
    ctx.restore();
  }
  popups = popups.filter(p => t - p.t0 < 1400);
}

function drawChar(t, g) {
  const { cs, ox, oy } = g;
  const k = char.t0 ? clamp((t - char.t0) / (char.dur || MOVE_MS), 0, 1) : 1;
  const e = easeOut(k);
  let x = char.fx + (char.x - char.fx) * e;
  let y = char.fy + (char.y - char.fy) * e;
  if (char.bump) {
    const bk = (t - char.bump.t0) / 180;
    if (bk >= 1) char.bump = null;
    else { const o = Math.sin(bk * Math.PI) * 0.22; x += char.bump.dx * o; y += char.bump.dy * o; }
  }
  // 감전 중(네온): 부들부들 떨림 — 빠르고 잘게 좌우·위아래로 (서로 다른 빠르기를 섞어 불규칙하게)
  const zap = C.neon && char.net ? cs * 0.05 : 0;
  const cx = ox + (x + 0.5) * cs + zap * (Math.sin(t / 17) + 0.6 * Math.sin(t / 6.7)) / 1.6,
        cy = oy + (y + 0.5) * cs + zap * 0.55 * (Math.sin(t / 21 + 1) + 0.5 * Math.sin(t / 8.3)) / 1.5;
  const p = P[char.face];
  // 늘어남/찌그러짐
  const sq = k < 1 ? Math.sin(k * Math.PI) * 0.18 : 0;
  const sxs = 1 + (p.dx ? sq : -sq * 0.6), sys = 1 + (p.dy ? sq : -sq * 0.6);
  const r = cs * 0.36;
  // 글리치 세기: 블랙홀로 빨려 드는 동안 1, 화이트홀에서 나온 뒤 0.45초 동안 서서히 0으로
  const glitch = char.hole ? 1 : char.pop && t - char.pop < 450 ? 1 - (t - char.pop) / 450 : 0;
  const paint = () => {
  ctx.save();
  if (char.hole) {
    const hk = clamp((t - char.hole.t0 - (char.dur || MOVE_MS)) / 240, 0, 1);
    ctx.rotate(hk * Math.PI * 3); ctx.scale(1 - hk * 0.95, 1 - hk * 0.95);
  } else if (char.pop && t - char.pop < 300) {
    const pk = easeOut((t - char.pop) / 300);
    const sc = 0.2 + 0.8 * pk + Math.sin(pk * Math.PI) * 0.25;
    ctx.scale(sc, sc);
  }
  // 그림자
  ctx.beginPath(); ctx.ellipse(0, r * 0.95, r * 0.8, r * 0.25, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fill();
  ctx.scale(sxs, sys);
  // 움직인 사람 색 링
  if (char.by && k < 1) {
    ctx.beginPath(); ctx.arc(0, 0, r * (1.25 + k * 0.4), 0, Math.PI * 2);
    ctx.strokeStyle = P[char.by].color; ctx.globalAlpha = 1 - k; ctx.lineWidth = cs * 0.08; ctx.stroke(); ctx.globalAlpha = 1;
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = C.charFill; ctx.fill();
  if (C.charGlow) { ctx.save(); ctx.shadowColor = C.charLine; ctx.shadowBlur = cs * 0.35; }
  const lineC = vsOn() ? TEAM[curTeam].color : C.charLine; // 대결: 팀 색 테두리
  if (C.charGlow) { ctx.shadowColor = lineC; }
  ctx.lineWidth = Math.max(2, cs * (vsOn() ? 0.1 : 0.06)); ctx.strokeStyle = lineC; ctx.stroke();
  if (C.charGlow) ctx.restore();
  // 눈 (바라보는 방향)
  const lx = p.dx * r * 0.25, ly = p.dy * r * 0.2;
  const blink = (t % 3200) < 120 ? 0.2 : 1;
  ctx.fillStyle = C.charEye;
  if (C.neon && char.net) {
    // 감전: 질끈 감은 눈 > <
    ctx.strokeStyle = C.charEye; ctx.lineWidth = Math.max(1.5, r * 0.11); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const s of [-1, 1]) {
      const ex = s * r * 0.32, ey = -r * 0.1, w = r * 0.13, h = r * 0.14;
      ctx.beginPath(); ctx.moveTo(ex + s * w, ey - h); ctx.lineTo(ex - s * w, ey); ctx.lineTo(ex + s * w, ey + h); ctx.stroke(); // 왼눈 >, 오른눈 <
    }
  } else for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(lx + s * r * 0.32, ly - r * 0.1, r * 0.11, r * 0.15 * blink, 0, 0, Math.PI * 2); ctx.fill();
  }
  // 볼: 평소엔 바라보는 쪽으로 살짝 따라감. 감전 중(네온)엔 > < 눈처럼 얼굴 가운데 기준 + 더 밝은 핑크로 발그레하게
  const shocked = C.neon && char.net, bx0 = shocked ? 0 : lx, by0 = shocked ? 0 : ly;
  if (C.neon || C.print) for (const s of [-1, 1]) blushHatch(ctx, bx0 + s * r * 0.55, by0 + r * 0.22, r * 0.13, r * 0.08, blushColor()); // 네온·크림: QR 캐릭터와 같은 빗살 볼터치
  else { ctx.fillStyle = 'rgba(255,107,107,.35)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(bx0 + s * r * 0.55, by0 + r * 0.22, r * 0.13, r * 0.08, 0, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore();
  };
  if (glitch <= 0) { ctx.save(); ctx.translate(cx, cy); paint(); ctx.restore(); return; }
  const S = cs * 2.4;
  glitchDraw(sprite(S, paint), cx, cy, S, glitch, t, cs);
}

// 글리치: 빨강·하늘색 그림자가 양옆으로 어긋나고, 가로 줄 몇 개가 잠깐씩 밀림 (70ms마다 모양이 바뀜)
// 어두운 테마(네온·자연)는 캐릭터 빛 번짐에 묻히지 않게 더 크게 어긋나고, 색 그림자를 빛처럼 위에 더함
function glitchDraw(spr, cx, cy, S, g, t, cs) {
  const R = rand(Math.floor(t / 70) * 7919 + 13), dark = !C.print, amp = dark ? 1.8 : 1;
  const tint = color => {
    const c = document.createElement('canvas'); c.width = spr.width; c.height = spr.height;
    const x = c.getContext('2d'); x.drawImage(spr, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height);
    return c;
  };
  const off = cs * 0.06 * amp * g * (0.5 + R()), jx = (R() - 0.5) * cs * 0.04 * amp * g, x0 = cx - S / 2 + jx, y0 = cy - S / 2;
  const ghosts = () => {
    ctx.drawImage(tint('#FF3B6B'), x0 - off, y0, S, S);
    ctx.drawImage(tint('#3BE0FF'), x0 + off, y0 + off * 0.3, S, S);
  };
  ctx.save();
  if (!dark) { ctx.globalAlpha = 0.45 * g; ghosts(); ctx.globalAlpha = 1; } // 밝은 판: 본체 밑에 깔기
  // 본체: 가로로 6줄로 나눠 그리고, 몇 줄만 옆으로 밀기
  const N = 6, ph = spr.height / N, sh = S / N;
  for (let i = 0; i < N; i++) {
    const shift = R() < 0.3 * g + 0.1 ? (R() - 0.5) * cs * 0.16 * amp * g : 0;
    ctx.drawImage(spr, 0, i * ph, spr.width, ph, x0 + shift, y0 + i * sh, S, sh);
  }
  if (dark) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5 * g; ghosts(); } // 어두운 판: 위에 빛처럼 더하기
  ctx.restore();
}

// 화살표는 테마 글꼴과 상관없이 항상 굵은 고딕으로 (도현·Inter 등은 화살표 글자가 없거나 가늘어서)
const ARROW_FONT = '"Pretendard","Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif';
// 자연: 고무도장으로 찍은 화살표 (굵은 화살표 + 잉크가 군데군데 덜 묻은 자국, 살짝 비뚤게)
const ARROW_DIR = { '↑': -Math.PI / 2, '→': 0, '↓': Math.PI / 2, '←': Math.PI };
const arrowStampCache = new Map();
function inkArrow(str, x, y, size, color) {
  const a = ARROW_DIR[str]; if (a === undefined) return false;
  const key = [str, color, Math.round(size * 2), DPR].join('|');
  let c = arrowStampCache.get(key);
  if (!c) {
    if (arrowStampCache.size > 60) arrowStampCache.clear();
    const S = size * 1.1;
    c = document.createElement('canvas'); c.width = c.height = Math.ceil(S * DPR);
    const g = c.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.translate(S / 2, S / 2); g.rotate(a);
    const L = size * 0.9, hl = size * 0.42, hw = size * 0.36, sw = size * 0.13, r = size * 0.04;
    g.fillStyle = color; g.lineJoin = 'round'; g.strokeStyle = color; g.lineWidth = r * 2;
    g.beginPath();
    g.moveTo(L / 2, 0); g.lineTo(L / 2 - hl, -hw); g.lineTo(L / 2 - hl, -sw); g.lineTo(-L / 2, -sw);
    g.lineTo(-L / 2, sw); g.lineTo(L / 2 - hl, sw); g.lineTo(L / 2 - hl, hw); g.closePath();
    g.fill(); g.stroke(); // 모서리를 살짝 뭉툭하게 (도장 고무 느낌)
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = inkWearTile(); g.fillRect(0, 0, S, S);
    c.S = S; arrowStampCache.set(key, c);
  }
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); ctx.globalAlpha *= 0.92;
  ctx.drawImage(c, -c.S / 2, -c.S / 2, c.S, c.S);
  ctx.restore();
  return true;
}
// 도우미(로봇) 아이콘: 색칠 없이 선만. 테마 글자색으로, 네온은 빛 번짐
function botIcon(x, y, size, color) {
  const s = size, lw = Math.max(1.1, s * 0.085);
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (C.neon) { ctx.shadowColor = color; ctx.shadowBlur = s * 0.35; }
  ctx.beginPath(); ctx.roundRect(-s * 0.36, -s * 0.2, s * 0.72, s * 0.56, s * 0.14); ctx.stroke(); // 머리
  ctx.beginPath(); ctx.moveTo(0, -s * 0.2); ctx.lineTo(0, -s * 0.38); ctx.stroke();                  // 안테나
  ctx.beginPath(); ctx.arc(0, -s * 0.44, s * 0.06, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-s * 0.36, s * 0.04); ctx.lineTo(-s * 0.46, s * 0.04); ctx.lineTo(-s * 0.46, s * 0.16); ctx.lineTo(-s * 0.36, s * 0.16); // 귀
  ctx.moveTo(s * 0.36, s * 0.04); ctx.lineTo(s * 0.46, s * 0.04); ctx.lineTo(s * 0.46, s * 0.16); ctx.lineTo(s * 0.36, s * 0.16); ctx.stroke();
  ctx.beginPath(); ctx.arc(-s * 0.14, s * 0.03, s * 0.07, 0, Math.PI * 2); ctx.arc(s * 0.14, s * 0.03, s * 0.07, 0, Math.PI * 2); ctx.fill(); // 눈
  ctx.beginPath(); ctx.moveTo(-s * 0.12, s * 0.2); ctx.lineTo(s * 0.12, s * 0.2); ctx.stroke(); // 입
  ctx.restore();
}
// 축하 꼬깔(🎉) 선 그림: 왼쪽 아래 꼭짓점에서 오른쪽 위로 터지는 꼬깔 + 꼬불 리본 + 색종이.
// mirror면 좌우 뒤집고 다른 모양(분홍 꼬깔·지그재그 무늬·용수철 리본·별 색종이, 살짝 더 들림) → 양쪽이 똑같지 않게
function partyIcon(x, y, size, mirror = false) {
  const k = size / 2, lw = Math.max(1.4, size * 0.06);
  ctx.save(); ctx.translate(x, y); if (mirror) { ctx.scale(-1, 1); ctx.rotate(-0.2); } ctx.scale(k, k);
  ctx.lineWidth = lw / k; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const glow = c => { ctx.strokeStyle = ctx.fillStyle = ctx.shadowColor = c; ctx.shadowBlur = size * 0.25; };
  if (!mirror) {
    const CONE = '#FFD23F', RIB1 = '#FF6FA8', RIB2 = '#58D5F2', DOT = '#B79CFF';
    // 꼬깔: 꼭짓점 + 입구(살짝 둥근) + 줄무늬 두 줄
    glow(CONE);
    ctx.beginPath(); ctx.moveTo(-0.42, -0.12); ctx.lineTo(-0.85, 0.85); ctx.lineTo(0.12, 0.42);
    ctx.quadraticCurveTo(-0.02, 0.08, -0.42, -0.12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.57, 0.22); ctx.lineTo(-0.22, 0.57); ctx.moveTo(-0.71, 0.55); ctx.lineTo(-0.52, 0.72); ctx.stroke();
    // 꼬불 리본 두 가닥
    glow(RIB1);
    ctx.beginPath(); ctx.moveTo(-0.18, 0.02); ctx.bezierCurveTo(-0.3, -0.35, 0.15, -0.35, 0.02, -0.62); ctx.quadraticCurveTo(-0.06, -0.8, 0.12, -0.88); ctx.stroke();
    glow(RIB2);
    ctx.beginPath(); ctx.moveTo(0.02, 0.2); ctx.bezierCurveTo(0.35, 0.3, 0.38, -0.12, 0.66, -0.05); ctx.quadraticCurveTo(0.84, 0.0, 0.9, -0.2); ctx.stroke();
    // 색종이: 작은 동그라미·짧은 선
    glow(DOT);
    for (const [cx, cy, r] of [[0.42, -0.62, 0.07], [0.8, 0.32, 0.06]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }
    glow(CONE);
    ctx.beginPath(); ctx.moveTo(0.26, -0.3); ctx.lineTo(0.36, -0.4); ctx.moveTo(0.62, -0.62); ctx.lineTo(0.62, -0.78); ctx.stroke();
    glow(RIB1);
    ctx.beginPath(); ctx.moveTo(0.48, 0.02); ctx.lineTo(0.6, 0.12); ctx.stroke();
  } else {
    const CONE = '#FF6FA8', RIB1 = '#58D5F2', RIB2 = '#FFD23F', DOT = '#9CF7C8';
    // 꼬깔: 조금 짧고 통통하게 + 지그재그 무늬
    glow(CONE);
    ctx.beginPath(); ctx.moveTo(-0.38, -0.2); ctx.lineTo(-0.78, 0.78); ctx.lineTo(0.2, 0.36);
    ctx.quadraticCurveTo(0.02, 0.0, -0.38, -0.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.5, 0.2); ctx.lineTo(-0.38, 0.3); ctx.lineTo(-0.3, 0.2); ctx.lineTo(-0.18, 0.32); ctx.lineTo(-0.1, 0.24); ctx.stroke();
    // 용수철처럼 꼬인 리본 한 가닥 + 짧게 말린 리본
    glow(RIB1);
    ctx.beginPath(); ctx.moveTo(-0.08, 0.04);
    for (let i = 1; i <= 6; i++) { const a = i / 6; ctx.lineTo(-0.08 + a * 0.5 + (i % 2 ? 0.12 : -0.06), 0.04 - a * 0.85); }
    ctx.stroke();
    glow(RIB2);
    ctx.beginPath(); ctx.moveTo(0.12, 0.18); ctx.quadraticCurveTo(0.5, 0.14, 0.58, 0.36); ctx.arc(0.48, 0.38, 0.1, 0, Math.PI * 1.3); ctx.stroke();
    // 색종이: 별 두 개 + 세모
    glow(DOT);
    for (const [cx, cy, r] of [[0.74, -0.28, 0.1], [0.18, -0.86, 0.07]]) {
      ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    }
    glow(CONE);
    ctx.beginPath(); ctx.moveTo(0.82, 0.1); ctx.lineTo(0.94, 0.2); ctx.lineTo(0.8, 0.26); ctx.closePath(); ctx.stroke();
  }
  ctx.restore();
}
// 흔드는 폰(📳) 선 그림: 살짝 기운 폰 + 양옆 흔들림 줄
function shakePhoneIcon(x, y, size, color) {
  const k = size / 2, lw = Math.max(1.4, size * 0.07);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.lineWidth = lw / k; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = ctx.fillStyle = ctx.shadowColor = color; ctx.shadowBlur = size * 0.3;
  ctx.save(); ctx.rotate(-0.22);
  ctx.beginPath(); ctx.roundRect(-0.36, -0.68, 0.72, 1.36, 0.14); ctx.stroke();      // 몸체
  ctx.beginPath(); ctx.moveTo(-0.1, -0.52); ctx.lineTo(0.1, -0.52); ctx.stroke();     // 스피커
  ctx.beginPath(); ctx.arc(0, 0.5, 0.06, 0, Math.PI * 2); ctx.fill();                // 버튼
  ctx.restore();
  // 흔들림: 양옆 짧은 호 두 겹
  for (const sx of [-1, 1]) for (const [r, a] of [[0.62, 0.5], [0.86, 0.42]]) {
    ctx.beginPath(); ctx.arc(0, 0, r, sx > 0 ? -a : Math.PI - a, sx > 0 ? a : Math.PI + a); ctx.stroke();
  }
  ctx.restore();
}
// 글자 사이에 도우미 그림 끼워 쓰기: before + [그림] + after (align: left | center | right)
function textBot(before, after, x, y, size, color, weight = 700, align = 'left') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  const wb = ctx.measureText(before).width, wa = ctx.measureText(after).width, iw = size * 1.05;
  const total = wb + iw + wa;
  let x0 = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  if (before) text(before, x0, y, size, color, weight, 'left');
  botIcon(x0 + wb + iw / 2, y, size * 0.95, color);
  if (after) text(after, x0 + wb + iw, y, size, color, weight, 'left');
}
function arrowText(str, x, y, size, color) {
  if (C.nature && inkArrow(str, x, y, size, color)) return;
  const f = FONT; FONT = ARROW_FONT;
  if (C.dark) { ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = size * 0.25; }
  text(str, x, y, size, color, 800);
  if (C.dark) ctx.restore();
  FONT = f;
}
function drawCard(d, t) {
  const b = L.card[d], p = P[d], cd = cards[d];
  const joined = !!slots[d] && !(botsOnly && state !== 'lobby'); // 봇만 진행 중엔 모두 도우미로 표시
  const bot = !joined && state !== 'lobby';
  // 사람 담당 방향으로 가야 하는데 0.7초 넘게 멈춰 있으면 '지금!' 알림 (사람만 있어도 표시. 최단길 기준 추천)
  const myTurn = state === 'play' && joined && !char.net && waitHuman && waitHuman.dir === d && t - waitHuman.since > 700;
  const shake = cd.shake > 0 ? Math.sin(t / 18) * cd.shake * L.u * 0.012 : 0;
  const sc = 1 + cd.pulse * 0.08;
  ctx.save();
  ctx.translate(b.x + b.w / 2 + shake, b.y + b.h / 2);
  ctx.scale(sc, sc);
  const x = -b.w / 2, y = -b.h / 2, r = Math.min(b.w, b.h) * 0.28;
  dirPlate(x, y, b.w, b.h, r, d, joined ? 'joined' : bot ? 'bot' : 'empty', b.vertical, cd.pulse, myTurn ? 0.5 + 0.5 * Math.sin(t / 150) : -1);

  // 사람이 들어온 카드는 색 면 + 흰 글자, 나머지는 화살표만 방향 색이고 글자는 진하게
  // 방향 색 판 위 글자: 테마가 판마다 글자색(dirInk)을 정해 두면 그것, 아니면 밝은 테마는 진한 글자 · 어두운 테마는 흰 글자
  const darkOnColor = joined && !C.dark;
  const onColor = C.dirInk ? C.dirInk[d] : darkOnColor ? C.ink : '#fff';
  const fg = joined ? onColor : C.ink;
  const arrowC = joined ? (C.dirInk ? onColor : '#fff') : p.color;
  const sub = joined ? (C.dirInk ? onColor : darkOnColor ? 'rgba(30,32,48,.78)' : 'rgba(255,255,255,.88)') : C.muted;
  const V = b.vertical; // 옆 칸은 폭이 좁아 상태를 더 짧게
  let status = joined ? '참가 완료' : '빈 자리';
  if (state !== 'lobby' && joined && stats[d]) status = `${stats[d].moves}칸`;
  if (bot) status = '도우미';
  if (state === 'play' && char.net) status = `${char.net.by[d]}번 흔듦`;
  if (cd.wrong > 0) status = V ? `${p.arrow}만!` : `${p.arrow} 방향만 가능!`;
  if (myTurn) status = V ? '지금!' : '지금 흔들어요!';
  if (cd.poked > 0 && cd.pokeFrom) status = V ? `${P[cd.pokeFrom].arrow} 콕!` : `${P[cd.pokeFrom].arrow}가 콕! 찔렀어요`;

  if (b.vertical) {
    const s = b.w;
    arrowText(p.arrow, 0, y + b.h * 0.28, s * 0.42, arrowC);
    text(p.label, 0, y + b.h * 0.58, s * 0.22, fg, 800);
    if (status === '도우미' && bot) textBot('', ' 도우미', 0, y + b.h * 0.8, s * 0.17, sub, 700, 'center');
    else text(status, 0, y + b.h * 0.8, s * (myTurn ? 0.2 : 0.17), myTurn ? (joined ? fg : p.color) : sub, myTurn ? 900 : 700);
  } else {
    // 화살표 + 글자 묶음을 카드 가운데에 (테마 글꼴 폭이 달라도 항상 가운데)
    const s = b.h, aw = s * 0.5, gap = s * 0.22;
    ctx.font = `800 ${s * 0.32}px ${FONT}`; const lw = ctx.measureText(p.label).width;
    ctx.font = `700 ${s * 0.24}px ${FONT}`; const sw = ctx.measureText(status).width + (bot && status === '도우미' ? s * 0.26 : 0);
    const gw = Math.min(b.w - s * 0.4, aw + gap + Math.max(lw, sw)), gx = -gw / 2;
    arrowText(p.arrow, gx + aw / 2, 0, s * 0.6, arrowC);
    text(p.label, gx + aw + gap, -s * 0.13, s * 0.32, fg, 800, 'left');
    if (status === '도우미' && bot) textBot('', ' 도우미', gx + aw + gap, s * 0.23, s * 0.24, sub, 700, 'left');
    else text(status, gx + aw + gap, s * 0.23, s * 0.24, myTurn ? (joined ? fg : p.color) : sub, myTurn ? 900 : 700, 'left');
  }
  ctx.restore();
}

// 흰 카드 (부드러운 그림자)
// 네온 테마: 모서리 두 곳(왼쪽 위·오른쪽 아래)을 깎은 테두리
function shape(x, y, w, h, r) {
  if (C.print) return rr(x, y, w, h, Math.min(r, L.u * 0.008));
  if (!C.neon) return rr(x, y, w, h, r);
  const k = Math.max(4, Math.min(r * 0.9, w * 0.25, h * 0.35));
  ctx.beginPath();
  ctx.moveTo(x + k, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h - k);
  ctx.lineTo(x + w - k, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + k); ctx.closePath();
}
function neonFill(y, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, C.panelTop); g.addColorStop(1, C.panel);
  return g;
}
// 현재 경로에 하늘색→보라 그라데이션 테두리 + 빛 번짐
function neonStroke(x, y, w, h, a = C.edgeA, b = C.edgeB, lw = 0) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, a); g.addColorStop(1, b);
  ctx.save();
  ctx.shadowColor = b; ctx.shadowBlur = L.u * 0.012;
  ctx.strokeStyle = g; ctx.lineWidth = lw || Math.max(1.5, L.u * 0.0022); ctx.stroke();
  ctx.restore();
}
// 큰 패널 장식: 왼쪽 위 하늘색 꺾쇠, 오른쪽 아래 보라 꺾쇠, 오른쪽 위 점선
function neonBrackets(x, y, w, h, k) {
  const u = L.u, len = Math.min(w, h) * 0.18;
  ctx.save();
  ctx.lineWidth = Math.max(2.5, u * 0.004); ctx.lineCap = 'round';
  ctx.shadowBlur = u * 0.015;
  ctx.strokeStyle = ctx.shadowColor = C.edgeA;
  ctx.beginPath(); ctx.moveTo(x, y + k + len * 0.6); ctx.lineTo(x, y + k); ctx.lineTo(x + k, y); ctx.lineTo(x + k + len, y); ctx.stroke();
  ctx.strokeStyle = ctx.shadowColor = C.edgeB;
  ctx.beginPath(); ctx.moveTo(x + w, y + h - k - len * 0.6); ctx.lineTo(x + w, y + h - k); ctx.lineTo(x + w - k, y + h); ctx.lineTo(x + w - k - len, y + h); ctx.stroke();
  ctx.shadowBlur = 0; ctx.fillStyle = C.edgeB;
  const sw = u * 0.012, sh = Math.max(2, u * 0.003);
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w - u * 0.02 - (i + 1) * sw * 1.4, y + u * 0.012, sw, sh);
  ctx.restore();
}

// 칩 다리 + 배선 (네온): 판 가장자리를 따라 핀을 고르게 세우고, 핀마다 배선이 바깥으로 뻗어 나감.
// 가운데 핀은 곧게, 가장자리로 갈수록 45°로 더 크게 벌어져 서로 겹치지 않음 (부채꼴). 끝은 링·점·네모 패드, 가끔 작은 부품.
// 판 위치·크기마다 한 번만 그려 두고 붙임 (빛 번짐이 무거워서)
const chipCache = new Map();
function chipLayer(x, y, w, h, o) {
  const key = [x, y, w, h, o.pitch, o.maxLen, W, H, DPR, o.seed || 0, o.sparse ? 1 : 0].map(v => Math.round(v * 10)).join('|') + (o.sides || '');
  if (chipCache.has(key)) return chipCache.get(key);
  if (chipCache.size > 12) chipCache.clear();
  const cv = offscreen(() => {
    const R = rand(Math.round(w * 7 + h * 13) + 101 + (o.seed || 0)), u = L.u;
    const pw = o.pinW, pl = o.pinL, lw = Math.max(1, u * 0.0014);
    const sides = [ // [시작점, 따라가는 방향, 바깥 방향, 길이]
      [[x, y], [1, 0], [0, -1], w], [[x, y + h], [1, 0], [0, 1], w],
      [[x, y], [0, 1], [-1, 0], h], [[x + w, y], [0, 1], [1, 0], h],
    ];
    const pins = [], lines = [], ends = [], parts = [];
    for (const [si, [[px, py], a, n, len]] of sides.entries()) {
      if (o.sides && o.sides[si] !== '1') continue; // 이 변은 비움 (대결: 다른 팀 미로를 마주 보는 쪽)
      const usable = len - o.margin * 2, cnt = Math.max(1, Math.floor(usable / o.pitch) + 1), step = cnt > 1 ? usable / (cnt - 1) : 0;
      const rg = o.ring || 0, P = (along, out) => [px + a[0] * along + n[0] * (out + rg), py + a[1] * along + n[1] * (out + rg)];
      const T = i => o.margin + i * step;
      // 다리를 불규칙한 묶음(2~5가닥)과 빈자리(1~3칸)로 나눔 → 일정하게 늘어선 다리가 아니라 군데군데 모인 배선
      const runs = [];
      const blank = new Set(); // 아예 비워 두는 구간 (다리도 배선도 없음)
      for (let i = Math.floor(R() * 2); i < cnt;) {
        if (o.voids && R() < 0.13) { const v = 3 + Math.floor(R() * 3); for (let j = i; j < i + v; j++) blank.add(j); i += v; continue; }
        const m = Math.min(cnt - i, 2 + Math.floor(R() * (o.sparse ? 2 : 4)));
        runs.push([i, i + m - 1]); i += m + 1 + Math.floor(R() * 3) + (o.sparse ? 2 : 0); // 간소: 묶음은 작고 사이는 넓게
      }
      const used = new Set();
      runs.forEach(([i0, i1], ri) => {
        // 묶음이 함께 꺾일 방향: 곧게(30%) 또는 옆 묶음과 안 부딪칠 만큼만 한쪽으로
        const left = ri ? T(i0) - T(runs[ri - 1][1]) : T(i0), right = ri < runs.length - 1 ? T(runs[ri + 1][0]) - T(i1) : len - T(i1);
        const r = R(), sg = r < 0.3 ? 0 : r < 0.65 ? -1 : 1, room = (sg < 0 ? left : right) * 0.42;
        const d = sg ? Math.min(o.maxLen * 0.4, room * (0.6 + 0.4 * R())) : 0;
        const base = o.maxLen * (0.06 + R() * 0.3);
        for (let j = i0; j <= i1; j++) {
          used.add(j);
          const t = T(j), L1 = base + (sg > 0 ? i1 - j : j - i0) * step * 0.414; // 함께 꺾여도 간격이 같게
          const L3 = Math.max(o.maxLen * 0.08, (o.maxLen - L1 - d) * (0.25 + 0.75 * R()));
          const pts = (d ? [[t, pl], [t, pl + L1], [t + sg * d, pl + L1 + d], [t + sg * d, pl + L1 + d + L3]] : [[t, pl], [t, pl + L1 + L3]]).map(([al, ou]) => P(al, ou));
          const e = R(), kind = e < 0.45 ? 'ring' : e < 0.85 ? 'dot' : 'pad';
          lines.push(kind === 'ring' ? trimEnd(pts, pw * 0.42) : pts);
          ends.push({ p: pts[pts.length - 1], k: kind });
          if (R() < 0.15 && L3 > pw * 3) parts.push({ c: P(t + sg * d, pl + L1 + d + L3 * 0.5), vert: n[0] === 0 });
        }
      });
      // 다리: 배선이 있는 곳은 모두, 빈자리는 띄엄띄엄
      for (let i = 0; i < cnt; i++) if (used.has(i) || (!blank.has(i) && R() < (o.extra ?? (o.sparse ? 0.1 : 0.35)))) { const t = T(i); pins.push([P(t - pw / 2, 0), P(t + pw / 2, pl)]); }
    }
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(85,100,255,.8)'; ctx.shadowBlur = 4 * DPR;
    // 배선
    ctx.globalAlpha = 0.7; ctx.strokeStyle = '#7890FF'; ctx.lineWidth = lw;
    ctx.beginPath(); for (const pts of lines) pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke();
    // 끝: 링·점·네모 패드
    ctx.globalAlpha = 0.8; ctx.strokeStyle = ctx.fillStyle = '#A9B8FF';
    for (const e of ends) {
      const [ex, ey] = e.p;
      ctx.beginPath();
      if (e.k === 'ring') { ctx.arc(ex, ey, pw * 0.42, 0, Math.PI * 2); ctx.lineWidth = lw; ctx.stroke(); }
      else if (e.k === 'dot') { ctx.arc(ex, ey, pw * 0.3, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(ex - pw * 0.38, ey - pw * 0.38, pw * 0.76, pw * 0.76);
    }
    // 작은 부품: 선을 끊고 테두리만 있는 네모
    for (const q of parts) {
      const bw = q.vert ? pw * 0.75 : pw * 1.25, bh = q.vert ? pw * 1.25 : pw * 0.75;
      ctx.globalAlpha = 1; ctx.fillStyle = C.bg; ctx.fillRect(q.c[0] - bw / 2, q.c[1] - bh / 2, bw, bh);
      ctx.globalAlpha = 0.8; ctx.lineWidth = lw; ctx.strokeRect(q.c[0] - bw / 2, q.c[1] - bh / 2, bw, bh);
    }
    // 칩 바깥 테두리 (판 둘레를 한 겹 더 두름: 칩 패키지 이중 테두리)
    if (o.ring) { const rg = o.ring; shape(x - rg, y - rg, w + rg * 2, h + rg * 2, (o.k || 0) + rg); ctx.globalAlpha = 0.75; ctx.strokeStyle = '#8FA2FF'; ctx.lineWidth = lw; ctx.stroke(); }
    // 핀(칩 다리)
    ctx.globalAlpha = 0.65; ctx.fillStyle = '#9DAEFF'; ctx.shadowBlur = 3 * DPR;
    for (const [[ax, ay], [bx, by]] of pins) ctx.fillRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay));
    ctx.restore();
  });
  chipCache.set(key, cv);
  return cv;
}

function card(x, y, w, h, r, fill = C.panel, stroke = null) {
  const u = L.u;
  if (C.nature) {
    // 자연: 양피지 쪽지 (가는 갈색 이중선 + 모서리 덩굴). 색 테두리가 오면 그 색으로 선을 그음
    const pr = Math.min(r, u * 0.006), S = Math.min(w, h) * 0.17;
    parchment(() => rr(x, y, w, h, pr), x, y, w, h, fill, { shadow: 0.35 });
    ornFrame(x, y, w, h, Math.min(w, h) * 0.045, S, { color: stroke, mid: false }); // 테두리는 가장자리 가까이 (글자와 안 겹치게)
    return;
  }
  if (C.print) {
    // 보드게임 말판: 두께가 보이는 종이 판 (그림자 대신 옆면)
    tile(x, y, w, h, Math.min(r, u * 0.008), fill, stroke || C.ink, Math.max(2.5, u * 0.004), Math.max(2, u * 0.003));
    return;
  }
  if (C.neon) {
    shape(x, y, w, h, r); ctx.fillStyle = fill === C.panel ? neonFill(y, h) : fill; ctx.fill();
    shape(x, y, w, h, r);
    if (stroke) neonStroke(x, y, w, h, stroke, stroke, Math.max(2, L.u * 0.003)); else neonStroke(x, y, w, h);
    return;
  }
  ctx.save();
  ctx.shadowColor = `rgba(${C.shadowRGB},.10)`; ctx.shadowBlur = L.u * 0.02; ctx.shadowOffsetY = L.u * 0.004;
  rr(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  ctx.restore();
  if (stroke) { rr(x, y, w, h, r); ctx.lineWidth = Math.max(2, L.u * 0.003); ctx.strokeStyle = stroke; ctx.stroke(); }
}
// 숫자 폭을 고정해서 그리기 (타이머가 흔들리지 않게)
function monoText(str, x, y, size, color, weight = 800, align = 'left') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  const dw = ctx.measureText('0').width;
  const ws = [...str].map(ch => /\d/.test(ch) ? dw : ctx.measureText(ch).width);
  const total = ws.reduce((a, b) => a + b, 0);
  let cx = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  [...str].forEach((ch, i) => { ctx.fillText(ch, cx + ws[i] / 2, y); cx += ws[i]; });
  return total;
}

function drawHUD(t) {
  const u = L.u, pad = L.pad;
  const elapsed = state === 'play' ? stageElapsed(t) : state === 'clear' ? stageTimes[stageTimes.length - 1] : 0;
  const total = stageTimes.reduce((a, b) => a + b, 0) + (state === 'play' ? elapsed : 0);
  const itemRun = runMode === 'item';
  const frozen = state === 'play' && isFrozen(t);
  const ch = u * 0.115, cr = u * 0.022, ip = u * 0.022;
  const timeSize = u * 0.046;

  // 왼쪽 위: 스테이지 + 이번 판 기록 / 오른쪽 위: 누적 기록 — 두 판 크기 같게, 글자는 판 가운데에
  let boxW;
  {
    const head = `STAGE ${stageIdx + 1}/${STAGES.length} · ${STAGES[stageIdx].name}`;
    ctx.font = `700 ${u * 0.02}px ${FONT}`;
    const hw = ctx.measureText(head).width;
    ctx.font = `800 ${timeSize}px ${FONT}`;
    const tw = ctx.measureText((frozen ? '⏸ ' : '') + '00:00.00').width;
    const chipU = u * 0.55, chip = itemRun ? modeBadgeSize('🎁 아이템전', chipU) : null; // 대기실 배지를 작게
    const chipW = itemRun ? chip.w + u * 0.012 : 0;
    const cw = boxW = Math.max(u * 0.27, hw + ip * 2 + chipW, tw + ip * 2.4);
    const mid = pad + cw / 2;
    card(pad, pad, cw, ch, cr, frozen ? C.frozenFill : C.panel, frozen ? ITEM.glass.color : null);
    const hx = mid - (hw + chipW) / 2; // 제목 + 아이템전 표시를 한 묶음으로 가운데
    text(head, hx, pad + ch * 0.3, u * 0.02, C.muted, 700, 'left');
    if (itemRun) {
      modeBadge('🎁 아이템전', true, hx + hw + u * 0.012, pad + ch * 0.3 - chip.h / 2, chipU, false);
    }
    monoText((frozen ? '⏸ ' : '') + fmt(elapsed), mid, pad + ch * 0.68, timeSize, frozen ? ITEM.glass.ink : C.ink, 800, 'center');
    if (frozen) {
      // 정지 남은 시간 막대
      const f = freezes.find(([a, b]) => t >= a && t < b);
      const left = (f[1] - t) / (f[1] - f[0]);
      const bw = cw - ip * 2, bh = Math.max(4, u * 0.006), by = pad + ch - ip * 0.55;
      rr(pad + ip, by, bw, bh, bh / 2); ctx.fillStyle = C.frozenTrack; ctx.fill();
      rr(pad + ip, by, Math.max(bh, bw * left), bh, bh / 2); ctx.fillStyle = ITEM.glass.color; ctx.fill();
    }
  }
  // 오른쪽 위: 누적 기록
  {
    const cw = boxW, x = W - pad - cw;
    card(x, pad, cw, ch, cr, frozen ? C.frozenFill : C.panel, frozen ? ITEM.glass.color : null);
    text('누적 기록', x + cw / 2, pad + ch * 0.3, u * 0.02, C.muted, 700, 'center');
    monoText(fmt(total), x + cw / 2, pad + ch * 0.68, timeSize, frozen ? ITEM.glass.ink : C.ink, 800, 'center');
  }
  if (itemRun) drawLegend(t);
  drawToast(t);
  // 시간 정지 중엔 화면 테두리를 파랗게
  if (frozen) { ctx.save(); ctx.strokeStyle = ITEM.glass.color; ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t / 120); ctx.lineWidth = u * 0.012; ctx.strokeRect(0, 0, W, H); ctx.restore(); }
  if (!connected) text('서버 연결 끊김 - server.js가 켜져 있는지 확인하세요', W / 2, H - pad * 0.6, u * 0.018, C.danger, 700);
}

// 대결: 팀 이름표 (방향 칸 줄 왼쪽) — 팀 색 + 이번 판 승수 별
// 대결: 팀마다 [이름표·방향 칸·미로]를 팀 색 상자로 묶어 두 미로가 헷갈리지 않게
function drawTeamZone() {
  const V = L.vs[curTeam], T = TEAM[curTeam];
  const rs = [V.badge, V.area, ...Object.values(V.card)];
  const m = L.pad * 0.4;
  const x0 = Math.min(...rs.map(r => r.x)) - m, y0 = Math.min(...rs.map(r => r.y)) - m;
  const x1 = Math.max(...rs.map(r => r.x + r.w)) + m, y1 = Math.max(...rs.map(r => r.y + r.h)) + m;
  ctx.save();
  rr(x0, y0, x1 - x0, y1 - y0, L.u * 0.025);
  ctx.globalAlpha = C.neon ? 0.14 : 0.09; ctx.fillStyle = T.color; ctx.fill();
  ctx.globalAlpha = 0.75; ctx.lineWidth = Math.max(2, L.u * 0.004); ctx.strokeStyle = T.color; ctx.stroke();
  ctx.restore();
}
function drawTeamBadge(t) {
  const b = L.vs[curTeam].badge, T = TEAM[curTeam], u = L.u;
  const lead = state !== 'lobby' && score[curTeam] > score[1 - curTeam];
  ctx.save();
  ctx.shadowColor = T.color; ctx.shadowBlur = lead ? u * 0.02 * (0.6 + 0.4 * Math.sin(t / 250)) : 0;
  rr(b.x, b.y, b.w, b.h, Math.min(b.w, b.h) * 0.28); ctx.fillStyle = T.color; ctx.fill();
  ctx.restore();
  text(T.name, b.x + b.w / 2, b.y + b.h * (state === 'lobby' ? 0.5 : 0.36), b.h * 0.36, '#FFFFFF', 900);
  if (state !== 'lobby') {
    const stars = '★'.repeat(score[curTeam]) + '☆'.repeat(Math.max(0, WIN_NEED - score[curTeam]));
    text(stars, b.x + b.w / 2, b.y + b.h * 0.72, b.h * 0.26, '#FFFFFF', 800);
  }
}
// 대결: 맨 위 가운데 점수판 — 스테이지·시간 + '1팀 0 : 0 2팀'
function drawVsHUD(t) {
  const u = L.u, { y, h } = L.vsHud;
  const elapsed = state === 'play' ? stageElapsed(t) : state === 'clear' ? stageTimes[stageTimes.length - 1] : 0;
  const w = clamp(u * 0.62, 320, 900), x = W / 2 - w / 2;
  card(x, y, w, h, u * 0.022);
  text(`STAGE ${stageIdx + 1}/${STAGES.length} · ${STAGES[stageIdx].name} · 먼저 ${WIN_NEED}승!`, W / 2, y + h * 0.24, h * 0.17, C.muted, 700);
  const sy = y + h * 0.64, big = h * 0.42;
  monoText(`${score[0]} : ${score[1]}`, W / 2, sy, big, C.ink, 900, 'center');
  text(TEAM[0].name, W / 2 - big * 1.9, sy, big * 0.62, TEAM[0].color, 900, 'right');
  text(TEAM[1].name, W / 2 + big * 1.9, sy, big * 0.62, TEAM[1].color, 900, 'left');
  monoText(fmt(elapsed), x + w - u * 0.02, sy, h * 0.2, C.muted, 700, 'right');
  if (!connected) text('서버 연결 끊김 - server.js가 켜져 있는지 확인하세요', W / 2, H - L.pad * 0.6, u * 0.018, C.danger, 700);
}


// 아이템 아이콘: 원 배지 없이 아이콘만 (r = 예전 배지 반지름, 자리 크기는 그대로)
// 별은 미로 속과 같은 3D 별(정면 모습), 나머지는 미로 속과 같은 그림 글자
function itemBadge(k, x, y, r) {
  if (k === 'star') {
    const fr = buildStarSprites(), size = r * 2.3;
    ctx.drawImage(fr[0], x - size / 2, y - size / 2, size, size);
    return;
  }
  emoji(ITEM[k].icon, x, y + r * 0.04, r * 1.6);
}

// 아이템전 범례: 미로 맨 아랫줄(바깥 벽) 위에 한 줄로 작게 — 미로가 화면을 가득 쓰도록 따로 자리를 차지하지 않음
// (맨 아랫줄이 모두 벽이 아니면 맨 윗줄에). 먹으면 그 아이템 칸이 잠깐 반짝
function drawLegend(t) {
  const g = mazeGeom(), cs = g.cs;
  const allWall = r => maze.grid[r] && [...maze.grid[r]].every(ch => ch === '#');
  const row = allWall(maze.rows - 1) ? maze.rows - 1 : 0;
  const cy = g.oy + (row + 0.5) * cs;
  const ink = C.wallInk || (C.dark ? C.ink : C.bg); // 벽 위에 쓰므로 벽과 반대 밝기
  let size = cs * 0.42;
  const measure = () => {
    ctx.font = `800 ${size}px ${FONT}`;
    const ws = ITEM_KEYS.map(k => size * 1.25 + ctx.measureText(ITEM[k].short).width);
    return { ws, total: ws.reduce((a, b) => a + b, 0) + size * 1.4 * (ITEM_KEYS.length - 1) };
  };
  let m = measure();
  const room = g.mw - cs * 1.2;
  if (m.total > room) { size *= room / m.total; m = measure(); }
  let x = g.ox + g.mw / 2 - m.total / 2;
  ITEM_KEYS.forEach((k, i) => {
    const I = ITEM[k], w = m.ws[i];
    const fk = legendFlash[k] ? (t - legendFlash[k]) / 1500 : 1;
    if (fk < 1) {
      ctx.globalAlpha = (1 - fk) * 0.9;
      rr(x - size * 0.35, cy - size * 0.75, w + size * 0.7, size * 1.5, size * 0.75); ctx.fillStyle = I.color; ctx.fill();
      ctx.globalAlpha = 1;
    }
    itemBadge(k, x + size * 0.45, cy, size * 0.48);
    text(I.short, x + size * 1.25, cy + 1, size, ink, 800, 'left');
    x += w + size * 1.4;
  });
}

// 아이템 먹었을 때 화면 위쪽에 크게 뜨는 알림
function drawToast(t) {
  if (!itemToast) return;
  const k = (t - itemToast.t0) / 2000;
  if (k >= 1) { itemToast = null; return; }
  const u = L.u, I = ITEM[itemToast.type];
  const msg = I.label;
  const size = Math.max(u * 0.026, Math.min(u * 0.036, mazeGeom().cs * 0.62));
  ctx.font = `900 ${size}px ${FONT}`;
  const r = size * 0.62;
  const w = ctx.measureText(msg).width + r * 2 + size * 1.6, h = size * 1.9;
  const g = mazeGeom();
  const y = g.oy + g.cs * 0.5; // 미로 맨 윗줄(바깥 벽) 위에 띄워 통로를 덜 가리게
  const pop = k < 0.12 ? easeOut(k / 0.12) : 1;
  const sc = 0.6 + 0.4 * pop + (k < 0.2 ? Math.sin(k / 0.2 * Math.PI) * 0.06 : 0);
  ctx.save();
  ctx.globalAlpha = k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1;
  ctx.translate(W / 2, y); ctx.scale(sc, sc);
  card(-w / 2, -h / 2, w, h, h / 2, C.panel, I.color);
  itemBadge(itemToast.type, -w / 2 + size * 0.5 + r, 0, r);
  text(msg, -w / 2 + size * 0.9 + r * 2, 1, size, I.ink, 900, 'left');
  ctx.restore();
}

function panel(w, h, o = {}) {
  const x = W / 2 - w / 2, y = H / 2 - h / 2, u = L.u;
  if (C.nature) {
    // 자연: 낡은 양피지 + 가는 갈색 이중선 + 모서리·가운데 덩굴 장식 (레퍼런스)
    parchment(() => rr(x, y, w, h, u * 0.004), x, y, w, h, C.panel, { shadow: 0.45 });
    ornFrame(x, y, w, h, u * 0.008, u * 0.042, { mid: true, topMid: o.topMid !== false }); // 테두리는 가장자리 가까이 (글자와 안 겹치게)
    return { x, y, w, h };
  }
  if (C.print) {
    // 보드게임 상자에서 뜯어낸 두꺼운 판: 먹 테두리 + 옆면 두께
    tile(x, y, w, h, u * 0.008, C.panel, C.ink, Math.max(4, u * 0.009), Math.max(3, u * 0.0045));
    return { x, y, w, h };
  }
  ctx.save();
  ctx.shadowColor = `rgba(${C.shadowRGB},.18)`; ctx.shadowBlur = u * 0.04; ctx.shadowOffsetY = u * 0.01;
  if (C.neon) {
    const k = u * 0.03;
    shape(x, y, w, h, k); ctx.fillStyle = neonFill(y, h); ctx.fill();
    ctx.restore();
    shape(x, y, w, h, k); neonStroke(x, y, w, h);
    neonBrackets(x, y, w, h, Math.max(4, Math.min(k * 0.9, w * 0.25, h * 0.35)));
    return { x, y, w, h };
  }
  rr(x, y, w, h, u * 0.03); ctx.fillStyle = C.panel; ctx.fill();
  ctx.restore();
  return { x, y, w, h };
}

// ---------------- 판 재료 ----------------
// 도장 잉크가 덜 묻은 자국: 이 무늬만큼 도장 그림을 지움 (잔 점 + 굵은 얼룩 + 결 따라 긁힌 줄)
function inkWearTile() {
  return texTile('inkwear', 160, (g, S) => {
    const R = rand(31337);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${0.35 + R() * 0.65})`; const sz = 0.5 + R() * 1.6; g.fillRect(R() * S, R() * S, sz, sz); }
    for (let i = 0; i < 26; i++) {
      const x = R() * S, y = R() * S, r = 2 + R() * 7;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    g.lineCap = 'round';
    for (let i = 0; i < 40; i++) {
      const x = R() * S, y = R() * S, l = 4 + R() * 12; g.strokeStyle = `rgba(0,0,0,${0.25 + R() * 0.4})`; g.lineWidth = 0.6 + R() * 0.8;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (R() - 0.5) * 2); g.stroke();
    }
  });
}
// 도장엔 컬러 그림 글자(🎁)가 잉크색으로 안 찍히므로 뺌
function stampText(label) { return label.replace(/🎁\s*/gu, '').trim(); }
// 잉크 도장 그림 (글자·색·크기가 같으면 한 번만 그려 둠)
const stampCache = new Map();
function inkStamp(label, col, fsz, bw, bh, u) {
  const key = [label, col, Math.round(fsz), Math.round(bw), Math.round(bh), DPR, FONT].join('|');
  if (stampCache.has(key)) return stampCache.get(key);
  if (stampCache.size > 24) stampCache.clear();
  const m = 4, w = bw + m * 2, h = bh + m * 2;
  const c = document.createElement('canvas'); c.width = Math.ceil(w * DPR); c.height = Math.ceil(h * DPR);
  const g = c.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.strokeStyle = g.fillStyle = col; g.lineJoin = 'round';
  g.lineWidth = Math.max(2, u * 0.0038); g.beginPath(); g.roundRect(m, m, bw, bh, u * 0.004); g.stroke();
  const e = u * 0.0065; g.lineWidth = Math.max(1, u * 0.0014); g.beginPath(); g.roundRect(m + e, m + e, bw - e * 2, bh - e * 2, u * 0.002); g.stroke();
  g.font = `800 ${fsz}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, w / 2, h / 2 + 1);
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = inkWearTile(); g.fillRect(0, 0, w, h);
  c.w = w; c.h = h;
  stampCache.set(key, c);
  return c;
}
// 양피지 얼룩 타일: 투명 바탕에 옅은 얼룩·섬유·잔점 (바탕색 위에 겹쳐 씀)
function parchTile() {
  return texTile('parch', 256, (g, S) => {
    const R = rand(70707);
    const wrap = (fn) => { for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S], [S, S], [-S, -S], [S, -S], [-S, S]]) fn(ox, oy); };
    for (let i = 0; i < 140; i++) {
      const x = R() * S, y = R() * S, r = 8 + R() * 38, dark = R() < 0.55;
      wrap((ox, oy) => {
        const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        gr.addColorStop(0, dark ? 'rgba(150,98,38,.07)' : 'rgba(255,246,220,.09)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      });
    }
    for (let i = 0; i < 7000; i++) {
      const sz = 0.5 + R() * 1.1;
      g.fillStyle = R() < 0.6 ? `rgba(125,80,30,${0.05 + R() * 0.12})` : `rgba(255,248,228,${0.06 + R() * 0.12})`;
      g.fillRect(R() * S, R() * S, sz, sz);
    }
    g.lineCap = 'round';
    for (let i = 0; i < 260; i++) {
      const x = R() * S, y = R() * S, l = 2 + R() * 6, a = R() * Math.PI;
      g.strokeStyle = `rgba(140,95,40,${0.04 + R() * 0.06})`; g.lineWidth = 0.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
  });
}
// 양피지 면: path()로 모양을 잡고 바탕색 + 얼룩 타일 + 가운데 밝고 가장자리 진한 빛바램
function parchment(path, x, y, w, h, base, o = {}) {
  const u = L.u;
  if (o.shadow) {
    ctx.save();
    ctx.shadowColor = `rgba(${C.shadowRGB},${o.shadow})`; ctx.shadowBlur = u * 0.016; ctx.shadowOffsetX = u * 0.004; ctx.shadowOffsetY = u * 0.008;
    path(); ctx.fillStyle = base; ctx.fill();
    ctx.restore();
  }
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = base; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  if (o.band) { ctx.fillStyle = o.band.color; if (o.band.vertical) ctx.fillRect(x - 2, y - 2, w + 4, o.band.size + 2); else ctx.fillRect(x - 2, y - 2, o.band.size + 2, h + 4); }
  ctx.fillStyle = parchTile(); ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  const cx = x + w / 2, cy = y + h / 2;
  const g = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.12, cx, cy, Math.hypot(w, h) * 0.56);
  g.addColorStop(0, 'rgba(255,247,222,.42)'); g.addColorStop(0.5, 'rgba(255,240,205,.08)'); g.addColorStop(1, 'rgba(165,105,38,.38)');
  ctx.fillStyle = g; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  ctx.restore();
}
// ---- 덩굴 장식 (단위 길이 1 기준 좌표, 호출 쪽에서 크기·방향을 정함) ----
// 소용돌이: (cx,cy) 둘레를 a0에서 시작해 반지름이 줄며 감김. dir=1 시계 방향
function curl(cx, cy, r, a0, turns, dir = 1) {
  const n = Math.ceil(turns * 28);
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = a0 + dir * t * turns * Math.PI * 2, k = r * (1 - 0.72 * t);
    ctx.lineTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k);
  }
}
function leafAt(x, y, len, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.moveTo(0, 0); ctx.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0); ctx.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  ctx.restore();
}
// 세 잎 꽃(백합 문양): ang 쪽으로 핌
function fleur(x, y, s, ang) {
  ctx.beginPath();
  leafAt(x, y, s, ang); leafAt(x, y, s * 0.72, ang - 0.75); leafAt(x, y, s * 0.72, ang + 0.75);
  ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, s * 0.13, 0, Math.PI * 2); ctx.fill();
}
// 모서리 덩굴 반쪽 (윗변을 따라 뻗음). 대각선으로 뒤집어 한 번 더 그리면 모서리 장식 완성
function cornerHalf() {
  ctx.beginPath();
  ctx.moveTo(0.2, 0.2); ctx.bezierCurveTo(0.3, 0.05, 0.52, 0.04, 0.7, 0.12); curl(0.72, 0.2, 0.08, -Math.PI / 2 - 0.25, 1.15, 1);
  ctx.moveTo(0.46, 0.075); ctx.quadraticCurveTo(0.5, 0.2, 0.41, 0.26); curl(0.37, 0.22, 0.055, 0.8, 1.0, 1);
  ctx.moveTo(0.79, 0.12); ctx.quadraticCurveTo(0.9, 0.08, 1.02, 0.1);
  ctx.stroke();
  ctx.beginPath(); leafAt(0.58, 0.06, 0.13, -0.35); leafAt(0.3, 0.1, 0.1, -2.5); leafAt(0.88, 0.1, 0.09, -0.5); ctx.fill();
  ctx.beginPath(); ctx.arc(1.03, 0.1, 0.018, 0, Math.PI * 2); ctx.fill();
}
function cornerOrn() {
  cornerHalf();
  ctx.save(); ctx.transform(0, 1, 1, 0, 0, 0); cornerHalf(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0.2, 0.2); curl(0.16, 0.16, 0.06, Math.PI / 4, 1.1, -1); ctx.stroke();
  fleur(0.27, 0.27, 0.16, Math.PI / 4);
}
// 변 가운데 덩굴 (선 위 가운데에서 양옆으로, +y 쪽이 판 안쪽)
function midHalf() {
  ctx.beginPath();
  ctx.moveTo(0.06, 0.02); ctx.bezierCurveTo(0.25, 0.14, 0.48, -0.06, 0.72, 0.05); curl(0.74, 0.13, 0.08, -Math.PI / 2 - 0.25, 1.15, 1);
  ctx.moveTo(0.32, 0.07); ctx.quadraticCurveTo(0.36, 0.2, 0.27, 0.23); curl(0.23, 0.18, 0.05, 0.8, 1.0, 1);
  ctx.moveTo(0.81, 0.05); ctx.quadraticCurveTo(0.92, 0.0, 1.0, 0.02);
  ctx.stroke();
  ctx.beginPath(); leafAt(0.52, 0.0, 0.13, -0.3); leafAt(0.16, 0.1, 0.09, 0.5); ctx.fill();
}
function midOrn() {
  midHalf();
  ctx.save(); ctx.scale(-1, 1); midHalf(); ctx.restore();
  fleur(0, 0.05, 0.2, Math.PI / 2);
  ctx.beginPath(); leafAt(0, 0.02, 0.1, -Math.PI / 2); ctx.fill();
}
// 양피지 테두리: 가는 갈색 이중선 + 네 모서리 덩굴 (+ mid면 변 가운데 덩굴, 그 자리는 선을 끊음)
function ornFrame(x, y, w, h, e, S, o = {}) {
  const u = L.u, col = o.color || 'rgba(150,96,36,.88)';
  const X0 = x + e, Y0 = y + e, X1 = x + w - e, Y1 = y + h - e, cx = x + w / 2, cy = y + h / 2;
  const d = Math.max(1.8, S * 0.07), gap = S * 1.08;
  const sideMid = o.mid && (Y1 - Y0) > S * 5;
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [[0, Math.max(1, u * 0.0016)], [d, Math.max(0.7, u * 0.0009)]].forEach(([k, lw]) => {
    ctx.lineWidth = lw; ctx.beginPath();
    const ax = X0 + k, ay = Y0 + k, bx = X1 - k, by = Y1 - k;
    if (o.mid && o.topMid !== false) { ctx.moveTo(ax, ay); ctx.lineTo(cx - gap, ay); ctx.moveTo(cx + gap, ay); ctx.lineTo(bx, ay); }
    else { ctx.moveTo(ax, ay); ctx.lineTo(bx, ay); }
    if (o.mid) { ctx.moveTo(ax, by); ctx.lineTo(cx - gap, by); ctx.moveTo(cx + gap, by); ctx.lineTo(bx, by); }
    else { ctx.moveTo(ax, by); ctx.lineTo(bx, by); }
    if (sideMid) { ctx.moveTo(ax, ay); ctx.lineTo(ax, cy - gap); ctx.moveTo(ax, cy + gap); ctx.lineTo(ax, by); ctx.moveTo(bx, ay); ctx.lineTo(bx, cy - gap); ctx.moveTo(bx, cy + gap); ctx.lineTo(bx, by); }
    else { ctx.moveTo(ax, ay); ctx.lineTo(ax, by); ctx.moveTo(bx, ay); ctx.lineTo(bx, by); }
    ctx.stroke();
  });
  const place = (tx, ty, a, sx, sy, fn) => {
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(a); ctx.scale(S * sx, S * sy);
    ctx.lineWidth = Math.max(0.8, u * 0.0014) / S; fn(); ctx.restore();
  };
  place(X0, Y0, 0, 1, 1, cornerOrn); place(X1, Y0, 0, -1, 1, cornerOrn);
  place(X0, Y1, 0, 1, -1, cornerOrn); place(X1, Y1, 0, -1, -1, cornerOrn);
  if (o.mid) {
    if (o.topMid !== false) place(cx, Y0, 0, 1, 1, midOrn);
    place(cx, Y1, 0, 1, -1, midOrn);
    if (sideMid) { place(X0, cy, -Math.PI / 2, 1, 1, midOrn); place(X1, cy, Math.PI / 2, 1, 1, midOrn); }
  }
  ctx.restore();
}
// 크림: 두께가 보이는 보드게임 판 (오른쪽 아래로 옆면)
function tile(x, y, w, h, r, fill, edge, dep, lw) {
  rr(x + dep, y + dep, w, h, r); ctx.fillStyle = '#CBBE9F'; ctx.fill();
  ctx.lineWidth = lw; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = edge; ctx.stroke();
}
// 방향 판 바탕 (자연=밧줄로 묶은 양피지 꼬리표, 크림=두께 있는 말판, 네온=원래 모양)
function dirPlate(x, y, w, h, r, d, mode, vertical, pulse, glow) {
  const col = P[d].color, u = L.u, s = Math.min(w, h);
  if (C.nature) {
    // 양피지 판 (시간 판과 같은 이중선 + 모서리 덩굴). 참가 = 방향 색 종이, 도우미 = 방향 색 테두리, 빈 자리 = 흐린 종이 + 점선
    const pr = Math.min(r, u * 0.006), path = () => rr(x, y, w, h, pr);
    if (glow >= 0) {
      const o = Math.max(6, u * 0.008);
      rr(x - o, y - o, w + o * 2, h + o * 2, pr + o);
      ctx.lineWidth = Math.max(5, u * 0.007); ctx.strokeStyle = col; ctx.globalAlpha = 0.45 + glow * 0.55; ctx.stroke(); ctx.globalAlpha = 1;
    }
    ctx.save();
    if (mode === 'empty') ctx.globalAlpha = 0.72;
    parchment(path, x, y, w, h, mode === 'joined' ? col : C.panel, { shadow: mode === 'empty' ? 0 : 0.4 });
    ornFrame(x, y, w, h, s * 0.045, s * 0.17, { color: mode === 'joined' ? 'rgba(255,255,255,.7)' : mode === 'empty' ? 'rgba(150,96,36,.6)' : col, mid: false });
    if (pulse > 0) { path(); ctx.fillStyle = mode === 'joined' ? `rgba(255,255,255,${pulse * 0.35})` : col; if (mode !== 'joined') ctx.globalAlpha = pulse * 0.35; ctx.fill(); }
    ctx.restore();
    return;
  }
  if (glow >= 0) {
    const o = Math.max(8, u * 0.009), pr = C.print ? Math.min(r, u * 0.008) : r;
    if (C.print) rr(x - o, y - o, w + o * 2, h + o * 2, pr + o); else shape(x - o, y - o, w + o * 2, h + o * 2, r + o);
    ctx.lineWidth = Math.max(6, u * 0.008); ctx.strokeStyle = col; ctx.globalAlpha = 0.45 + glow * 0.55; ctx.stroke(); ctx.globalAlpha = 1;
  }
  if (C.print) {
    const pr = Math.min(r, u * 0.008);
    if (mode === 'empty') { ctx.save(); ctx.globalAlpha = 0.55; tile(x, y, w, h, pr, C.panel, col, Math.max(3, u * 0.006), Math.max(2, u * 0.003)); ctx.restore(); return; }
    tile(x, y, w, h, pr, mode === 'joined' ? col : C.panel, mode === 'joined' ? C.ink : col, Math.max(3, u * 0.006), Math.max(2.5, u * 0.0035));
    if (pulse > 0) { rr(x, y, w, h, pr); ctx.fillStyle = mode === 'joined' ? `rgba(255,255,255,${pulse * 0.35})` : col; if (mode !== 'joined') ctx.globalAlpha = pulse * 0.35; ctx.fill(); ctx.globalAlpha = 1; }
    return;
  }
  // 네온(그리고 크림 빈 자리)은 원래 그리던 방식 그대로
  if (mode === 'bot') {
    ctx.save();
    if (!C.print) { ctx.shadowColor = `rgba(${C.shadowRGB},.08)`; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; }
    shape(x, y, w, h, r); ctx.fillStyle = C.dark ? neonFill(y, h) : '#FFFFFF'; ctx.fill();
    ctx.restore();
    if (C.dark) neonStroke(x, y, w, h, col, col);
    else { ctx.lineWidth = Math.max(2.5, u * 0.003); ctx.strokeStyle = col; ctx.stroke(); }
    if (pulse > 0) { shape(x, y, w, h, r); ctx.fillStyle = col; ctx.globalAlpha = pulse * 0.35; ctx.fill(); ctx.globalAlpha = 1; }
  } else if (mode === 'joined') {
    ctx.save();
    ctx.shadowColor = `rgba(${C.shadowRGB},.15)`; ctx.shadowBlur = 16; ctx.shadowOffsetY = 4;
    shape(x, y, w, h, r);
    if (C.dark) { ctx.fillStyle = neonFill(y, h); ctx.fill(); ctx.fillStyle = col + '66'; ctx.fill(); }
    else { ctx.fillStyle = col; ctx.fill(); }
    ctx.restore();
    if (C.dark) { shape(x, y, w, h, r); neonStroke(x, y, w, h, col, col, Math.max(2.5, u * 0.004)); }
    if (pulse > 0) { shape(x, y, w, h, r); ctx.fillStyle = `rgba(255,255,255,${pulse * 0.35})`; ctx.fill(); }
  } else {
    shape(x, y, w, h, r); ctx.fillStyle = C.emptyCard; ctx.fill();
    ctx.setLineDash([8, 6]); ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.stroke(); ctx.setLineDash([]);
  }
}
function dim(a = 0.35) { ctx.fillStyle = `rgba(${C.dimRGB},${a})`; ctx.fillRect(0, 0, W, H); }

// QR 점 찍기 (공통): 작은 칸은 rMod만큼 둥글게, 위치 표시 네모 3개는 고리 + 가운데 점.
// 둥글림은 모서리 칸 가운데까지는 덮는 크기(칸의 1.3배 이하)로만 → 인식률 유지
function qrDots(ox, oy, m, ink, o = {}) {
  const n = qrMods.n, finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  const dot = (x, y) => { if (o.rMod) { rr(x, y, m + 0.4, m + 0.4, m * o.rMod); ctx.fill(); } else ctx.fillRect(x, y, Math.ceil(m), Math.ceil(m)); };
  ctx.fillStyle = ink;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!finder(r, c) && !qrMods.inLogo(r, c) && qrMods.dark(r, c)) dot(ox + c * m, oy + r * m);
  for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    const fx = ox + c * m, fy = oy + r * m;
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.roundRect(fx, fy, m * 7, m * 7, m * (o.outerR || 0)); ctx.roundRect(fx + m, fy + m, m * 5, m * 5, m * (o.holeR || 0));
    ctx.fill('evenodd');
    ctx.fillStyle = o.center || ink;
    rr(fx + m * 2, fy + m * 2, m * 3, m * 3, m * (o.centerR || 0)); ctx.fill();
  }
}
// 빗살무늬 볼터치: 둥근 볼 대신 짧은 사선 세 줄 (/ / /, 가운데가 가장 김). g = 그릴 캔버스, (x, y) 볼 가운데, w·h 볼 크기
// 빗살 볼터치 색: 네온 = 밝은 형광 핑크, 크림 = 미색 종이에 어울리는 따뜻한 딸기 핑크
const blushColor = () => C.print ? '#EF5B86' : '#FF7AD9';
function blushHatch(g, x, y, w, h, color) {
  g.save(); g.strokeStyle = color; g.lineCap = 'round'; g.lineWidth = Math.max(1, h * 0.38);
  g.beginPath();
  // 가운데 줄이 가장 길고 양옆은 짧게, 높이·기울기도 줄마다 조금씩 달라 손으로 그은 듯 불규칙하게
  for (const [k, len, dy, tilt] of [[-1, 0.62, 0.12, 0.2], [0, 1.05, -0.04, 0.25], [1, 0.72, 0.16, 0.17]]) {
    const px = x + k * w * 0.62, py = y + dy * h, hh = h * 0.8 * len, ww = w * tilt * len;
    g.moveTo(px - ww, py + hh); g.lineTo(px + ww, py - hh);
  }
  g.stroke(); g.restore();
}
// QR 가운데 캐릭터: 게임 속 동글이와 같은 얼굴, 테마 색 그대로 (크림=먹선+파랑 판 어긋남, 자연=새싹, 네온=빛 테두리)
// R = 캐릭터 자리 반지름(비워 둔 칸), bg = 그 자리를 덮을 바탕색
function qrChar(g, cx, cy, R, bg) {
  const r = R * 0.74, lw = Math.max(1.5, r * 0.13);
  g.save();
  g.beginPath(); g.arc(cx, cy, R * 0.98, 0, Math.PI * 2); g.fillStyle = bg; g.fill(); // 점이 몸에 닿지 않게 바탕
  if (C.print) { // 리소 인쇄처럼 살짝 어긋난 파랑 판
    g.beginPath(); g.arc(cx + r * 0.12, cy + r * 0.12, r, 0, Math.PI * 2); g.fillStyle = 'rgba(45,107,255,.35)'; g.fill();
  }
  if (C.nature) { // 머리 위 새싹 두 잎
    g.fillStyle = '#5E8C3A'; g.strokeStyle = C.charLine; g.lineWidth = lw * 0.6;
    for (const s of [-1, 1]) {
      g.save(); g.translate(cx + s * r * 0.05, cy - r * 0.95); g.rotate(s * 0.75);
      g.beginPath(); g.ellipse(0, -r * 0.2, r * 0.13, r * 0.26, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore();
    }
  }
  g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fillStyle = C.charFill; g.fill();
  if (C.charGlow) { g.shadowColor = C.charLine; g.shadowBlur = r * 0.5; }
  g.lineWidth = lw; g.strokeStyle = C.charLine; g.stroke();
  g.shadowBlur = 0;
  // 눈 + 볼 (정면, 살짝 위)
  g.fillStyle = C.charEye;
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * r * 0.32, cy - r * 0.1, r * 0.11, r * 0.16, 0, 0, Math.PI * 2); g.fill(); }
  if (C.neon || C.print) for (const s of [-1, 1]) blushHatch(g, cx + s * r * 0.55, cy + r * 0.22, r * 0.14, r * 0.09, blushColor()); // 네온·크림: 빗살 볼터치
  else { g.fillStyle = 'rgba(255,107,107,.45)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * r * 0.55, cy + r * 0.22, r * 0.14, r * 0.09, 0, 0, Math.PI * 2); g.fill(); } }
  g.restore();
}
function qrLogo(ox, oy, m, bg) {
  const { c0, cz } = qrMods.logo;
  qrChar(ctx, ox + (c0 + cz / 2) * m, oy + (c0 + cz / 2) * m, cz * m / 2, bg);
}
// 대기실 QR: 테마마다 판과 어울리게 (자연=양피지 쪽지+갈색 잉크, 크림=두께 있는 인쇄 카드+어긋난 파랑 판, 네온=네온 테두리 카드)
// 인식률을 위해 점 찍는 자리는 항상 밝은 바탕 + 아주 진한 점, 여백(2칸)은 비워 둠
function themedQR(qx, qy, qs) {
  const n = qrMods.n, q = 2, m = qs / (n + q * 2), u = L.u, ox = qx + q * m, oy = qy + q * m;
  if (C.nature) {
    const p = m * 1.6, x = qx - p, y = qy - p, w = qs + p * 2;
    parchment(() => rr(x, y, w, w, u * 0.004), x, y, w, w, '#F3E6C6', { shadow: 0.3 });
    rr(qx, qy, qs, qs, m * 0.6); ctx.fillStyle = 'rgba(255,250,236,.75)'; ctx.fill(); // 점 찍는 자리는 더 밝게
    ornFrame(x, y, w, w, p * 0.35, p * 1.1, { mid: false });
    qrDots(ox, oy, m, '#2B1C0C', { rMod: 0.28, outerR: 1.3, holeR: 0.8, centerR: 0.7 });
    qrLogo(ox, oy, m, '#FBF3DD');
    return;
  }
  if (C.print) {
    // 보드게임 카드: 두께 있는 종이 + 먹 점, 그 밑에 살짝 어긋나게 찍힌 파랑 판(리소 인쇄 느낌)
    const p = m * 1.3, x = qx - p, y = qy - p, w = qs + p * 2;
    tile(x, y, w, w, u * 0.006, '#FBF7EE', C.ink, Math.max(3, u * 0.006), Math.max(2.5, u * 0.0035));
    ctx.save(); ctx.globalAlpha = 0.22; qrDots(ox + m * 0.2, oy + m * 0.2, m, '#2D6BFF'); ctx.restore();
    qrDots(ox, oy, m, C.ink);
    qrLogo(ox, oy, m, '#FBF7EE');
    return;
  }
  if (C.neon) {
    // 네온: 어두운 판 + 네온 테두리(다른 판과 같은 깎은 모서리), 안쪽만 밝은 화면처럼
    const p = m * 1.5, x = qx - p, y = qy - p, w = qs + p * 2, k = u * 0.02;
    shape(x, y, w, w, k); ctx.fillStyle = neonFill(y, w); ctx.fill();
    shape(x, y, w, w, k); neonStroke(x, y, w, w);
    rr(qx, qy, qs, qs, m * 0.8); ctx.fillStyle = '#E8F8FF'; ctx.fill();
    qrDots(ox, oy, m, '#071028', { rMod: 0.3, outerR: 1.3, holeR: 0.8, centerR: 0.7, center: '#2A1673' });
    qrLogo(ox, oy, m, '#E8F8FF');
    return;
  }
  ctx.fillStyle = '#fff'; ctx.fillRect(qx, qy, qs, qs);
  qrDots(ox, oy, m, '#0A0F1E');
  qrLogo(ox, oy, m, '#fff');
}

// 대기실 게임 방식 표시 (알약 모양 대신 테마마다 눈에 띄는 물건으로)
// 자연 = 끝이 V자로 파인 리본 띠, 크림 = 비스듬히 찍힌 고무도장, 네온 = 상자 없이 빛나는 네온 글씨 + 밑줄
// 돌려주는 상자는 클릭 판정용
// 크기만 미리 재기 (시간 판 안에 작게 넣을 때 자리 계산용)
function modeBadgeSize(label, u) {
  ctx.font = `800 ${u * 0.028}px ${FONT}`;
  const tw = ctx.measureText(label).width;
  if (C.nature) { ctx.font = `800 ${u * 0.028}px ${FONT}`; return { w: ctx.measureText(stampText(label)).width + u * 0.05, h: u * 0.052 }; }
  if (C.print) return { w: tw + u * 0.05, h: u * 0.052 };
  if (C.neon) return { w: ctx.measureText(stampText(label)).width, h: u * 0.05 };
  return { w: tw + u * 0.04, h: u * 0.045 };
}
function modeBadge(label, isItem, x, y, u, hoverable = true) {
  const fsz = u * 0.028;
  ctx.font = `800 ${fsz}px ${FONT}`;
  const tw = ctx.measureText(label).width, hov = hoverable && modeBadgeHover;
  if (C.nature) {
    // 양피지에 찍은 잉크 도장: 이중 테두리 + 글자, 살짝 기울고 잉크가 군데군데 덜 묻음
    // 일반전 = 짙은 초록 잉크, 아이템전 = 주홍(인주) 잉크
    const lbl = stampText(label), bh = u * 0.052, bw = ctx.measureText(lbl).width + u * 0.05, col = isItem ? '#B3321F' : '#2F5A2A';
    const spr = inkStamp(lbl, col, fsz, bw, bh, u);
    ctx.save();
    ctx.translate(x + bw / 2, y + bh / 2); ctx.rotate(-0.045);
    if (hov) { ctx.fillStyle = col + '1F'; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); }
    ctx.globalAlpha = 0.9; ctx.drawImage(spr, -spr.w / 2, -spr.h / 2, spr.w, spr.h);
    ctx.restore();
    return { x, y, w: bw, h: bh };
  }
  if (C.print) {
    // 고무도장: 이중 잉크 테두리 + 글자, 살짝 기울여 찍힘. 일반전 = 파랑 잉크, 아이템전 = 분홍 잉크
    const bh = u * 0.052, bw = tw + u * 0.05, col = isItem ? '#E8335F' : '#2D6BFF';
    ctx.save();
    ctx.translate(x + bw / 2, y + bh / 2); ctx.rotate(-0.05);
    if (hov) { ctx.fillStyle = col + '22'; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); }
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, u * 0.0035); ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
    ctx.lineWidth = Math.max(1, u * 0.0014); const e = u * 0.006; ctx.strokeRect(-bw / 2 + e, -bh / 2 + e, bw - e * 2, bh - e * 2);
    text(label, 0, 1, fsz, col, 800);
    ctx.restore();
    return { x, y, w: bw, h: bh };
  }
  if (C.neon) {
    // 네온 간판 글씨: 상자·밑줄 없이 빛나는 글자만
    const bh = u * 0.05, col = isItem ? '#FFC83D' : C.edgeA, cx = x, cy = y + bh * 0.42;
    label = stampText(label); const tw = ctx.measureText(label).width; // 그림 글자는 네온으로 안 빛나서 뺌
    ctx.save();
    ctx.shadowColor = col; ctx.shadowBlur = u * (hov ? 0.03 : 0.018);
    text(label, cx, cy, fsz, col, 800, 'left');
    ctx.shadowBlur = u * 0.006; text(label, cx, cy, fsz, col, 800, 'left');
    ctx.restore();
    return { x, y, w: tw, h: bh };
  }
  const bw = tw + u * 0.04, bh = u * 0.045;
  rr(x, y, bw, bh, u * 0.008); ctx.fillStyle = isItem ? '#FFC83D' : C.track; ctx.fill();
  if (hov) { ctx.lineWidth = Math.max(2, u * 0.003); ctx.strokeStyle = C.ink; ctx.stroke(); }
  text(label, x + bw / 2, y + bh / 2 + 1, fsz, isItem ? '#2B2D42' : C.ink, 800);
  return { x, y, w: bw, h: bh };
}

function drawLobby(t) {
  dim(0.55);
  for (const d of DIRS) drawCard(d, t); // 방향 판은 어둡게 덮지 않음 (누가 들어왔는지 잘 보이게)
  const w = Math.min(L.area.w * (L.square ? 1 : 1.05), L.u * 1.05, W - L.pad * 2);
  // 1:1 화면은 옆 칸 사이에 안내판이 들어가야 해서 폭이 좁음 → 안내판 속 글자·QR을 폭에 맞춰 같이 줄임
  const u = L.square ? L.u * Math.min(1, w / (L.u * 0.95)) : L.u;
  const h = Math.min(L.area.h * 1.02, u * 0.62);
  const b = panel(w, h, { topMid: false });
  const qs = Math.min(h * 0.64, w * (L.square ? 0.33 : 0.4)); // 1:1 화면은 QR을 조금 줄여 오른쪽 글자 자리 확보
  // QR은 조금 아래로: 위쪽에 게임 방식 배지(일반전·아이템전)가 크게 들어감
  const qx = b.x + w * 0.06, qy = b.y + h * 0.22;
  // QR
  if (qrMods) themedQR(qx, qy, qs);
  // 주소가 길면(터널) QR 폭에 맞게 줄여서 표시
  ctx.font = `600 ${u * 0.017}px ${FONT}`;
  let shown = padURL.replace(/^https?:\/\//, '');
  if (ctx.measureText(shown).width > qs) {
    while (shown.length > 8 && ctx.measureText(shown + '…').width > qs) shown = shown.slice(0, -1);
    shown += '…';
  }
  text(shown, qx + qs / 2, qy + qs + h * 0.05, u * 0.017, C.muted, 600);
  // 인터넷(터널) 안내는 QR 위쪽이 배지 자리라 주소 밑에
  if (usingTunnel) text('📶 Wi-Fi 없이 LTE/5G로도 접속돼요', qx + qs / 2, qy + qs + h * 0.09, u * 0.016, C.good, 700);
  else if (tunnelState === 'starting') text('인터넷 주소 준비 중… (잠시 후 QR이 바뀌어요)', qx + qs / 2, qy + qs + h * 0.09, u * 0.015, C.muted, 600);

  // 오른쪽 안내
  const tx = qx + qs + w * 0.06;
  let y = b.y + h * 0.18;
  const vs = match !== 'coop';
  text(vs ? `${match === 'vs2' ? '2 vs 2' : '4 vs 4'} 미로 대결` : '전국미로자랑', tx, y, u * 0.05, C.ink, 800, 'left');
  // 모드 배지 (폰에서 바꿈)
  {
    const isItem = mode === 'item';
    const label = vs ? (isItem ? '⚔ 대결 · 🎁 아이템전' : '⚔ 팀 대결') : isItem ? '🎁 아이템전' : '일반전';
    // QR 바로 위 가운데에 크게
    const bu = u * 1.45, sz = modeBadgeSize(label, bu);
    const box = modeBadge(label, isItem, qx + (qs - sz.w) / 2, qy - sz.h - h * 0.035, bu);
    modeBadgeBox = box; // PC에서 클릭하면 일반전 ↔ 아이템전
    // 바꾸는 법 안내는 배지에 마우스를 올렸을 때만 (QR 위가 좁아 늘 띄우면 제목과 겹침)
    if (modeBadgeHover) text('눌러서 바꾸기 (폰·M키도 가능)', box.x + box.w / 2, box.y - u * 0.018, u * 0.016, C.muted, 600);
  }
  y += u * 0.06;
  if (vs && mode !== 'item') {
    text(match === 'vs2' ? '두 명이 한 팀! 먼저 탈출한 팀이 1승 (2승 먼저)' : '네 명이 한 팀! 먼저 탈출한 팀이 1승 (2승 먼저)', tx, y, u * 0.024, C.muted, 600, 'left');
  } else if (mode === 'item') {
    // 아이템전: 부제 자리에 아이템 효과 3개
    let cx = tx;
    for (const k of itemKeys()) {
      itemBadge(k, cx + u * 0.016, y, u * 0.016);
      ctx.font = `800 ${u * 0.02}px ${FONT}`;
      const w = ctx.measureText(ITEM[k].short).width;
      text(ITEM[k].short, cx + u * 0.04, y + 1, u * 0.02, C.ink, 800, 'left');
      cx += u * 0.04 + w + u * 0.025;
    }
  } else text('네 명이 한 캐릭터를 함께 움직여요', tx, y, u * 0.026, C.muted, 700, 'left');
  y += u * 0.075;
  const steps = vs
    ? ['폰 카메라로 QR을 찍어요', match === 'vs2' ? '팀 고르고 방향 2개 (세로+가로)' : '팀 고르고 방향 하나 고르기', `"지금 시작" 누르기 (${match === 'vs2' ? 4 : 8}명이면 자동)`]
    : ['QR을 찍고 내 방향 하나 고르기', '폰의 "지금 시작" (4명이면 자동)', '📳 내 방향일 때 폰을 흔들면 한 칸!'];
  steps.forEach((s, i) => {
    if (C.nature) {
      // 펜으로 두 번 돌려 그린 동그라미 + 같은 잉크색 숫자
      const cx = tx + u * 0.018, col = P[DIRS[i]].color;
      ctx.strokeStyle = col; ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(1.4, u * 0.0026); ctx.beginPath(); ctx.arc(cx, y, u * 0.018, -1.2, Math.PI * 2 - 1.5); ctx.stroke();
      ctx.lineWidth = Math.max(0.8, u * 0.0012); ctx.beginPath(); ctx.arc(cx + u * 0.0012, y - u * 0.001, u * 0.0205, -0.6, Math.PI * 1.4); ctx.stroke();
      text(String(i + 1), cx, y + 1, u * 0.024, col, 800);
    } else if (C.neon) {
      const cx = tx + u * 0.018, col = P[DIRS[i]].color;
      ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = u * 0.012;
      ctx.beginPath(); ctx.arc(cx, y, u * 0.017, 0, Math.PI * 2); ctx.lineWidth = Math.max(1.5, u * 0.0024); ctx.strokeStyle = col; ctx.stroke();
      text(String(i + 1), cx, y + 1, u * 0.021, col, 800);
      ctx.restore();
    } else {
      ctx.beginPath(); ctx.arc(tx + u * 0.018, y, u * 0.018, 0, Math.PI * 2); ctx.fillStyle = P[DIRS[i]].color; ctx.fill();
      if (C.print) { ctx.lineWidth = Math.max(1.5, u * 0.0025); ctx.strokeStyle = C.ink; ctx.stroke(); }
      text(String(i + 1), tx + u * 0.018, y + 1, u * 0.02, C.dirInk ? C.dirInk[DIRS[i]] : '#fff', 800);
    }
    const key = !vs && i === 2; // 핵심 규칙(흔들기)은 굵고 크게
    // 글꼴마다 폭이 달라서, 판 오른쪽 테두리를 넘으면 글자 크기를 줄여 맞춤
    let fs0 = u * (key ? 0.03 : 0.026);
    ctx.font = `${key ? 900 : 700} ${fs0}px ${FONT}`;
    const room = b.x + b.w - u * 0.05 - (tx + u * 0.05), tw = ctx.measureText(s).width;
    if (tw > room) fs0 *= room / tw;
    if (C.neon && s.startsWith('📳')) {
      const rest = s.replace(/^📳\s*/, ''), is = fs0 * 1.1;
      shakePhoneIcon(tx + u * 0.05 + is / 2, y, is, P[DIRS[i]].color);
      text(rest, tx + u * 0.05 + is + fs0 * 0.3, y, fs0, key ? P[DIRS[i]].color : C.ink, key ? 900 : 700, 'left');
    } else text(s, tx + u * 0.05, y, fs0, key ? P[DIRS[i]].color : C.ink, key ? 900 : 700, 'left');
    y += u * 0.06;
  });
  y += u * 0.02;
  const n = joinedCount(), total = slotTotal();
  if (vs) {
    // 팀마다 사람 수 + 방향 점 4개
    const per = match === 'vs2' ? 2 : 4;
    TEAM.forEach((T, ti) => {
      const x0 = tx + ti * u * 0.24, ppl = peopleCount(ti);
      text(`${T.name} ${ppl}/${per}`, x0, y, u * 0.028, ppl === per ? C.good : T.color, 800, 'left');
      DIRS.forEach((d, i) => {
        ctx.beginPath(); ctx.arc(x0 + u * 0.125 + i * u * 0.026, y, u * 0.009, 0, Math.PI * 2);
        ctx.fillStyle = allSlots[keyFor(ti, d)] ? T.color : C.track; ctx.fill();
      });
    });
  } else {
    text(`참가 ${n} / 4`, tx, y, u * 0.032, n === 4 ? C.good : C.ink, 800, 'left');
    // 방향 점 4개 (화살표로 어느 방향이 비었는지)
    DIRS.forEach((d, i) => {
      const cx = tx + u * 0.2 + i * u * 0.045;
      if (C.nature) {
        ctx.beginPath(); ctx.arc(cx, y, u * 0.018, 0, Math.PI * 2);
        if (slots[d]) { ctx.fillStyle = P[d].color + '33'; ctx.fill(); }
        ctx.lineWidth = Math.max(1, u * (slots[d] ? 0.0026 : 0.0014)); ctx.strokeStyle = slots[d] ? P[d].color : 'rgba(150,96,36,.6)'; ctx.stroke();
        inkArrow(P[d].arrow, cx, y, u * 0.026, slots[d] ? P[d].color : 'rgba(120,80,30,.55)');
      } else if (C.neon) {
        const col = P[d].color, on = !!slots[d];
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, y, u * 0.017, 0, Math.PI * 2);
        if (on) { ctx.fillStyle = col + '30'; ctx.fill(); ctx.shadowColor = col; ctx.shadowBlur = u * 0.014; }
        ctx.lineWidth = Math.max(1.2, u * (on ? 0.0026 : 0.0014)); ctx.strokeStyle = on ? col : col + '66'; ctx.stroke();
        arrowText(P[d].arrow, cx, y + 1, u * 0.02, on ? col : col + '88');
        ctx.restore();
      } else {
        ctx.beginPath(); ctx.arc(cx, y, u * 0.018, 0, Math.PI * 2);
        ctx.fillStyle = slots[d] ? P[d].color : C.track; ctx.fill();
        text(P[d].arrow, cx, y + 1, u * 0.02, slots[d] ? (C.dirInk ? C.dirInk[d] : '#fff') : P[d].color, 900);
      }
    });
  }
  y += u * 0.05;
  textBot('빈 자리는 ', ' 도우미가 대신 맡아요 · 혼자서도 OK!', tx, y, u * 0.019, C.ink, 600, 'left');
  y += u * 0.035;
  text(usingTunnel ? '화면을 한 번 클릭하면 효과음이 켜져요' : '⚠ Wi-Fi(http) 주소는 폰 흔들기가 안 돼요 · 화면 밀기만 가능',
    tx, y, u * 0.016, C.muted, 500, 'left');

  // 자리가 다 차면 카운트다운
  if (n === total) {
    if (!lobbyFullAt) lobbyFullAt = t;
    const left = 3 - Math.floor((t - lobbyFullAt) / 1000);
    text(`모두 모였어요! ${Math.max(left, 1)}초 후 시작`, W / 2, b.y + h - h * 0.07, u * 0.026, C.good, 800);
    if (t - lobbyFullAt > 3000) { lobbyFullAt = 0; startRun(); }
  } else lobbyFullAt = 0;
}
let lobbyFullAt = 0;

function drawCountdown(t) {
  const el = t - stateT;
  const u = L.u;
  dim(0.55);
  // 안내 줄: 기믹 + 아이템 (모두 패널 안에)
  const rows = [];
  if (vsOn()) rows.push({ icon: '⚔', str: `먼저 탈출한 팀이 1승! (${WIN_NEED}승 먼저)` });
  if (maze.holes && maze.holes.length) rows.push({ icon: '🕳', kind: 'hole', str: '블랙홀에 들어가면 화이트홀로 나와요' });
  if (maze.ice && maze.ice.size) rows.push({ icon: '🧊', kind: 'ice', str: '얼음 위에선 쭉 미끄러져요' });
  const itemRun = runMode === 'item';
  const rowH = u * 0.06;
  const topH = u * 0.3;
  const infoH = (rows.length ? rows.length * rowH + u * 0.02 : 0) + (itemRun ? u * 0.055 + itemKeys().length * rowH : 0);
  const pw = infoH ? u * 0.62 : u * 0.42;
  const b = panel(pw, topH + (infoH ? infoH + u * 0.045 : 0));
  text(`STAGE ${stageIdx + 1} · ${STAGES[stageIdx].name}`, W / 2, b.y + u * 0.06, u * 0.036, C.ink, 800);
  const STEP = countStep(), GO = STEP * 3; // 숫자 간격 (크림은 녹음 박자에 맞춰 조금 김)
  const n = 3 - Math.floor(el / STEP);
  const k = (el % STEP) / STEP;
  const label = n > 0 ? String(n) : '출발!';
  ctx.save();
  ctx.globalAlpha = n > 0 ? 1 - k * 0.6 : 1 - clamp((el - GO - GO_HOLD + 300) / 300, 0, 1); // 출발!은 잠깐 머물다 사라짐
  text(label, W / 2, b.y + u * 0.18, u * (n > 0 ? 0.15 - k * 0.03 : 0.09), n > 0 ? C.ink : C.good, 900);
  ctx.restore();
  if (infoH) {
    let y = b.y + topH;
    ctx.fillStyle = C.line; ctx.fillRect(b.x + u * 0.04, y - u * 0.01, pw - u * 0.08, Math.max(1, u * 0.002));
    const lx = b.x + u * 0.06;
    y += u * 0.025;
    for (const r of rows) {
      y += rowH / 2;
      // 블랙홀·얼음은 미로 속과 같은 그림으로
      if (r.kind === 'hole') drawBlackHole(lx + u * 0.02, y, u * 0.06, t, maze.holes[0].color);
      else if (r.kind === 'ice') iceIcon(lx + u * 0.02, y, u * 0.04);
      else emoji(r.icon, lx + u * 0.02, y, u * 0.032);
      text(r.str, lx + u * 0.06, y + 1, u * 0.026, C.ink, 800, 'left');
      y += rowH / 2;
    }
    if (itemRun) {
      if (rows.length) y += u * 0.02;
      text('🎁 길에서 살짝 벗어난 아이템, 들렀다 갈까?', lx, y + u * 0.025, u * 0.021, C.muted, 700, 'left');
      y += u * 0.055;
      for (const key of itemKeys()) {
        y += rowH / 2;
        itemBadge(key, lx + u * 0.02, y, u * 0.021);
        text(ITEM[key].desc, lx + u * 0.06, y + 1, u * 0.026, C.ink, 800, 'left');
        y += rowH / 2;
      }
    }
  }
  if (n !== lastBeep) {
    lastBeep = n;
    if (n === 3) voiceCount = playCountVoice();
    if (!voiceCount) sfx.beep(n <= 0);
  }
  if (el >= GO + GO_HOLD && state === 'countdown') { // '출발!' 뒤 잠깐 쉬었다가 시작 (목소리 '출발'이 끝날 때쯤)
    stageStart = now();
    queue = [];
    state = 'play'; stateT = now(); post('/phase', { phase: 'play' });
  }
}
const GO_HOLD = 700; // '출발!'이 뜬 뒤 실제로 움직일 수 있을 때까지 기다리는 시간(ms)
let lastBeep = null, voiceCount = false; // voiceCount: 이번 카운트다운은 목소리로 세는 중

function drawClear(t) {
  const el = t - stateT, u = L.u;
  if (el < MOVE_MS) return;
  dim(0.3);
  if (runMatch !== 'coop') {
    const b = panel(u * 0.7, u * 0.34), wi = stageWinners[stageWinners.length - 1];
    const done = Math.max(...score) >= WIN_NEED || stageIdx + 1 >= STAGES.length;
    if (wi == null) text('스테이지 건너뜀', W / 2, b.y + b.h * 0.26, u * 0.05, C.ink, 800);
    else text(`${TEAM[wi].name} 먼저 탈출! +1승`, W / 2, b.y + b.h * 0.26, u * 0.05, TEAM[wi].color, 900);
    text(fmt(stageTimes[stageTimes.length - 1]), W / 2, b.y + b.h * 0.48, u * 0.032, C.muted, 800);
    text(`${TEAM[0].name} ${score[0]} : ${score[1]} ${TEAM[1].name}`, W / 2, b.y + b.h * 0.68, u * 0.045, C.ink, 900);
    text(done ? '결과 보러 가는 중…' : '다음 스테이지 준비…', W / 2, b.y + b.h * 0.88, u * 0.02, C.muted, 600);
    if (el > 3200) nextStage();
    return;
  }
  const b = panel(u * 0.7, u * 0.3);
  text(stageIdx + 1 < STAGES.length ? '탈출 성공!' : '마지막 미로 탈출!', W / 2, b.y + b.h * 0.3, u * 0.05, C.ink, 800);
  text(fmt(stageTimes[stageTimes.length - 1]), W / 2, b.y + b.h * 0.62, u * 0.06, C.good, 800);
  text(stageIdx + 1 < STAGES.length ? '다음 스테이지 준비…' : '결과 보러 가는 중…', W / 2, b.y + b.h * 0.86, u * 0.02, C.muted, 600);
  if (el > 3200) nextStage();
}

function drawResult(t) {
  const el = t - stateT, u = L.u;
  dim(0.6);
  const w = Math.min(W * 0.8, u * 1.1), h = Math.min(H * 0.82, u * 0.8);
  const b = panel(w, h);
  if (runMatch !== 'coop') return drawVsResult(t, el, b, w, h);
  let y = b.y + h * 0.1;
  if (C.neon) {
    const title = runMode === 'item' ? '아이템전 탈출!' : '모든 미로 탈출!', fz = u * 0.05;
    ctx.font = `800 ${fz}px ${FONT}`; const tw = ctx.measureText(title).width, is = fz * 1.15, gap = fz * 0.45;
    text(title, W / 2, y, fz, C.ink, 800);
    partyIcon(W / 2 - tw / 2 - gap - is / 2, y, is);
    partyIcon(W / 2 + tw / 2 + gap + is / 2, y, is, true);
  } else text(runMode === 'item' ? '🎉 아이템전 탈출! 🎉' : '🎉 모든 미로 탈출! 🎉', W / 2, y, u * 0.05, C.ink, 800);
  const total = stageTimes.reduce((a, c) => a + c, 0);
  y += h * 0.13;
  text(fmt(total), W / 2, y, u * 0.075, C.good, 900);
  y += h * 0.08;
  let recLine = newRecord ? '★ 최고 기록! ★' : `최고 기록 ${fmt(bestTotal)}`;
  if (runMode === 'item') recLine += runItems.count
    ? `   ·   🎁 아이템 ${runItems.count}개로 ${(runItems.saved / 1000).toFixed(1)}초 단축`
    : '   ·   🎁 아이템을 하나도 안 먹었어요';
  text(recLine, W / 2, y, u * 0.022, newRecord ? C.record : C.muted, 800);

  // 스테이지별 기록
  y += h * 0.09;
  const colW = w * 0.24;
  stageTimes.forEach((s, i) => {
    const x = W / 2 + (i - (stageTimes.length - 1) / 2) * colW;
    text(`STAGE ${i + 1} · ${STAGES[i].name}`, x, y, u * 0.018, C.muted, 700);
    text(fmt(s), x, y + u * 0.035, u * 0.028, C.ink, 800);
  });

  // 기여도
  y += h * 0.17;
  text('네 방향이 함께 만든 기록', W / 2, y, u * 0.026, C.muted, 800);
  y += h * 0.07;
  const maxM = Math.max(1, ...DIRS.map(d => stats[d] ? stats[d].moves : 0));
  const barW = w * 0.5, rowH = h * 0.065;
  const k = easeOut(clamp(el / 1200, 0, 1));
  DIRS.forEach((d, i) => {
    const ry = y + i * rowH;
    const s = stats[d] || { moves: 0, bumps: 0 };
    if (C.nature) {
      const lx = W / 2 - barW / 2 - u * 0.02;
      ctx.font = `800 ${u * 0.025}px ${FONT}`; const lw = ctx.measureText(P[d].label).width;
      text(P[d].label, lx, ry, u * 0.025, P[d].color, 800, 'right');
      inkArrow(P[d].arrow, lx - lw - u * 0.02, ry, u * 0.028, P[d].color);
    } else text(`${P[d].arrow} ${P[d].label}`, W / 2 - barW / 2 - u * 0.02, ry, u * 0.025, P[d].color, 800, 'right');
    rr(W / 2 - barW / 2, ry - rowH * 0.28, barW, rowH * 0.56, rowH * 0.28); ctx.fillStyle = C.track; ctx.fill();
    if (s.moves > 0) { // 0칸은 막대 없음
      const bw = Math.max(rowH * 0.56, barW * (s.moves / maxM) * k);
      rr(W / 2 - barW / 2, ry - rowH * 0.28, bw, rowH * 0.56, rowH * 0.28); ctx.fillStyle = P[d].color; ctx.fill();
    }
    if (s.bot) textBot(`${s.moves}칸 · `, '', W / 2 + barW / 2 + u * 0.02, ry, u * 0.024, C.muted, 800, 'left');
    else text(`${s.moves}칸`, W / 2 + barW / 2 + u * 0.02, ry, u * 0.024, C.muted, 800, 'left');
  });

  // 다시 도전 안내는 처음부터 보이게 (4초 동안은 '잠시 후')
  if (el > 4000) {
    const a = 0.5 + 0.5 * Math.sin(t / 300);
    ctx.globalAlpha = 0.5 + a * 0.5;
    text('아무나 폰을 흔들면 다시 도전!', W / 2, b.y + h - h * 0.06, u * 0.03, C.ink, 800);
    ctx.globalAlpha = 1;
  } else text('잠시 후 폰을 흔들면 다시 도전할 수 있어요', W / 2, b.y + h - h * 0.06, u * 0.024, C.muted, 700);
}

// 대결 결과: 이긴 팀 + 점수 + 스테이지별 승리 팀 + 팀별 누가 얼마나 움직였나
function drawVsResult(t, el, b, w, h) {
  const u = L.u;
  const win = score[0] === score[1] ? null : score[0] > score[1] ? 0 : 1;
  let y = b.y + h * 0.1;
  if (win == null) text('🤝 무승부! 🤝', W / 2, y, u * 0.055, C.ink, 900);
  else text(`🏆 ${TEAM[win].name} 승리! 🏆`, W / 2, y, u * 0.06, TEAM[win].color, 900);
  y += h * 0.14;
  const big = u * 0.075;
  monoText(`${score[0]} : ${score[1]}`, W / 2, y, big, C.ink, 900, 'center');
  text(TEAM[0].name, W / 2 - big * 1.8, y, big * 0.55, TEAM[0].color, 900, 'right');
  text(TEAM[1].name, W / 2 + big * 1.8, y, big * 0.55, TEAM[1].color, 900, 'left');
  // 스테이지별
  y += h * 0.13;
  const colW = w * 0.26;
  stageTimes.forEach((s, i) => {
    const x = W / 2 + (i - (stageTimes.length - 1) / 2) * colW, wi = stageWinners[i];
    text(`STAGE ${i + 1} · ${STAGES[i].name}`, x, y, u * 0.018, C.muted, 700);
    text(wi == null ? '건너뜀' : `${TEAM[wi].name} 승 · ${fmt(s)}`, x, y + u * 0.035, u * 0.024, wi == null ? C.muted : TEAM[wi].color, 800);
  });
  // 팀별 이동 칸 수
  y += h * 0.16;
  text('팀마다 함께 만든 기록', W / 2, y, u * 0.026, C.muted, 800);
  y += h * 0.07;
  const k = easeOut(clamp(el / 1200, 0, 1));
  const half = w * 0.42, barW = half * 0.5, rowH = h * 0.06;
  TEAM.forEach((T, ti) => {
    const cx = W / 2 + (ti ? 1 : -1) * w * 0.22;
    const st = (ti === curTeam ? stats : teams[ti].stats) || {};
    const maxM = Math.max(1, ...DIRS.map(d => st[d] ? st[d].moves : 0));
    text(T.name, cx, y - rowH * 0.2, u * 0.024, T.color, 900);
    DIRS.forEach((d, i) => {
      const ry = y + rowH * (i + 0.8), s = st[d] || { moves: 0 };
      const bx = cx - barW / 2;
      if (C.nature) inkArrow(P[d].arrow, bx - u * 0.025, ry, u * 0.024, P[d].color);
      else text(P[d].arrow, bx - u * 0.015, ry, u * 0.022, P[d].color, 900, 'right');
      rr(bx, ry - rowH * 0.25, barW, rowH * 0.5, rowH * 0.25); ctx.fillStyle = C.track; ctx.fill();
      if (s.moves > 0) { rr(bx, ry - rowH * 0.25, Math.max(rowH * 0.5, barW * (s.moves / maxM) * k), rowH * 0.5, rowH * 0.25); ctx.fillStyle = T.color; ctx.fill(); }
      if (s.bot) textBot(`${s.moves}칸 `, '', bx + barW + u * 0.012, ry, u * 0.017, C.muted, 700, 'left');
      else text(`${s.moves}칸`, bx + barW + u * 0.012, ry, u * 0.017, C.muted, 700, 'left');
    });
  });
  if (el > 4000) {
    const a = 0.5 + 0.5 * Math.sin(t / 300);
    ctx.globalAlpha = 0.5 + a * 0.5;
    text('아무나 폰을 흔들면 다시 대결!  (Enter)', W / 2, b.y + h - h * 0.05, u * 0.022, C.ink, 700);
    ctx.globalAlpha = 1;
  }
}


function drawParticles() {
  for (const p of particles) {
    if (!pausedAt) { p.vy += L.u * 0.0006; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.006; }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = clamp(p.life, 0, 1); ctx.fillStyle = p.color;
    ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  particles = particles.filter(p => p.life > 0 && p.y < H + 50);
}

// ---------------- 루프 ----------------
let lastT = now();
// 한 장면에서 오류가 나도 다음 장면은 계속 그리도록 (오류 한 번에 화면이 멈추지 않게)
function frame(t) {
  try { frameBody(now()); } catch (e) { console.error(e); }
  requestAnimationFrame(frame);
}
function frameBody(t) {
  if (W < 2 || H < 2) { if (innerWidth > 1 && innerHeight > 1) layout(); return; } // 창 크기가 0이면(숨은 탭 등) 그리지 않고 기다림
  const dt = Math.min(50, t - lastT); lastT = t;
  const TI = teamIdx();
  for (const ti of TI) withTeam(ti, () => {
    for (const d of DIRS) {
      const c = cards[d];
      c.pulse = Math.max(0, c.pulse - dt / 250);
      c.shake = Math.max(0, c.shake - dt / 350);
      c.wrong = Math.max(0, c.wrong - dt / 1200);
      c.poked = Math.max(0, (c.poked || 0) - dt / 1800);
    }
    // 이동 처리 (애니메이션 중이면 대기열에서 하나씩)
    if (state === 'play' && char.hole && t >= char.hole.at) exitHole(t);
    if (state === 'play' && char.boost && t >= char.boost.next) boostStep(t);
    if (state === 'play' && queue.length && (!char.t0 || t - char.t0 >= (char.dur || MOVE_MS)) && !char.bump && !char.boost && !char.hole && !char.net && !isFrozenChar(char, t)) {
      stepChar(queue.shift());
    }
    if (state === 'play') updateBots(t);
  });
  // 전시용: 결과 화면에서 오래 방치되면 자리 비우고 처음으로
  if (state === 'result' && t - stateT > 45000 && t - lastActivity > 45000) { post('/reset'); toLobby(); }

  drawBackground(t);
  drawFrameCorners();
  for (const ti of teamIdx()) withTeam(ti, () => {
    if (vsOn()) drawTeamZone();
    const g = drawMaze(t);
    drawGimmicks(t, g);
    drawNetCell(t, g);
    drawItems(t, g);
    drawChar(t, g);
    drawNetTrap(t, g);
    drawPopups(t, g);
    if (vsOn() && state === 'play') drawTeamEffects(t, g);
    for (const d of DIRS) drawCard(d, t);
    if (vsOn()) drawTeamBadge(t);
    if (state === 'play') drawNetBanner(t);
  });
  if (state !== 'lobby' && state !== 'result') vsOn() ? drawVsHUD(t) : drawHUD(t);
  if (state === 'lobby') drawLobby(t);
  else if (state === 'countdown') drawCountdown(t);
  else if (state === 'clear') drawClear(t);
  else if (state === 'result') drawResult(t);
  drawParticles();
  drawScreenFrame();
  if (pausedAt) drawPause(performance.now());
  drawFitNote(performance.now()); // 안내는 실제 시간 기준
}

// 일시정지 화면: 화면을 살짝 덮고 가운데 판에 안내 (판·글자는 테마 그대로)
function drawPause(rt) {
  const u = L.u;
  dim(0.5);
  const b = panel(u * 0.46, u * 0.24, { topMid: false });
  const bw = u * 0.016, bh = u * 0.06, gx = u * 0.008, cy = b.y + u * 0.085;
  ctx.fillStyle = C.ink;
  rr(W / 2 - gx - bw, cy - bh / 2, bw, bh, bw * 0.3); ctx.fill();
  rr(W / 2 + gx, cy - bh / 2, bw, bh, bw * 0.3); ctx.fill();
  text('일시정지', W / 2, b.y + u * 0.155, u * 0.04, C.ink, 900);
  ctx.globalAlpha = 0.55 + 0.45 * Math.sin(rt / 400);
  text('P 또는 스페이스로 계속하기', W / 2, b.y + u * 0.205, u * 0.019, C.muted, 700);
  ctx.globalAlpha = 1;
}

// 비율·크기를 바꾸는 동안: 그림 상자 테두리(점선) + 가운데 안내 → 송출 화면에서 잘림 여부를 바로 확인
function drawFitNote(t) {
  if (!fitNote || t > fitNote.until) return;
  const a = clamp((fitNote.until - t) / 400, 0, 1);
  ctx.save(); ctx.globalAlpha = a;
  ctx.setLineDash([L.u * 0.02, L.u * 0.012]); ctx.lineWidth = Math.max(3, L.u * 0.006);
  ctx.strokeStyle = '#FFD23F'; ctx.strokeRect(2, 2, W - 4, H - 4); ctx.setLineDash([]);
  const s = L.u * 0.04;
  ctx.font = `700 ${s}px ${FONT}`;
  const bw = ctx.measureText(fitNote.text).width + s * 2, bh = s * 2;
  ctx.fillStyle = 'rgba(0,0,0,.75)'; rr(W / 2 - bw / 2, H / 2 - bh / 2, bw, bh, bh * 0.3); ctx.fill();
  text(fitNote.text, W / 2, H / 2, s, '#FFD23F', 700);
  ctx.restore();
}

themeReady = true;
layout();
loadStage(0);
connect();
setState('lobby');
requestAnimationFrame(frame);
