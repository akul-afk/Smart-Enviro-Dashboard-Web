# 🌐 EcoSmart EDU — Web Application

> **Edition:** Self-Contained Web Deployment  
> **Stack:** Next.js 16 (App Router) + FastAPI + PostgreSQL (Aiven)  
> **Design System:** Eco-Brutalist / Neo-Brutalist  
> **Status:** Production-Ready ✅

The **EcoSmart EDU Web Application** is a fully self-contained, independently deployable environmental education platform. This `web/` directory contains everything required to run the complete application — no dependencies on the parent desktop project.

---

## 📦 Self-Containment Guarantee

This web application is **fully isolated** and can be deployed from the `web/` folder alone:

| Component | Location | Status |
|-----------|----------|--------|
| FastAPI Backend | `backend/` | ✅ Self-contained |
| Next.js Frontend | `frontend/` | ✅ Self-contained |
| CSV Datasets | `backend/datasets/` | ✅ Bundled |
| Map Assets | `frontend/public/maps/` | ✅ Bundled |
| Environment Config | `backend/.env` | ✅ Included |
| API Documentation | `docs/` | ✅ Complete |

> [!IMPORTANT]
> The `web/` folder has **zero imports** from the parent desktop application.
> All domain logic, database connectors, and static assets are duplicated locally.

---

## 🏗 System Architecture

```
web/
├── backend/                    # Python FastAPI REST API
│   ├── main.py                 # Application entrypoint
│   ├── requirements.txt        # Python dependencies
│   ├── .env                    # Database & API key configuration
│   ├── datasets/               # World Bank CSV data files
│   │   ├── co2_per_capita.csv
│   │   ├── renewable_energy_share.csv
│   │   ├── forest_area_percent.csv
│   │   └── pm25_air_pollution.csv
│   ├── api/
│   │   └── v1/endpoints/       # REST endpoint handlers
│   │       ├── auth.py         # Login / Register
│   │       ├── biomes.py       # Biome listing & lessons
│   │       ├── lessons.py      # Individual lesson content
│   │       ├── quiz.py         # Quiz questions & submission
│   │       ├── data.py         # Environmental data & AI insights
│   │       ├── maps.py         # Choropleth map serving
│   │       └── user.py         # Profile, XP, badges
│   └── src/
│       ├── core/               # Logger, constants, helpers
│       ├── database/           # PostgreSQL connection (Aiven)
│       ├── domain/             # Business logic services
│       │   ├── data_service.py       # Central data layer
│       │   ├── dataset_loader.py     # CSV → DB ingestion
│       │   ├── timeseries_loader.py  # Historical trend data
│       │   ├── quiz_service.py       # Quiz engine
│       │   ├── lesson_manager.py     # Lesson CRUD
│       │   ├── xp_engine.py          # XP calculation
│       │   ├── badge_engine.py       # Achievement logic
│       │   ├── gemini_client.py      # Google AI integration
│       │   └── ...                   # Other engines
│       └── models/             # Pydantic/DB schema models
│
├── frontend/                   # Next.js React application
│   ├── package.json            # Node.js dependencies
│   ├── next.config.ts          # Next.js configuration
│   ├── public/
│   │   └── maps/               # Pre-generated Leaflet maps
│   └── src/
│       ├── app/                # Next.js App Router pages
│       │   ├── page.jsx              # Dashboard home
│       │   ├── start/                # Landing page
│       │   ├── login/                # Auth page
│       │   ├── biomes/               # Biome explorer
│       │   │   └── [slug]/           # Dynamic biome routes
│       │   │       └── [lesson_slug]/ # Lesson detail view
│       │   ├── data/                 # Data Explorer module
│       │   ├── quiz/                 # Quiz Center
│       │   ├── phenomena/            # Climate simulations
│       │   └── demo/                 # Demo mode
│       ├── context/            # React Context providers
│       ├── features/           # Feature-specific components
│       │   ├── biomes/         # Biome registry & cards
│       │   ├── explorer/       # Data explorer components
│       │   └── quiz/           # Quiz components
│       ├── shared/             # Shared UI components
│       │   └── components/     # Charts, layouts, etc.
│       └── lib/                # Utility functions
│
├── docs/                       # Architecture documentation
│   ├── API_REFERENCE.md        # Complete endpoint reference
│   ├── c4-context.md           # C4 Level 1: System Context
│   ├── c4-container.md         # C4 Level 2: Containers
│   ├── c4-component.md         # C4 Level 3: Components
│   ├── c4-code-backend.md      # C4 Level 4: Backend Code
│   └── c4-code-frontend.md     # C4 Level 4: Frontend Code
│
└── README.md                   # This file
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| **Python** | 3.11+ | Backend runtime |
| **Node.js** | 20.x+ | Frontend runtime |
| **npm** | 10.x+ | Package management |

> [!NOTE]
> The PostgreSQL database is hosted on **Aiven Cloud** — no local database setup required.
> Credentials are pre-configured in `backend/.env`.

### Step 1 — Start the Backend API

```bash
cd web/backend

# (Optional) Create a virtual environment
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/macOS: source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Launch the API server
python main.py
# → Running on http://0.0.0.0:8000
```

### Step 2 — Start the Frontend Dashboard

```bash
cd web/frontend

# Install dependencies
npm install

# Launch the dev server
npm run dev
# → Running on http://localhost:3000
```

### Step 3 — Open in Browser

Navigate to **http://localhost:3000** to access the platform.

---

## 📊 Educational Content

The platform delivers structured environmental education across **5 biomes**, each containing **5 lessons** (25 total) following a strict pedagogical progression:

| Biome | Slug | Lessons | Difficulty Range |
|-------|------|---------|-----------------|
| 🌊 Oceanic Systems | `blue_sphere` | 5 | Beginner → Advanced |
| 🌲 Terrestrial Biomes | `green_lungs` | 5 | Beginner → Advanced |
| ⚡ Power Systems | `energy_grid` | 5 | Beginner → Advanced |
| ♻️ Material Cycles | `circular_economy` | 5 | Beginner → Advanced |
| 🛡️ Aerial Dynamics | `atmospheric_shields` | 5 | Intermediate → Advanced |

Each lesson includes:
- **Learning Objectives** (3–4 per lesson)
- **Structured Sections** (4 per lesson, 65–80 words each)
- **Key Terms** (5 per lesson with plain-language definitions)
- **Take-Action Steps** (4 per lesson)
- **Assessment Quiz** (1 per lesson)

---

## 🎨 Design System: Eco-Brutalism

| Token | Value | Usage |
|-------|-------|-------|
| Primary Background | `#0C1324` | Page canvas |
| Surface | `#111B2E` | Cards, panels |
| Accent Green | `#4BE277` | Primary actions, XP |
| Accent Cyan | `#4CD7F6` | Secondary highlights |
| Border Radius | `0px` | Neo-Brutalist hard edges |
| Shadow Style | `4px 4px 0px` | Bold offset shadows |
| Font Stack | System + Monospace | Clean, technical feel |

### Motion Design
- **Framer Motion** for page transitions and card animations
- **CSS transitions** for hover states and micro-interactions
- **Spring physics** for natural, responsive motion

---

## 🔌 API Reference (Summary)

| Group | Endpoint | Method | Description |
|-------|----------|--------|-------------|
| Auth | `/api/auth/login` | POST | User authentication |
| Auth | `/api/auth/register` | POST | New user registration |
| Biomes | `/api/biomes` | GET | List all biomes |
| Biomes | `/api/biomes/{slug}/lessons` | GET | Lessons for a biome |
| Lessons | `/api/lessons/{lesson_slug}` | GET | Full lesson content |
| Quiz | `/api/quiz/questions` | GET | Fetch quiz questions |
| Quiz | `/api/quiz/submit` | POST | Submit answers, earn XP |
| Data | `/api/data/environmental` | GET | Country-level stats |
| Data | `/api/data/timeseries` | GET | Historical trend data |
| Data | `/api/data/insight` | POST | AI-generated analysis |
| Maps | `/api/maps/choropleth/{key}` | GET | Interactive world maps |
| User | `/api/user/{id}/home` | GET | Dashboard home data |
| User | `/api/user/award_xp` | POST | Award XP to user |
| Health | `/api/health` | GET | System health check |

> Full details in [docs/API_REFERENCE.md](./docs/API_REFERENCE.md)

---

## 🗄️ Database

The application connects to a managed **PostgreSQL** instance on **Aiven Cloud**.

### Key Tables

| Table | Purpose |
|-------|---------|
| `users` | User accounts, credentials, XP |
| `biomes` | Environmental biome definitions |
| `lessons` | Lesson metadata (title, difficulty, XP) |
| `content_json` | Lesson sections, objectives, actions |
| `quiz_questions` | Assessment questions per lesson |
| `key_terms` | Vocabulary definitions per lesson |
| `environmental_country_stats` | Country-level indicators |
| `user_lesson_progress` | Per-user completion tracking |
| `xp_log` | XP transaction history |
| `user_badges` | Unlocked achievements |

### Lesson Ordering

Lessons are sorted by difficulty using a SQL `CASE` expression:
```sql
ORDER BY CASE difficulty
  WHEN 'beginner' THEN 1
  WHEN 'intermediate' THEN 2
  WHEN 'advanced' THEN 3
END
```

---

## 🧪 Verification

### Health Check
```bash
curl http://localhost:8000/api/health
# → {"status": "healthy", "service": "fastapi-backend"}
```

### Interactive API Docs
Visit **http://localhost:8000/docs** for the auto-generated Swagger UI.

### Biome Integrity Check
```bash
curl http://localhost:8000/api/biomes
# Should return 5+ biomes with lesson counts
```

---

## 🚢 Production Deployment

### Frontend (Vercel / Static Host)
```bash
cd frontend
npm run build    # Generates optimized production bundle
npm run start    # Serves on port 3000
```

### Backend (Docker / Cloud VPS)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

> [!WARNING]
> For production deployment, update the `API_BASE` constant in frontend source files
> from `http://127.0.0.1:8000` to your production backend URL.
> Files to update: `page.jsx`, `data/page.jsx`, `quiz/page.jsx`, `biomes/` pages,
> `context/UserContext.jsx`, and `shared/components/charts/`.

---

## 📖 Extended Documentation

| Document | Description |
|----------|-------------|
| [API Reference](./docs/API_REFERENCE.md) | Complete endpoint specifications |
| [C4 Context](./docs/c4-context.md) | System context diagram |
| [C4 Container](./docs/c4-container.md) | Container architecture |
| [C4 Component](./docs/c4-component.md) | Component breakdown |
| [C4 Backend Code](./docs/c4-code-backend.md) | Backend code structure |
| [C4 Frontend Code](./docs/c4-code-frontend.md) | Frontend code structure |

---

## 📋 Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend Framework | Next.js | 16.2.4 |
| UI Library | React | 19.2.4 |
| Animations | Framer Motion | 12.38+ |
| Icons | Lucide React | 1.11+ |
| Charts | Recharts | 3.8+ |
| Backend Framework | FastAPI | 0.100+ |
| ASGI Server | Uvicorn | Latest |
| Database | PostgreSQL (Aiven) | 15+ |
| AI Integration | Google Gemini | 1.5 |
| Data Processing | Pandas | Latest |

---

Built for **Chandigarh University** | *Smart Environmental Education Dashboard — 8th Semester Project*
