#!/usr/bin/env bash
set -euo pipefail

# stop-backend.sh
# Stops FastAPI and Streamlit started by start-backend.sh

FASTAPI_PID="/tmp/fastapi.pid"
STREAMLIT_PID="/tmp/streamlit.pid"

if [ -f "$FASTAPI_PID" ]; then
  pid=$(cat "$FASTAPI_PID")
  if kill "$pid" 2>/dev/null; then
    echo "Stopped FastAPI (pid $pid)"
  else
    echo "Failed to stop FastAPI (pid $pid) or it is already exited"
  fi
  rm -f "$FASTAPI_PID"
else
  echo "FastAPI pid not found at $FASTAPI_PID"
fi

if [ -f "$STREAMLIT_PID" ]; then
  pid=$(cat "$STREAMLIT_PID")
  if kill "$pid" 2>/dev/null; then
    echo "Stopped Streamlit (pid $pid)"
  else
    echo "Failed to stop Streamlit (pid $pid) or it is already exited"
  fi
  rm -f "$STREAMLIT_PID"
else
  echo "Streamlit pid not found at $STREAMLIT_PID"
fi

echo "Logs available at /tmp/fastapi.log and /tmp/streamlit.log"