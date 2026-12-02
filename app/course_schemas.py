
from pydantic import BaseModel, ConfigDict, Field

from app.schemas import StudentResponse


class CourseCreate(BaseModel):
    course_name: str = Field(min_length=2, max_length=100)


class CourseResponse(BaseModel):
    id: int
    course_name: str
    students: list[StudentResponse] = []

    model_config = ConfigDict(from_attributes=True)
