
from fastapi import FastAPI
from app.routers import students, courses

app = FastAPI(
    title="Student Management System API",
    description="A REST API to manage student and course records",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Student Management System API"
    }


# Register student routes
app.include_router(students.router)

# Register course routes
app.include_router(courses.router)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import students, courses

app = FastAPI(
    title="Student Management System API",
    description="A REST API to manage student and course records",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Student Management System API"
    }


# Register student routes
app.include_router(students.router)

# Register course routes
app.include_router(courses.router)
