import sys
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Ensure the local directory is in the path so we can import from 'src' and 'api'
# When deploying ONLY the web/backend folder, this is the root.
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
if CURRENT_DIR not in sys.path:
    sys.path.append(CURRENT_DIR)

# Load environment variables from .env
load_dotenv(os.path.join(CURRENT_DIR, ".env"))

from api.v1.endpoints import auth, user, biomes, quiz, data, maps, lessons

app = FastAPI(title="Smart Environmental Dashboard API", version="2.0.0")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the actual origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Mount Routers ---
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(user.router, prefix="/api/user", tags=["user"])
app.include_router(biomes.router, prefix="/api/biomes", tags=["biomes"])
app.include_router(lessons.router, prefix="/api/lessons", tags=["lessons"])
app.include_router(quiz.router, prefix="/api/quiz", tags=["quiz"])
app.include_router(data.router, prefix="/api/data", tags=["data"])
app.include_router(maps.router, prefix="/api/maps", tags=["maps"])

@app.get("/")
def read_root():
    return {
        "message": "Welcome to the Smart Environmental Dashboard API",
        "version": "2.0.0",
        "status": "online"
    }

@app.get("/api/health")
def health_check():
    """Phase 6: Deployment health check."""
    return {"status": "healthy", "service": "fastapi-backend"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
