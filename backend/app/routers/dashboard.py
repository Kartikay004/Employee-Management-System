from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.services.dashboard_service import (
    get_dashboard_stats,
    get_recent_employees,
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/admin")
def dashboard(
    db: Session = Depends(get_db)
):
    return get_dashboard_stats(db)
@router.get("/recent-employees")
def recent_employees(
    db: Session = Depends(get_db)
):
    return get_recent_employees(db)