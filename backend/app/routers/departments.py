from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import SessionLocal

from app.schemas.department import (
    DepartmentCreate,
    DepartmentUpdate,
)

from app.services.department_service import (
    create_department,
    get_departments,
    update_department,
    delete_department,
)

router = APIRouter(
    prefix="/departments",
    tags=["Departments"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ---------------- CREATE ---------------- #

@router.post("/")
def add_department(
    department: DepartmentCreate,
    db: Session = Depends(get_db)
):
    return create_department(department, db)


# ---------------- READ ---------------- #

@router.get("/")
def fetch_departments(
    db: Session = Depends(get_db)
):
    return get_departments(db)


# ---------------- UPDATE ---------------- #

@router.put("/{department_id}")
def edit_department(
    department_id: int,
    department: DepartmentUpdate,
    db: Session = Depends(get_db)
):
    return update_department(
        department_id,
        department,
        db
    )


# ---------------- DELETE ---------------- #

@router.delete("/{department_id}")
def remove_department(
    department_id: int,
    db: Session = Depends(get_db)
):
    return delete_department(
        department_id,
        db
    )