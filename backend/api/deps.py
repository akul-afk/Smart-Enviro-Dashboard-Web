from typing import Generator
from src.database.db_connection import get_db

def get_db_session() -> Generator:
    """
    Dependency to get a database connection.
    In a more advanced setup, this could handle transaction lifecycle.
    """
    db = get_db()
    try:
        yield db
    finally:
        # For our singleton setup, we don't close it per request
        pass
