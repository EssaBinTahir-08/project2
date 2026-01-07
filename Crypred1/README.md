# Crypred1 — Run instructions

This project contains two local servers used during development:

- FastAPI backend (provides `/api/predict/eth`) — runs on http://127.0.0.1:8000
- Streamlit dashboard (visual UI) — runs on http://127.0.0.1:8501

A virtual environment with compatible Python is expected at `./venv311` (created during setup).

Quick start

1. Ensure the venv exists (created earlier by the setup script in this session). If you need to recreate it:

   ```bash
   # from project root (/path/to/Crypred1)
   /opt/homebrew/bin/python3.11 -m venv ./venv311
   ./venv311/bin/python -m pip install --upgrade pip setuptools wheel
   ./venv311/bin/python -m pip install -r Crypred1/requirements.txt
   ```

2. Start both backend services (FastAPI + Streamlit):

   ```bash
   ./start-backend.sh
   ```

3. Stop the services:

   ```bash
   ./stop-backend.sh
   ```

Logs

- FastAPI logs: `/tmp/fastapi.log`
- Streamlit logs: `/tmp/streamlit.log`

Notes

- The helper scripts use the venv at `./venv311`. If you created your venv elsewhere, edit the scripts to point to your Python binary.
- The frontend (the Vite app in `cyber-alpha-trade-main`) expects the API at `http://localhost:8000`.
- If you prefer not to start Streamlit, you can start only FastAPI by running the `uvicorn` command shown in the scripts.

Troubleshooting

- If ports are in use, find processes with `lsof -i :8000` or `lsof -i :8501` and kill them.
- To view live logs:

  ```bash
  tail -f /tmp/fastapi.log /tmp/streamlit.log
  ```

Contact

If you want, I can add a `Makefile` or npm script that coordinates starting both frontend and backend together.