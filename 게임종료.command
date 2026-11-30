#!/bin/bash
# 맥에서 더블클릭으로 게임 서버 + 터널 종료 (윈도우는 게임종료.bat)
cd "$(dirname "$0")" || exit 1
bash tools/stop.sh
echo ""
read -r -p "엔터를 누르면 창이 닫혀요..." _
