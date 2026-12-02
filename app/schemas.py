
from pydantic import BaseModel, ConfigDict, Field, field_validator


class StudentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    course_id: int = Field(gt=0)
    age: int = Field(gt=0, le=100)

    @field_validator("name", mode="before")
    @classmethod
    def validate_name(cls, value):
        if isinstance(value, str):
            value = value.strip()

            if not value:
                raise ValueError("Name cannot be empty or contain only spaces")

        return value


class StudentResponse(BaseModel):
    id: int
    name: str
    course: str
    course_id: int
    age: int

    model_config = ConfigDict(from_attributes=True)
