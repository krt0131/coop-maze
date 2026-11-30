#!/bin/bash
# 게임실행.command(맥)가 처음에 부르는 준비 스크립트 (윈도우의 setup.ps1과 같은 역할)
# 1) Node.js 없으면 Homebrew로 설치 (Homebrew도 없으면 nodejs.org 안내)
# 2) tools/cloudflared 없으면 Cloudflare 공식 배포처에서 받기 (실패해도 같은 Wi-Fi 방식으로는 실행 가능)
TOOLS="$(cd "$(dirname "$0")" && pwd)"
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"

# ---------- 1) Node.js ----------
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js가 없어서 설치할게요. (1~2분)"
  if command -v brew >/dev/null 2>&1; then
    brew install node
  fi
  if ! command -v node >/dev/null 2>&1; then
    echo ""
    echo "Node.js 자동 설치에 실패했어요."
    echo "https://nodejs.org 에서 LTS 버전(.pkg)을 설치한 뒤 게임실행.command를 다시 실행해 주세요."
    open "https://nodejs.org" 2>/dev/null || xdg-open "https://nodejs.org" 2>/dev/null
    exit 1
  fi
  echo "Node.js 설치 완료!"
fi

# ---------- 2) 인터넷 터널 프로그램 ----------
EXE="$TOOLS/cloudflared"
if [ ! -x "$EXE" ]; then
  echo "인터넷 터널 프로그램(cloudflared)을 받는 중... (처음 한 번만, 약 40MB)"
  OS="$(uname -s)"; ARCH="$(uname -m)"
  case "$ARCH" in arm64|aarch64) A=arm64 ;; x86_64|amd64) A=amd64 ;; *) A=386 ;; esac
  BASE="https://github.com/cloudflare/cloudflared/releases/latest/download"
  TMP="$(mktemp -d)"
  ok=0
  if [ "$OS" = "Darwin" ]; then
    # 맥은 압축(.tgz)으로 배포됨
    if curl -fL --retry 2 -o "$TMP/cf.tgz" "$BASE/cloudflared-darwin-$A.tgz" && tar -xzf "$TMP/cf.tgz" -C "$TMP" && [ -f "$TMP/cloudflared" ]; then
      mv -f "$TMP/cloudflared" "$EXE" && ok=1
    fi
  else
    curl -fL --retry 2 -o "$TMP/cloudflared" "$BASE/cloudflared-linux-$A" && mv -f "$TMP/cloudflared" "$EXE" && ok=1
  fi
  rm -rf "$TMP"
  if [ "$ok" = 1 ]; then
    chmod +x "$EXE"
    # 맥 보안(격리 표시)이 붙어 있으면 실행이 막히므로 제거
    xattr -d com.apple.quarantine "$EXE" 2>/dev/null
    echo "받기 완료! 같은 Wi-Fi가 아니어도(LTE/5G) 접속할 수 있어요."
  else
    echo "터널 프로그램을 받지 못했어요 (인터넷 확인). 폰을 이 컴퓨터와 같은 Wi-Fi에 연결하면 그대로 플레이할 수 있어요."
  fi
fi
exit 0
