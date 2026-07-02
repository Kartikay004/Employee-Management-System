from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import admin_required
from app.database.database import SessionLocal

from app.schemas.employee import EmployeeCreate, EmployeeUpdate

from app.services.employee_service import (
    create_employee,
    get_employees,
    get_employee,
    delete_employee,
    update_employee as update_employee_service
)

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ------------------ Create Employee ------------------ #
@router.post("/")
def add_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    return create_employee(employee, db)


# ------------------ Get All Employees ------------------ #
@router.get("/")
def fetch_employees(
    db: Session = Depends(get_db)
):
    return get_employees(db)


# ------------------ Get Employee By ID ------------------ #
@router.get("/{employee_id}")
def fetch_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    return get_employee(employee_id, db)


# ------------------ Update Employee ------------------ #
@router.put("/{employee_id}")
def update_employee(
    employee_id: int,
    employee: EmployeeUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    return update_employee_service(employee_id, employee, db)


# ------------------ Delete Employee ------------------ #
@router.delete("/{employee_id}")
def remove_employee(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):
    return delete_employee(employee_id, db)