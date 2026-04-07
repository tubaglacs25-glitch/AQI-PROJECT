from pydantic import BaseModel, EmailStr

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: str | None = None

class SignUpRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str | None = None
    age: int | None = None
    breathing_issues: bool = False
    outdoor_exposure: str = "moderate"
    symptoms: str = ""

class LoginRequest(BaseModel):
    email: EmailStr
    password: str
