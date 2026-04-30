# C4 Component Documentation - Web Application

This document maps the logical components within the web frontend and backend.

## Web Backend Components (FastAPI)

### 1. Auth Controller
- **Description**: Manages user registration and login sessions.
- **Methods**: `login()`, `register()`.

### 2. Dashboard Service
- **Description**: Aggregates data from multiple database tables to provide a "Home" view for the user.
- **Methods**: `get_home_data()`, `get_progress_data()`.

### 3. Gamification Engine (Internal)
- **Description**: Logic for awarding XP and checking badge requirements.
- **Integration**: Uses the internal `src/domain/xp_engine.py` and `src/domain/badge_engine.py`.

### 4. Insight Generator
- **Description**: Interfaces with Gemini AI to provide dynamic feedback on user performance and environmental trends.

## Web Frontend Components (React/Next.js)

### 1. Dashboard View
- **Description**: The main entry point displaying the user's current status and quick actions.

### 2. Biome Explorer
- **Description**: Dynamic routing to educational content based on the selected biome.

### 3. Data Visualization Suite
- **Description**: Uses Recharts to display historical environmental trends fetched from the API.

### 4. User Context Provider
- **Description**: React Context for managing global authentication and profile state.

## Component Diagram

```mermaid
C4Component
    title Component Diagram for EcoSmart EDU Web App

    Container_Boundary(api, "Web API (FastAPI)") {
        Component(auth, "Auth Controller", "FastAPI/Pydantic", "Handles user sessions.")
        Component(dash, "Dashboard Service", "Python", "Aggregates stats and progress.")
        Component(game, "Gamification Engine", "Internal src/domain", "Calculates XP and unlocks badges.")
        Component(insight, "AI Insight Service", "Gemini API", "Generates educational insights.")
    }

    Container_Boundary(web, "Web Frontend (Next.js)") {
        Component(router, "App Router", "Next.js", "Handles navigation and page structure.")
        Component(context, "User Context", "React Context", "Shared authentication state.")
        Component(charts, "Visuals", "Recharts", "Interactive data charts.")
    }

    Rel(router, auth, "Auth Requests", "HTTPS/JSON")
    Rel(router, dash, "Data Requests", "HTTPS/JSON")
    Rel(dash, game, "Triggers XP/Badges", "Internal Call")
    Rel(dash, insight, "Requests Insights", "Internal Call")
```
