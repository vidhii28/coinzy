"""FastAPI entry point for the first Coinzy backend skeleton."""

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session

from app import models  # noqa: F401 - importing registers every model with Base.metadata.
from app.database import Base, engine, get_db
from app.routes.categories import router as categories_router
from app.routes.expenses import router as expenses_router


app = FastAPI(title="Coinzy API")
app.include_router(categories_router)
app.include_router(expenses_router)

# Allow every origin during development; production should list the app's real origins.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def create_database_tables() -> None:
    """Create missing tables after the application has been initialized."""
    table_names = ", ".join(Base.metadata.tables.keys())
    print(f"SQLAlchemy tables to create/check: {table_names}")
    # This keeps local setup simple. Real projects use Alembic migrations, which we add later.
    Base.metadata.create_all(bind=engine)


@app.get("/health")
def health_check(db: Session = Depends(get_db)) -> dict[str, str]:
    """Check both the API process and its database connection."""
    db.execute(text("SELECT 1"))
    return {"status": "ok", "database": "connected"}
