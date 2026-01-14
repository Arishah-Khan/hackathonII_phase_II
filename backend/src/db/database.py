from sqlmodel import create_engine, Session
from sqlalchemy import text
from dotenv import load_dotenv
import os
from typing import Generator
from contextlib import contextmanager

# Load environment variables
load_dotenv()

# Get database URL from environment
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todo.db")

# Create the engine
engine = create_engine(DATABASE_URL, echo=False)

def get_session() -> Generator[Session, None, None]:
    """
    Get a database session.
    """
    with Session(engine) as session:
        yield session

@contextmanager
def get_db_session():
    """
    Context manager for database sessions.
    """
    session = Session(engine)
    try:
        yield session
        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()

def create_db_and_tables():
    """
    Create database tables on application startup.
    """
    # Import all models here to ensure they're registered with SQLModel metadata
    from src.models.task import Task
    from sqlmodel import SQLModel

    print("Creating database tables...")
    SQLModel.metadata.create_all(engine)
    print("Database tables created successfully!")