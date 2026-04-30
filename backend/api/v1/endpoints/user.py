from typing import List
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from src.database.db_connection import get_db
from src.domain.data_service import DataService

router = APIRouter()

class UserStats(BaseModel):
    username: str
    total_xp: int
    current_level: int
    streak_days: int

class QuizSubmission(BaseModel):
    user_id: int
    action_type: str
    xp_earned: int
    difficulty: str
    source_ref_id: str

@router.get("/{username}", response_model=UserStats)
def get_user_stats(username: str):
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT username, total_xp, current_level, streak_days FROM users WHERE username = %s", (username,))
    user = cur.fetchone()
    cur.close()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "username": user[0],
        "total_xp": user[1],
        "current_level": user[2],
        "streak_days": user[3]
    }

@router.get("/{user_id}/home")
def get_home_data(user_id: int):
    data = DataService.get_home_data(user_id)
    if not data or data.get("stats") is None:
        raise HTTPException(status_code=404, detail="User home data not found")
    return data

@router.get("/{user_id}/progress")
def get_progress_data(user_id: int):
    data = DataService.get_progress_data(user_id)
    if not data or data.get("stats") is None:
        raise HTTPException(status_code=404, detail="User progress data not found")
    return data

@router.get("/{user_id}/biome_progress")
def get_biome_progress(user_id: int):
    return DataService.get_biome_progress(user_id)

@router.get("/{user_id}/simulator")
def get_simulator_stats(user_id: int):
    return DataService.get_simulator_stats(user_id)

@router.post("/award_xp")
def award_xp(submission: QuizSubmission):
    try:
        DataService.award_xp(
            user_id=submission.user_id,
            action_type=submission.action_type,
            xp_earned=submission.xp_earned,
            difficulty=submission.difficulty,
            source_ref_id=submission.source_ref_id
        )
        return {"status": "success", "message": f"Awarded {submission.xp_earned} XP"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
