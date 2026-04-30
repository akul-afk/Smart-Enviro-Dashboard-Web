from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from src.domain.data_service import DataService

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    username: str
    email: str
    password: str

@router.post("/login")
def login(request: LoginRequest):
    result = DataService.login(request.email, request.password)
    if not result.get("success"):
        raise HTTPException(status_code=401, detail=result.get("error", "Login failed"))
    return result

@router.post("/register")
def register(request: RegisterRequest):
    result = DataService.register(request.username, request.email, request.password)
    if not result.get("success"):
        raise HTTPException(status_code=400, detail=result.get("error", "Registration failed"))
    return result
