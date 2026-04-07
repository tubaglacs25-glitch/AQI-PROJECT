from pydantic import BaseModel, EmailStr

class UserBase(BaseModel):
    email: EmailStr
    full_name: str | None = None
    age: int | None = None
    breathing_issues: bool | None = None
    outdoor_exposure: str | None = None
    symptoms: str | None = None
    points: int | None = 0
    level: str | None = "Beginner"

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int

    class Config:
        orm_mode = True
