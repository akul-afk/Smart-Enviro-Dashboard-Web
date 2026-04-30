"""
Background Image Helper — Applies tab-specific background images
to PySide6 widgets using QPalette for the Neon Tactical design system.
"""

import os
from PySide6.QtCore import Qt
from PySide6.QtGui import QPalette, QPixmap, QBrush, QColor, QPainter, QLinearGradient

from src.core.constants import COLORS

# Background image mapping for each view
BG_MAP = {
    "home":       "home_bg.png",
    "explorer":   "explorer_bg.png",
    "learn":      "learn_bg.png",
    "progress":   "progress_bg.png",
    "quiz":       "quiz_bg.png",
    "phenomena":  "phenomena_bg.png",
    "landing":    "landing_hero.png",
    "login":      "login_bg.png",
}


def apply_view_background(widget, view_key: str):
    """Apply a blended background image to a widget using a QLabel underlay.
    
    The image is overlaid with a dark semi-transparent gradient
    to ensure text readability while keeping the atmospheric effect.
    """
    from PySide6.QtWidgets import QLabel
    
    filename = BG_MAP.get(view_key)
    if not filename:
        return

    bg_path = os.path.join("assets", "backgrounds", filename)
    
    bg_label = QLabel(widget)
    bg_label.setObjectName(f"BgLabel_{view_key}")
    bg_label.lower()  # Force to background
    
    widget._bg_label = bg_label
    widget._bg_path = bg_path
    
    # Initial generation
    update_view_background_on_resize(widget, view_key)


def update_view_background_on_resize(widget, view_key: str):
    """Call this from resizeEvent to keep the background scaled."""
    if not hasattr(widget, '_bg_label'):
        return
        
    bg_label = widget._bg_label
    bg_path = widget._bg_path
    w, h = max(widget.width(), 1), max(widget.height(), 1)
    
    bg_label.resize(w, h)
    
    pixmap = QPixmap(bg_path)
    if pixmap.isNull():
        return
        
    # Scale to cover
    scaled = pixmap.scaled(
        w, h,
        Qt.KeepAspectRatioByExpanding, Qt.SmoothTransformation
    )

    # Apply a dark overlay gradient for readability
    overlay = QPixmap(w, h)
    overlay.fill(Qt.transparent)
    painter = QPainter(overlay)
    
    # Draw scaled image centered (crop if expanding made it larger)
    x_offset = (scaled.width() - w) // 2
    y_offset = (scaled.height() - h) // 2
    painter.drawPixmap(0, 0, scaled, x_offset, y_offset, w, h)

    # Dark overlay — 75% opacity dark from top to 85% at bottom
    gradient = QLinearGradient(0, 0, 0, h)
    gradient.setColorAt(0.0, QColor(12, 19, 36, 190))
    gradient.setColorAt(0.5, QColor(12, 19, 36, 200))
    gradient.setColorAt(1.0, QColor(12, 19, 36, 215))
    painter.fillRect(0, 0, w, h, gradient)
    painter.end()

    bg_label.setPixmap(overlay)
