from fastapi import FastAPI
from pydantic import BaseModel
from backend.internet import search_web
import ollama

conversation = []

from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()
conversation = []
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "message": "Welcome to Zynex AI 🚀"
    }


@app.post("/chat")
def chat(request: ChatRequest):

    conversation.append({

        "role":"user",

        "content":request.message

    })

    response = ollama.chat(

        model="llama3.2",

        messages=conversation

    )

    reply=response["message"]["content"]

    conversation.append({

        "role":"assistant",

        "content":reply

    })

    return{

        "reply":reply

    }