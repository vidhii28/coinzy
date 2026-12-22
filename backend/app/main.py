"""FastAPI entry point for the first Coinzy backend skeleton."""

from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session

from app import models  # noqa: F401 - importing registers every model with Base.metadata.
from app.database import Base, engine, get_db


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # This keeps local setup simple. Real projects use Alembic migrations, which we add later.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title="Coinzy API", lifespan=lifespan)

# Allow every origin during development; production should list the app's real origins.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check(db: Session = Depends(get_db)) -> dict[str, str]:
    """Check both the API process and its database connection."""
    db.execute(text("SELECT 1"))
    return {"status": "ok", "database": "connected"}
