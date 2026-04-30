"""
Level Engine — Non-linear leveling system.

XP thresholds: xp_for_level(n) = 100 × n^1.5  (cumulative)
"""
from __future__ import annotations

import math
from typing import Any


def xp_for_level(level: int) -> int:
    """
    Calculate cumulative XP required to reach a given level.
    
    Level 1 → 100 XP
    Level 2 → 283 XP
    Level 3 → 520 XP
    Level 4 → 800 XP
    ...
    """
    if level <= 1:
        return 0
    total = 0
    for lvl in range(1, level):
        total += int(100 * math.pow(lvl, 1.5))
    return total


def level_from_xp(total_xp: int) -> int:
    """Determine level from total XP."""
    level = 1
    while xp_for_level(level + 1) <= total_xp:
        level += 1
    return level


def check_level_up(conn: Any, user_id: int) -> tuple[int, bool]:
    """
    Recalculate user level from total XP and update DB if changed.
    
    Returns:
        (new_level, did_level_up)
    """
    cur = conn.cursor()
    cur.execute("SELECT total_xp, current_level FROM users WHERE id = %s", (user_id,))
    row = cur.fetchone()
    if row is None:
        cur.close()
        return (1, False)

    total_xp, current_level = row
    new_level = level_from_xp(total_xp)

    did_level_up = new_level > current_level

    if did_level_up:
        cur.execute("UPDATE users SET current_level = %s WHERE id = %s", (new_level, user_id))
        conn.commit()

    cur.close()
    return (new_level, did_level_up)


def get_rank_title(level: int) -> str:
    """Get thematic rank title based on level."""
    if level < 5:
        return "NOVICE"
    elif level < 10:
        return "SCOUT"
    elif level < 20:
        return "GUARDIAN"
    elif level < 50:
        return "MASTER"
    else:
        return "LEGEND"
