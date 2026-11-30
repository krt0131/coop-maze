#!/bin/bash
# 맥에서 더블클릭으로 실행 (윈도우는 게임실행.bat)
cd "$(dirname "$0")" || exit 1
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
# 처음 실행이면 Node.js / 인터넷 터널 프로그램을 자동으로 준비
if ! bash tools/setup.sh; then
  read -r -p "엔터를 누르면 창이 닫혀요..." _
  exit 1
fi
# 서버가 뜰 시간을 조금 준 뒤 브라우저 열기
(sleep 1.5; open "http://localhost:3000" 2>/dev/null || xdg-open "http://localhost:3000" 2>/dev/null) &
node server.js
echo ""
read -r -p "서버가 꺼졌어요. 엔터를 누르면 창이 닫혀요..." _
