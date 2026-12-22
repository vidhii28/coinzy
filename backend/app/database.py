"""Database engine and the session dependency used by API routes."""

from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.config import settings


class Base(DeclarativeBase):
    """Every SQLAlchemy model inherits this class's metadata."""


engine = create_engine(settings.database_url, pool_pre_ping=True)

# Each request gets its own session rather than sharing one global connection.
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


def get_db() -> Generator[Session, None, None]:
    """Yield one request session and always close it to return its connection."""
    db = SessionLocal()
    try:
        yield db
    finally:
        # Closing releases the connection back to the pool, even if a route errors.
        db.close()
