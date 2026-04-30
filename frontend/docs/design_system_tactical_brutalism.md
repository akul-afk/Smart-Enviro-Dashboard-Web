# Tactical Brutalism Design System

This document outlines the visual and interactive language used in the **Smart Environmental Dashboard**. The "Tactical Brutalism" theme is designed to feel industrial, high-performance, and academically rigorous while maintaining a modern, gaming-inspired aesthetic.

## 1. Color Palette

The system uses a high-contrast palette with primary environmental colors and industrial utility colors.

| Role | Color Hex | CSS Variable |
| :--- | :--- | :--- |
| **Primary (Eco Green)** | `#22C55E` | `--primary` |
| **Secondary (Action Yellow)** | `#FACC15` | `--secondary` |
| **Tertiary (Alert Red)** | `#EF4444` | `--error` |
| **Accent (Sky Blue)** | `#88aaee` | `--accent-blue` |
| **Background (Deep)** | `#000000` | `--surface-main` |
| **Surface (Dark)** | `#0a0a0a` | `--surface-container` |
| **Surface (High)** | `#1a1a1a` | `--surface-container-high` |
| **Text (Inverse)** | `#000000` | `--on-primary` |
| **Text (Main)** | `#ffffff` | `--on-surface` |

## 2. Typography

The design relies on heavy, distinct fonts to establish hierarchy.

- **Headings**: Black/Extra Bold Sans-Serif (e.g., Space Grotesk, Inter). Always uppercase for "Tactical" labels.
- **Labels & Status**: Monospace (Fira Code, JetBrains Mono). Used for technical data, protocol labels, and system status.
- **Body**: Medium Sans-Serif (Inter, Roboto).

## 3. UI Fundamentals

### Borders & Shadows
- **Borders**: All primary containers must have a `4px solid` border. In dark areas, use white or primary green borders. In light areas, use black borders.
- **Corners**: Strictly `0px` border-radius. No rounding is allowed in the "Tactical" components.
- **Shadows**: Offset solid shadows (Neubrutalism style).
    - *Default*: `8px 8px 0px 0px #000`
    - *Hover*: `12px 12px 0px 0px #000` (or colored shadows for primary elements).

### Interactive Patterns
- **Mouse Tracking**: Components like the `TacticalCard` use mouse position to shift radial/linear gradients, simulating a scanning or lighting effect.
- **Theme Cycling**: Interactive elements often allow cycling through different "Protocol Phases" (Primary, Secondary, Tertiary themes).
- **Tactical Pulse**: Subtle opacity animations on status indicators and loading states to indicate active data processing.

## 4. Iconography

- **Library**: Lucide React.
- **Styling**:
    - `strokeWidth`: Always set to `3` for an industrial, thick-lined look.
    - **Encasement**: Icons should ideally be placed inside a square box with a border.
    - **Animation**: Subtle scaling or rotation on hover/active.

## 5. Components Reference

### Tactical Icon
Located in `@/components/icons/tactical`.
Wraps standard icons in a brutalist frame with category badges.

### Tactical Card
Located in `@/components/ui/TacticalCard`.
Features dynamic background gradients based on mouse movement and a theme switcher.
