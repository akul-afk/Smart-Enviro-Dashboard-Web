"""
Leaderboard Engine — Competitive ranking and leaderboard management.
"""
from typing import Any, List, Dict

def get_global_rank(conn: Any, user_id: int) -> int:
    """
    Calculate the global rank of a user based on their total XP.
    Rank 1 is the user with the most XP.
    """
    cur = conn.cursor()
    # Count how many users have more XP than the current user
    cur.execute("""
        SELECT COUNT(*) + 1 
        FROM users 
        WHERE total_xp > (SELECT total_xp FROM users WHERE id = %s)
    """, (user_id,))
    rank = cur.fetchone()[0]
    cur.close()
    return rank

def get_top_users(conn: Any, limit: int = 10, category: str = 'global') -> List[Dict[str, Any]]:
    """
    Get the top users from the leaderboard table.
    """
    cur = conn.cursor()
    cur.execute("""
        SELECT u.username, l.rank, l.score as xp, u.current_level as level
        FROM leaderboard l
        JOIN users u ON l.user_id = u.id
        WHERE l.category = %s
        ORDER BY l.rank ASC
        LIMIT %s
    """, (category, limit))
    rows = cur.fetchall()
    cur.close()
    
    return [
        {
            "username": r[0],
            "rank": r[1],
            "xp": r[2],
            "level": r[3]
        } for r in rows
    ]

def update_leaderboard(conn: Any, category: str = 'global'):
    """
    Refresh the leaderboard table by calculating ranks for all users.
    """
    cur = conn.cursor()
    
    # 1. Clear existing rankings for this category
    cur.execute("DELETE FROM leaderboard WHERE category = %s", (category,))
    
    # 2. Insert new rankings
    # Using window function to calculate rank efficiently
    cur.execute("""
        INSERT INTO leaderboard (user_id, rank, score, category)
        SELECT id, RANK() OVER (ORDER BY total_xp DESC), total_xp, %s
        FROM users
    """, (category,))
    
    conn.commit()
    cur.close()
