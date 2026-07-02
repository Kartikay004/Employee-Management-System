from sqlalchemy.orm import Session

from app.models.department import Department

from app.schemas.department import (
    DepartmentCreate,
    DepartmentUpdate,
)


# ---------------- CREATE ---------------- #

def create_department(
    department: DepartmentCreate,
    db: Session,
):
    new_department = Department(
        department_name=department.department_name,
        description=department.description,
    )

    db.add(new_department)
    db.commit()
    db.refresh(new_department)

    return new_department


# ---------------- READ ---------------- #

def get_departments(db: Session):
    return db.query(Department).all()


# ---------------- UPDATE ---------------- #

def update_department(
    department_id: int,
    department_data: DepartmentUpdate,
    db: Session,
):
    department = (
        db.query(Department)
        .filter(Department.id == department_id)
        .first()
    )

    if not department:
        return None

    update_data = department_data.model_dump(
        exclude_unset=True
    )

    for key, value in update_data.items():
        setattr(department, key, value)

    db.commit()
    db.refresh(department)

    return department


# ---------------- DELETE ---------------- #

def delete_department(
    department_id: int,
    db: Session,
):
    department = (
        db.query(Department)
        .filter(Department.id == department_id)
        .first()
    )

    if not department:
        return None

    db.delete(department)
    db.commit()

    return {
        "message": "Department deleted successfully"
    }