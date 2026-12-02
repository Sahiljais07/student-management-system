
from fastapi import APIRouter, status, HTTPException, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Student, Course
from app.schemas import StudentCreate, StudentResponse


router = APIRouter(
    prefix="/students",
    tags=["Students"]
)


# Get all students with pagination and sorting
@router.get("/", response_model=list[StudentResponse])
def get_students(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=10, ge=1, le=100),
    sort_by: str = Query(default="id"),
    order: str = Query(default="asc"),
    db: Session = Depends(get_db)
):
    allowed_columns = {
        "id": Student.id,
        "name": Student.name,
        "course": Student.course,
        "age": Student.age
    }

    if sort_by not in allowed_columns:
        raise HTTPException(
            status_code=400,
            detail="Invalid sorting field"
        )

    if order not in ["asc", "desc"]:
        raise HTTPException(
            status_code=400,
            detail="Order must be asc or desc"
        )

    sort_column = allowed_columns[sort_by]

    if order == "desc":
        sort_column = sort_column.desc()
    else:
        sort_column = sort_column.asc()

    return (
        db.query(Student)
        .order_by(sort_column)
        .offset(skip)
        .limit(limit)
        .all()
    )


# Search students
@router.get("/search", response_model=list[StudentResponse])
def search_students(
    name: str | None = None,
    course: str | None = None,
    db: Session = Depends(get_db)
):
    query = db.query(Student)

    if name:
        query = query.filter(Student.name.ilike(f"%{name}%"))

    if course:
        query = query.filter(Student.course.ilike(f"%{course}%"))

    return query.all()


# Get student by ID
@router.get("/{student_id}", response_model=StudentResponse)
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )

    return student


# Create a new student
@router.post(
    "/",
    response_model=StudentResponse,
    status_code=status.HTTP_201_CREATED
)
def create_student(student: StudentCreate, db: Session = Depends(get_db)):

    course = db.query(Course).filter(
        Course.id == student.course_id
    ).first()

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )

    new_student = Student(
        name=student.name,
        course=course.course_name,
        course_id=course.id,
        age=student.age
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return new_student


# Update an existing student
@router.put("/{student_id}", response_model=StudentResponse)
def update_student(
    student_id: int,
    updated_student: StudentCreate,
    db: Session = Depends(get_db)
):
    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )

    course = db.query(Course).filter(
        Course.id == updated_student.course_id
    ).first()

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )

    student.name = updated_student.name
    student.course = course.course_name
    student.course_id = course.id
    student.age = updated_student.age

    db.commit()
    db.refresh(student)

    return student


# Delete a student
@router.delete("/{student_id}")
def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(
        Student.id == student_id
    ).first()

    if student is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )

    db.delete(student)
    db.commit()

    return {"message": "Student deleted successfully"}
