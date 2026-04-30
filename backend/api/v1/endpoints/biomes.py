from typing import List, Optional
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from src.database.db_connection import get_db
from src.domain.data_service import DataService

router = APIRouter()

class Biome(BaseModel):
    id: int
    name: str
    slug: str
    short_description: str
    theme_color: str
    icon_name: str
    difficulty_level: str
    estimated_minutes: int

@router.get("/", response_model=List[Biome])
def list_biomes():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT id, name, slug, short_description, theme_color, icon_name, difficulty_level, estimated_minutes FROM biomes")
    biomes = cur.fetchall()
    cur.close()
    
    return [
        {
            "id": b[0],
            "name": b[1],
            "slug": b[2],
            "short_description": b[3],
            "theme_color": b[4],
            "icon_name": b[5],
            "difficulty_level": b[6],
            "estimated_minutes": b[7]
        } for b in biomes
    ]

@router.get("/{biome_slug}/lessons")
def get_lessons_by_biome(biome_slug: str, user_id: Optional[int] = Query(None)):
    return DataService.get_lessons_by_biome(biome_slug, user_id)

