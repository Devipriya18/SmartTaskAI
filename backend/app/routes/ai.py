from fastapi import APIRouter
from pydantic import BaseModel
from ai_engine import analyze_task

router = APIRouter(prefix="/ai", tags=["AI"])


class TaskInput(BaseModel):
    user_input: str


@router.post("/analyze")
def analyze_task_api(data: TaskInput):
    result = analyze_task(data.user_input)
    return result