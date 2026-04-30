# C4 Code Documentation - Web Frontend

- **Name**: Web Frontend Module
- **Description**: A modern, interactive web application for environmental education.
- **Location**: [web/frontend/](file:///c:/Users/akulc/Desktop/Project%208th%20sem/Desktop%20app%20Smart%20Dashboard/web/frontend)
- **Language**: JavaScript (React / Next.js)
- **Purpose**: Provides a highly accessible, animated, and user-friendly interface.

## Code Elements

### Application Structure (App Router)

- **Landing Page (app/start/page.jsx)**: Animated entry point with high-fidelity planet graphics.
- **Home Dashboard (app/page.jsx)**: Central hub for user stats and navigation.
- **Biome Explorer (app/biomes/)**: Dynamic routing for biomes and lesson content.
- **Data Explorer (app/data/page.jsx)**: Interactive analysis with Recharts and AI insights.
- **Quiz Center (app/quiz/page.jsx)**: Gamified assessment interface.
- **Phenomena Lab (app/phenomena/page.jsx)**: Scientific climate simulations.

### Feature Modules (src/features/)
- `biomes/`: Registry of all biome metadata, colors, and icons.
- `explorer/`: UI components for the Data Explorer dashboard.
- `quiz/`: Components for questions, timers, and results.

### Shared Components (src/shared/)
- `components/ui/`: Interactive graphics (PlanetIcon, Starfield).
- `components/charts/`: Recharts wrappers and MapViewer.
- `components/layout/`: Global sidebar and navigation wrapper.

### Context & State
- `UserContext.jsx`: Global provider for auth, profile, and real-time XP updates.

## Dependencies

### External
- `next`: React framework for SSR and routing.
- `framer-motion`: Physics-based animations.
- `recharts`: D3-based charting library.
- `lucide-react`: Modern icon set.

## Relationships
- **User** -> interacts with the Next.js frontend.
- **Web Frontend** -> fetches data from the Web Backend API.
- **Web Frontend** -> serves static map HTML from `public/maps/`.
