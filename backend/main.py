
from fastapi import FastAPI

app = FastAPI(
    title="SmartTaskAI API",
    description="Backend API for SmartTaskAI",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to SmartTaskAI API",
        "status": "success"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
