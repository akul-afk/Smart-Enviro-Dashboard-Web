# C4 Code Documentation - Web Backend

- **Name**: Web Backend Module
- **Description**: A REST API server that exposes the system's core functionality to the web frontend.
- **Location**: [web/backend/](file:///c:/Users/akulc/Desktop/Project%208th%20sem/Desktop%20app%20Smart%20Dashboard/web/backend)
- **Language**: Python (FastAPI)
- **Purpose**: Provides a bridge between the internal logic package and the Next.js web application.
- **Self-Contained**: Contains an internal `src/` folder and `datasets/` folder for independent deployment.

## Code Elements

### Main Application (main.py)

- **Description**: Configures the FastAPI app, sets up CORS, and mounts logical routers.
- **Key Endpoint Groups**:
    - `/api/auth`: Registration and Login.
    - `/api/user`: User-specific data (Home, Progress, XP).
    - `/api/biomes`: Biome and Lesson metadata.
    - `/api/lessons`: Full lesson content delivery.
    - `/api/quiz`: Question fetching and submission.
    - `/api/data`: Environmental stats, timeseries, and AI insights.
    - `/api/maps`: Choropleth map visualization.

### Endpoints (api/v1/endpoints/)
- `auth.py`: JWT-less simple auth for educational dashboard.
- `biomes.py`: Biome listing and progress hooks.
- `data.py`: CSV data serving and Gemini AI integration.
- `lessons.py`: Lesson content retrieval.
- `maps.py`: Serves Leaflet maps from frontend assets.
- `quiz.py`: Quiz logic.
- `user.py`: Aggregated dashboard stats.

## Dependencies

### Internal (Isolated in web/backend/src/)
- `core/`: Logging, background helpers, and constants.
- `database/`: Aiven PostgreSQL connection management.
- `domain/`: Business logic (XP Engine, Badge Engine, Data Service).
- `models/`: Pydantic validation models.

### External
- `fastapi`: Web framework.
- `uvicorn`: ASGI server.
- `pandas`: Data processing for CSV datasets.
- `google-generativeai`: Gemini 1.5 API client.

## Relationships
- **Web Frontend** -> makes HTTP requests to this backend.
- **Web Backend** -> calls `DataService` for domain logic.
- **Web Backend** -> reads from `datasets/` for environmental indicators.
