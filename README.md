# AI-Powered IT Support Assistant 

An intelligent AI chatbot for IT troubleshooting built with FastAPI, React, and local LLM integration using Ollama & Llama 3.

---

##  Features

- AI-powered IT troubleshooting chatbot
- Real-time responses
- Local LLM inference (Llama 3)
- FastAPI backend
- React frontend
- Clean full-stack architecture

---

##  Tech Stack

### Backend
- Python
- FastAPI
- Ollama
- Llama 3

### Frontend
- React (Vite)
- Axios

---

##  System Architecture

User → React Frontend → FastAPI Backend → Ollama API → Llama 3

---

##  Setup Instructions

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload

Backend runs at:
http://127.0.0.1:8000

### Frontend
```bash
cd frontend
npm install
npm run dev

Frontend runs at:
http://localhost:5173

