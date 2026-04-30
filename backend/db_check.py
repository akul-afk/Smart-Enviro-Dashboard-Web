import sys
import os

# Ensure we can import from the current structure
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
if CURRENT_DIR not in sys.path:
    sys.path.append(CURRENT_DIR)

from dotenv import load_dotenv
load_dotenv(os.path.join(CURRENT_DIR, ".env"))

try:
    from src.database.db_connection import get_db
    conn = get_db()
    cur = conn.cursor()
    
    cur.execute("SELECT COUNT(*) FROM biomes;")
    biomes_count = cur.fetchone()[0]
    
    cur.execute("SELECT COUNT(*) FROM lessons;")
    lessons_count = cur.fetchone()[0]
    
    cur.execute("SELECT COUNT(*) FROM environmental_country_stats;")
    stats_count = cur.fetchone()[0]
    
    print(f"Database Check:")
    print(f"- Biomes: {biomes_count}")
    print(f"- Lessons: {lessons_count}")
    print(f"- Environmental Stats: {stats_count}")
    
    cur.close()
    conn.close()
except Exception as e:
    print(f"Error: {e}")
