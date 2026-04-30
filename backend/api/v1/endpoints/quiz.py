from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from src.domain.quiz_service import QuizService

router = APIRouter()

class QuizSubmitRequest(BaseModel):
    user_id: int
    correct: int
    total: int
    mode: str
    time_secs: int

@router.get("/questions")
def get_quiz_questions(mode: str = "mixed"):
    questions = QuizService.fetch_questions(mode)
    if not questions:
        raise HTTPException(status_code=404, detail="No questions found for this mode")
    return questions

@router.post("/submit")
def submit_quiz_session(request: QuizSubmitRequest):
    result = QuizService.submit_session(
        request.user_id, request.correct, request.total,
        request.mode, request.time_secs
    )
    return result
