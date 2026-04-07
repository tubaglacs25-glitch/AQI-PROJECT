from pydantic import BaseModel

class ActionRequest(BaseModel):
    user_id: int
    action: str

class GamificationStatus(BaseModel):
    points: int
    level: str
    next_goal: str
    badges: list[str]
