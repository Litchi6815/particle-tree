#!/bin/bash
# 双击启动粒子树。关闭这个终端窗口即停止。
cd "$(dirname "$0")" || exit 1

has_python() {
  local py; py="$(command -v python3)" || return 1
  # /usr/bin/python3 只是个占位，没装开发者工具时会弹安装窗口
  [ "$py" != "/usr/bin/python3" ] || xcode-select -p >/dev/null 2>&1
}

if has_python; then
  PORT=8000
  while lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; do PORT=$((PORT + 1)); done
  echo ""
  echo "  粒子树已启动：http://localhost:$PORT/"
  echo "  关闭这个窗口即停止。"
  echo ""
  (sleep 1; open "http://localhost:$PORT/") &
  exec python3 -m http.server "$PORT" --bind 127.0.0.1
else
  # 没有 Python：直接打开单文件页面，优先用 Chrome（摄像头更稳）
  if open -Ra "Google Chrome" 2>/dev/null; then open -a "Google Chrome" index.html; else open index.html; fi
fi
