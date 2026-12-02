
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Course, Student
from app.course_schemas import CourseCreate, CourseResponse
from app.schemas import StudentResponse

router = APIRouter(
    prefix="/courses",
    tags=["Courses"]
)


# Get all courses
@router.get("/", response_model=list[CourseResponse])
def get_courses(db: Session = Depends(get_db)):
    return db.query(Course).all()


# Get course by ID
@router.get("/{course_id}", response_model=CourseResponse)
def get_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(Course).filter(
        Course.id == course_id
    ).first()

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )

    return course


# Get all students belonging to a particular course

@router.get(
    "/{course_id}/students",
    response_model=list[StudentResponse]
)
def get_course_students(
    course_id: int,
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(
        Course.id == course_id
    ).first()

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )

    students = (
        db.query(Student)
        .filter(Student.course_id == course_id)
        .offset(skip)
        .limit(limit)
        .all()
    )

    return students


# Create a new course
@router.post(
    "/",
    response_model=CourseResponse,
    status_code=status.HTTP_201_CREATED
)
def create_course(course: CourseCreate, db: Session = Depends(get_db)):
    existing_course = db.query(Course).filter(
        Course.course_name.ilike(course.course_name)
    ).first()

    if existing_course:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Course already exists"
        )

    new_course = Course(
        course_name=course.course_name.strip()
    )

    db.add(new_course)
    db.commit()
    db.refresh(new_course)

    return new_course


# Update an existing course
@router.put("/{course_id}", response_model=CourseResponse)
def update_course(
    course_id: int,
    updated_course: CourseCreate,
    db: Session = Depends(get_db)
):
    course = db.query(Course).filter(
        Course.id == course_id
    ).first()

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )

    duplicate_course = db.query(Course).filter(
        Course.course_name.ilike(updated_course.course_name.strip()),
        Course.id != course_id
    ).first()

    if duplicate_course:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Course already exists"
        )

   
    new_name = updated_course.course_name.strip()

    course.course_name = new_name

    # Keep the existing student course text column synchronized
    db.query(Student).filter(
        Student.course_id == course_id
    ).update(
        {Student.course: new_name},
        synchronize_session=False
    )

    db.commit()
    db.refresh(course)

    return course


# Delete a course
@router.delete("/{course_id}")
def delete_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(Course).filter(
        Course.id == course_id
    ).first()

    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )

    students_count = db.query(Student).filter(
        Student.course_id == course_id
    ).count()

    if students_count > 0:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Cannot delete course because students are assigned to it"
        )

    db.delete(course)
    db.commit()

    return {"message": "Course deleted successfully"}
