from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException

from app.database import check_database_connection
from app.routes.tasks import router as tasks_router
from app.routes.ai import router as ai_router

app = FastAPI(
    title="SmartTaskAI API",
    description="Backend API for SmartTaskAI",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to SmartTaskAI API",
        "status": "success"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.get("/api/db-check")
def database_check():
    try:
        check_database_connection()
        return {
            "status": "success",
            "message": "Local MongoDB connected successfully"
        }
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="MongoDB connection failed"
        )


app.include_router(
    tasks_router,
    prefix="/api/tasks",
    tags=["Tasks"]
)
app.include_router(ai_router, prefix="/api")