#!/bin/bash
# 게임 서버 + 인터넷 터널만 골라서 종료 (맥/리눅스, 윈도우의 stop.ps1과 같은 역할)
PORT="${1:-3000}"
TOOLS="$(cd "$(dirname "$0")" && pwd)"
stopped=0

# 1) 게임 포트를 쓰고 있는 node server.js
for pid in $(lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN 2>/dev/null); do
  cmd="$(ps -o command= -p "$pid" 2>/dev/null)"
  if echo "$cmd" | grep -q "node" && echo "$cmd" | grep -q "server\.js"; then
    kill "$pid" 2>/dev/null && echo "게임 서버를 껐어요 (pid $pid)" && stopped=$((stopped + 1))
  else
    echo "$PORT 번 포트를 다른 프로그램이 쓰고 있어서 건드리지 않았어요: $cmd"
  fi
done

# 2) 이 폴더 tools 안의 cloudflared (터널)
for pid in $(pgrep -f "$TOOLS/cloudflared" 2>/dev/null); do
  kill "$pid" 2>/dev/null && echo "인터넷 터널을 껐어요 (pid $pid)" && stopped=$((stopped + 1))
done

if [ "$stopped" -eq 0 ]; then echo "켜져 있는 게임 서버가 없어요. (이미 꺼져 있음)"
else echo ""; echo "종료 완료! 브라우저의 게임 탭은 닫아도 돼요."; fi
