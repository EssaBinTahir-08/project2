#!/usr/bin/env bash
set -euo pipefail

# start-backend.sh
# Starts FastAPI (uvicorn) and Streamlit using the project's venv at ./venv311

BASE_DIR="$(cd "$(dirname "$0")" && pwd)"
VENV_PY="$BASE_DIR/venv311/bin/python"
APP_DIR="$BASE_DIR/Crypred1"
FASTAPI_LOG="/tmp/fastapi.log"
STREAMLIT_LOG="/tmp/streamlit.log"
FASTAPI_PID="/tmp/fastapi.pid"
STREAMLIT_PID="/tmp/streamlit.pid"

cd "$APP_DIR"

# Start FastAPI if not already running
if [ -f "$FASTAPI_PID" ] && kill -0 "$(cat "$FASTAPI_PID")" 2>/dev/null; then
  echo "FastAPI already running (pid $(cat $FASTAPI_PID))"
else
  nohup "$VENV_PY" -m uvicorn api:app --host 127.0.0.1 --port 8000 --reload > "$FASTAPI_LOG" 2>&1 &
  echo $! > "$FASTAPI_PID"
  echo "Started FastAPI (pid $(cat $FASTAPI_PID))"
fi

# Start Streamlit if not already running
if [ -f "$STREAMLIT_PID" ] && kill -0 "$(cat "$STREAMLIT_PID")" 2>/dev/null; then
  echo "Streamlit already running (pid $(cat $STREAMLIT_PID))"
else
  nohup "$VENV_PY" -m streamlit run app.py --server.port 8501 --server.address 127.0.0.1 > "$STREAMLIT_LOG" 2>&1 &
  echo $! > "$STREAMLIT_PID"
  echo "Started Streamlit (pid $(cat $STREAMLIT_PID))"
fi

echo "Done. FastAPI -> http://127.0.0.1:8000 | Streamlit -> http://127.0.0.1:8501"