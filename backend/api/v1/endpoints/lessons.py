from typing import Optional
from fastapi import APIRouter, HTTPException, Query
from src.domain.data_service import DataService

router = APIRouter()

@router.get("/{lesson_slug}")
def get_lesson_by_slug(lesson_slug: str):
    """Fetch a single lesson by its slug."""
    lesson = DataService.get_lesson_by_slug(lesson_slug)
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson

@router.post("/complete")
def complete_lesson(request: dict):
    """Mark a lesson as completed for a user."""
    user_id = request.get("user_id")
    lesson_id = request.get("lesson_id")
    if not user_id or not lesson_id:
        raise HTTPException(status_code=400, detail="Missing user_id or lesson_id")
    
    DataService.complete_lesson(user_id, lesson_id)
    return {"status": "success", "message": "Lesson completion recorded"}
