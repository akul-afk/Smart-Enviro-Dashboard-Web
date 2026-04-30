# C4 Container Documentation - Web Application

This document describes the technical containers specifically involved in the **EcoSmart EDU Web sub-system**.

## Containers

### 1. Web Frontend (Next.js)
- **Description**: The user-facing web application.
- **Technology**: React, Next.js, Framer Motion, Lucide Icons, Recharts.
- **Deployment**: Static site hosting (e.g., Vercel) or Node.js server.
- **Responsibilities**: Renders the dashboard, handles animations, manages client-side state, and communicates with the Backend API.

### 2. Web Backend (FastAPI)
- **Description**: The logic layer for the web application.
- **Technology**: Python, FastAPI, Uvicorn, Pydantic, Pandas.
- **Deployment**: Containerized app (Docker) or Cloud VPS.
- **Self-Contained**: Contains an internal `src` package and local `datasets` directory, allowing standalone deployment of the `web/` folder.
- **Responsibilities**: Exposes REST endpoints, orchestrates gamification logic, processes CSV datasets, and integrates with Gemini AI.

### 3. Database (PostgreSQL)
- **Description**: Shared data store hosted on Aiven.
- **Technology**: PostgreSQL 15+.
- **Responsibilities**: Persistent storage for users, progress, biomes, and environmental stats.

## Container Diagram

```mermaid
C4Container
    title Container Diagram for EcoSmart EDU Web App

    Person(user, "Web Learner", "A student learning about the environment.")

    System_Boundary(web_boundary, "Web System (Self-Contained)") {
        Container(frontend, "Web Frontend", "Next.js/React", "Modern dashboard with high-fidelity animations.")
        Container(backend, "Web API", "FastAPI", "High-performance Python REST API with internal logic and datasets.")
        ContainerDb(db, "Database", "PostgreSQL", "Stores user profiles, lessons, and XP logs.")
    }

    System_Ext(gemini, "Gemini AI", "External AI service for insights.")
    System_Ext(datasets, "CSV Datasets", "Local World Bank data files.")

    Rel(user, frontend, "Interacts with", "HTTPS/Browser")
    Rel(frontend, backend, "Makes API calls", "HTTPS/JSON")
    Rel(backend, db, "Reads/Writes", "TCP/SQL")
    Rel(backend, gemini, "Generates Insights", "HTTPS/JSON")
    Rel(backend, datasets, "Ingests Data", "FileSystem/CSV")
```
