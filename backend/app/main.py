from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI(title="IT Support AI Bot")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Question(BaseModel):
    question: str

OLLAMA_URL = "http://localhost:11434/api/generate"

def ask_ai(prompt: str):
    response = requests.post(
        OLLAMA_URL,
        json={
            "model": "llama3:8b",
            "prompt": prompt,
            "stream": False
        },
        timeout=120
    )

    data = response.json()
    return data.get("response", str(data))


@app.post("/ask")
def ask(data: Question):
    prompt = f"""
You are an expert IT support engineer.
Give clear, simple and practical solutions.
Only answer IT related questions.

Problem: {data.question}
"""

    answer = ask_ai(prompt)
    return {"answer": answer}
