from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import User, EcoAction
from schemas.gamification import ActionRequest, GamificationStatus
from routers.auth import get_current_user

router = APIRouter()

LEVELS = [
    (0, "Beginner", "Start your eco-friendly habits."),
    (100, "Fighter", "You are protecting urban air."),
    (250, "Hero", "You are a community climate hero."),
    (500, "Legend", "You are a global clean air champion."),
]


def get_level(points: int) -> str:
    level = "Beginner"
    for threshold, name, _ in LEVELS:
        if points >= threshold:
            level = name
    return level

@router.post("/action")
def record_action(payload: ActionRequest, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.id != payload.user_id:
        raise HTTPException(status_code=403, detail="Cannot update another user's profile")
    base_points = {
        "public_transport": 15,
        "bicycle": 20,
        "plant_tree": 40,
        "air_purifier": 10,
        "wear_mask": 5,
    }
    points = base_points.get(payload.action, 5)
    current_user.points += points
    current_user.level = get_level(current_user.points)
    db.add(current_user)
    db.add(EcoAction(user_id=current_user.id, action=payload.action, points=points))
    db.commit()
    return {"message": "Action recorded.", "points": current_user.points, "level": current_user.level}

@router.get("/status", response_model=GamificationStatus)
def status(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    badges = [name for threshold, name, _ in LEVELS if current_user.points >= threshold]
    if current_user.points < 100:
        next_goal = "Reach 100 points for Fighter"
    elif current_user.points < 250:
        next_goal = "Reach 250 points for Hero"
    elif current_user.points < 500:
        next_goal = "Reach 500 points for Legend"
    else:
        next_goal = "Mastered"
    return GamificationStatus(
        points=current_user.points,
        level=current_user.level,
        next_goal=next_goal,
        badges=badges,
    )
