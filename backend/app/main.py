from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import dashboard

from app.database.database import engine, Base
from app.database import base
from app.routers import users

from app.routers import (
    auth,
    users,
    departments,
    employees
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Employee Management System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)

app.include_router(departments.router)
app.include_router(employees.router)
app.include_router(users.router)
app.include_router(dashboard.router)


@app.get("/")
def home():
    return {"message": "Employee Management System API is Running"}