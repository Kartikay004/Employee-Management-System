from sqlalchemy import func
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.models.employee import Employee
from app.models.department import Department
from app.models.user import User


def get_dashboard_stats(db: Session):

    total_employees = db.query(Employee).count()

    total_departments = db.query(Department).count()

    total_users = db.query(User).count()

    total_payroll = (
        db.query(func.sum(Employee.salary)).scalar() or 0
    )

    return {
        "total_employees": total_employees,
        "total_departments": total_departments,
        "total_users": total_users,
        "total_payroll": total_payroll,
    }
def get_recent_employees(db: Session):
    employees = (
        db.query(Employee)
        .order_by(desc(Employee.id))
        .limit(5)
        .all()
    )

    return employees