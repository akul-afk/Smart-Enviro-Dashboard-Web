"""
Gemini Client — Shared helper for Google Gemini API access.

Provides a reusable generate() function with automatic model fallback.
Eliminates duplication across ai_insights.py and data_explorer_insights.py.
"""
from __future__ import annotations

import os
from typing import Optional

from dotenv import load_dotenv

from src.core.app_logger import logger

# Load .env once
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env"))

GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")

# Models to try in priority order (most capable to lightest)
MODEL_PRIORITY: list[str] = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-3-flash",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
]


def is_available() -> bool:
    """Return True if the Gemini API key is configured."""
    return bool(GEMINI_API_KEY)


def generate(prompt: str, caller: str = "unknown") -> Optional[str]:
    """
    Send a prompt to Gemini with automatic model fallback.

    Args:
        prompt: The prompt text to send.
        caller: Label for log messages (e.g. 'ai_insight', 'data_explorer').

    Returns:
        str: The generated text, or None if all models fail.

    Raises:
        RuntimeError: If no API key is configured.
    """
    if not GEMINI_API_KEY:
        raise RuntimeError("Gemini API key not configured")

    from google import genai

    client = genai.Client(api_key=GEMINI_API_KEY)

    last_err: Optional[Exception] = None
    for model_name in MODEL_PRIORITY:
        try:
            response = client.models.generate_content(
                model=model_name,
                contents=prompt,
            )
            logger.info("[%s] Gemini response via %s", caller, model_name)
            return response.text.strip()
        except Exception as e:
            last_err = e
            logger.warning("[%s] Model %s failed: %s", caller, model_name, str(e)[:120])
            continue

    logger.error("[%s] All Gemini models failed", caller)
    raise last_err or RuntimeError("All Gemini models failed")
