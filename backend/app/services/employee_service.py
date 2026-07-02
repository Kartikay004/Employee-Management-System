from sqlalchemy.orm import Session
from app.models.department import Department
from app.models.employee import Employee
from app.schemas.employee import EmployeeCreate
from app.models.department import Department



def create_employee(employee: EmployeeCreate, db: Session):
    new_employee = Employee(**employee.model_dump())

    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    return new_employee


def get_employees(db: Session):

    employees = db.query(Employee).all()

    employee_list = []

    for employee in employees:

        department = (
            db.query(Department)
            .filter(Department.id == employee.department_id)
            .first()
        )

        employee_list.append({
            "id": employee.id,
            "first_name": employee.first_name,
            "last_name": employee.last_name,
            "email": employee.email,
            "phone": employee.phone,
            "department_id": employee.department_id,
            "department_name": department.department_name if department else "",
            "position": employee.position,
            "salary": employee.salary,
            "hire_date": employee.hire_date,
        })

    return employee_list


def get_employee(employee_id: int, db: Session):

    employee = (
        db.query(Employee)
        .filter(Employee.id == employee_id)
        .first()
    )

    if not employee:
        return None

    department = (
        db.query(Department)
        .filter(Department.id == employee.department_id)
        .first()
    )

    return {
        "id": employee.id,
        "first_name": employee.first_name,
        "last_name": employee.last_name,
        "email": employee.email,
        "phone": employee.phone,
        "position": employee.position,
        "salary": employee.salary,
        "hire_date": employee.hire_date,
        "department_id": employee.department_id,
        "department_name": department.department_name if department else "",
    }

def delete_employee(employee_id: int, db: Session):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    if employee:
        db.delete(employee)
        db.commit()

    return employee
from app.models.employee import Employee


from app.models.employee import Employee


def update_employee(employee_id: int, employee_data, db):
    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    if not employee:
        return None

    update_data = employee_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(employee, key, value)

    db.commit()
    db.refresh(employee)

    return employee