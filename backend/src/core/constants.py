"""
Constants and configuration for the Smart Environmental Education app.
Qt-compatible color strings and settings.
"""

from PySide6.QtGui import QColor

# The Neon Tactical Palette (Tactical Brutalism)
COLORS = {
    "background": "#0C1324",            # Deep pressure navy-black void
    "surface": "#0C1324",               # Same as background for anti-glass flat look
    "surface_container_lowest": "#0C1324", # Base lowest tier
    "surface_container_low": "#151B2D", # Passive container step-down
    "surface_container": "#191F31",     # Standard container
    "surface_container_high": "#23293C",# Hover/Elevated container
    "surface_container_highest": "#2E3447", 
    "primary": "#4BE277",               # Electric Neon Green
    "primary_container": "#22C55E",     # Solid Green
    "secondary": "#4CD7F6",             # Neon Cyan
    "secondary_container": "#03B5D3",   # Solid Cyan
    "tertiary": "#FFB5AB",              # Neon Coral/Red
    "text_primary": "#DCE1FB",          # Bright clear slate/blue-white
    "text_secondary": "#BCCBB9",        # Muted tactical green-gray
    "border": "#3D4A3D",                # Passive outline variant
    "border_active": "#869585",         # Active outline
    # XP & Gamification colors
    "xp_gold": "#FFD700",         
    "xp_bar_bg": "#151B2D",       
    "level_purple": "#A855F7",    
    "streak_orange": "#F97316",   
    "badge_beginner": "#6BFF8F",  
    "badge_growth": "#4AE176",    
    "badge_impact": "#22C55E",    
    "badge_analyst": "#4CD7F6",   
    "danger": "#FFDAD6",          
}

# Animation Settings
ANIMATION = {
    "button_duration": 300,
    "transition_duration": 400,
    "button_scale": 1.05,
}

# Window Settings
WINDOW = {
    "min_width": 900,
    "min_height": 600,
}

# XP Action Types & Base Values
XP_VALUES = {
    "lesson_complete": 50,
    "lesson_advanced": 75,
    "visualization_watch": 20,
    "quiz_attempt": 10,
    "quiz_correct": 15,
    "quiz_perfect": 40,
    "challenge_complete": 30,
    "streak_7_bonus": 100,
    "carbon_calc_first": 25,
    "carbon_calc_improve": 30,
    "simulation_high": 80,
    "simulation_co2_reduce": 60,
}


def qcolor(hex_str: str) -> QColor:
    """Helper to create QColor from hex string."""
    return QColor(hex_str)


# Global stylesheet for the Tactical Brutalism dark theme
GLOBAL_STYLESHEET = f"""
    QMainWindow {{
        background-color: {COLORS['background']};
        color: {COLORS['text_primary']};
        font-family: 'Inter', 'Segoe UI', sans-serif;
    }}
    QWidget {{
        background-color: transparent;
        color: {COLORS['text_primary']};
        font-family: 'Inter', 'Segoe UI', sans-serif;
    }}
    QLabel {{
        color: {COLORS['text_primary']};
        background-color: transparent;
    }}
    QLineEdit {{
        background-color: {COLORS['surface_container_low']};
        color: {COLORS['text_primary']};
        border: 1px solid {COLORS['border']};
        border-radius: 0px; 
        padding: 10px 14px;
        font-size: 14px;
    }}
    QLineEdit:focus {{
        border: 1px solid {COLORS['secondary']};
    }}
    QPushButton {{
        background-color: {COLORS['surface_container']};
        color: {COLORS['text_primary']};
        border: 1px solid {COLORS['border']};
        border-radius: 0px; 
        padding: 10px 20px;
        font-size: 14px;
        font-weight: bold;
    }}
    QPushButton:hover {{
        border: 1px solid {COLORS['primary']};
        background-color: {COLORS['surface_container_high']};
        color: {COLORS['primary']};
    }}
    QPushButton:pressed {{
        background-color: {COLORS['primary_container']};
        color: #003915;
    }}
    QProgressBar {{
        background-color: {COLORS['xp_bar_bg']};
        border: 1px solid {COLORS['border']};
        border-radius: 0px;
        height: 6px;
        text-align: center;
    }}
    QProgressBar::chunk {{
        background-color: {COLORS['primary']};
        border-radius: 0px;
    }}
    QScrollArea {{
        border: none;
        background-color: transparent;
    }}
    QScrollBar:vertical {{
        background-color: {COLORS['background']};
        width: 6px;
        border-radius: 0px;
    }}
    QScrollBar::handle:vertical {{
        background-color: {COLORS['border']};
        border-radius: 0px;
        min-height: 30px;
    }}
    QScrollBar::handle:vertical:hover {{
        background-color: {COLORS['primary']};
    }}
    QScrollBar::add-line:vertical, QScrollBar::sub-line:vertical {{
        height: 0px;
    }}
"""

