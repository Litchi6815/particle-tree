#!/bin/bash
cd "$(dirname "$0")" || exit 1
PORT=8000
(sleep 1; xdg-open "http://localhost:$PORT/" >/dev/null 2>&1) &
exec python3 -m http.server "$PORT" --bind 127.0.0.1
