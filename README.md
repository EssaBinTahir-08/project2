# Crypto Prediction Platform (Full Stack)

This repository contains the complete source code for the Crypto Prediction Platform, including a React frontend and a Python FastAPI backend with AI inference capabilities.

## Project Structure

- `cyber-alpha-trade-main/`: **Frontend** (React, TypeScript, Vite, Tailwind CSS)
- `Crypred1/`: **Backend** (Python, FastAPI, TensorFlow/Keras)

---

## Prerequisites

Before running the project, create sure you have the following installed:

1.  **Node.js & npm** (v18 or higher) - [Download Here](https://nodejs.org/)
2.  **Python** (v3.10 or v3.11) - [Download Here](https://www.python.org/)
3.  **Git** - [Download Here](https://git-scm.com/)

---

## 🚀 Setup Instructions

### 1. Backend Setup (AI API)

The backend handles price predictions, sentiment analysis, and historical data fetching.

**Step 1: Navigate to the backend directory**
```bash
cd Crypred1
```

**Step 2: Create a virtual environment**
```bash
# Windows
python -m venv venv

# Mac/Linux
python3 -m venv venv
```

**Step 3: Activate the virtual environment**
```bash
# Windows
.\venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

**Step 4: Install Dependencies**
```bash
pip install -r requirements.txt
```

**Step 5: Start the API Server**
```bash
# Run the start script
./start-backend.sh

# OR run manually with uvicorn
uvicorn Crypred1.api:app --reload --host 0.0.0.0 --port 8000
```
*The backend will start running at `http://localhost:8000`*

---

## 💻 Frontend Setup (Dashboard)

The frontend is a modern React application that displays the dashboard and charts.

**Step 1: Open a NEW terminal and navigate to the frontend directory**
```bash
cd cyber-alpha-trade-main
```

**Step 2: Install Dependencies**
```bash
npm install
```

**Step 3: Start the Development Server**
```bash
npm run dev
```

**Step 4: View in Browser**
Open [http://localhost:5173](http://localhost:5173) (or the URL shown in your terminal).

---

## 🛠 Features

- **Live Price Feed**: Real-time crypto prices and 24h history.
- **AI Predictions**: Price predictions for the next 24 hours.
- **Sentiment Analysis**: Market sentiment derived from AI confidence and trends.
- **Comparison Tool**: Compare normalized performance of multiple coins side-by-side.
- **Dark/Light Mode**: Toggle between Cyber Dark and Clean Tech Light themes.
- **Profile Persistence**: User settings are saved locally.

## Troubleshooting

- **Backend not connecting?** Ensure the backend is running on port 8000. Check `src/api/client.ts` in the frontend to verify the `API_URL`.
- **"Module not found" in Python?** Make sure you activated the virtual environment before running the server.
