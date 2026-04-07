from fastapi import APIRouter, Depends
from schemas.health import HealthProfile, HealthAdvice, SimulationInput
from routers.auth import get_current_user
import models

router = APIRouter()


def score_profile(profile: HealthProfile, aqi: float) -> int:
    score = 0
    score += 2 if profile.age >= 55 else 1 if profile.age >= 30 else 0
    score += 3 if profile.breathing_issues else 0
    score += 2 if profile.outdoor_exposure == "high" else 1 if profile.outdoor_exposure == "moderate" else 0
    score += len(profile.symptoms)
    score += 1 if aqi > 150 else 0
    return score


def derive_risks(score: int) -> list[str]:
    risks = ["Irritation", "Mild respiratory discomfort"]
    if score >= 4:
        risks.append("Asthma flare-up")
    if score >= 6:
        risks.append("Bronchitis risk")
    if score >= 8:
        risks.append("Long-term lung irritation")
    return risks


def derive_recommendations(score: int, aqi: float) -> list[str]:
    recs = ["Check local AQI before heading out.", "Keep indoor air filtration on high."]
    if aqi > 150:
        recs.append("Avoid outdoor exercise and wear an N95 when outside.")
    if score >= 5:
        recs.append("Consult your doctor about respiratory support plans.")
    if score >= 7:
        recs.append("Use a medical-grade air purifier and stay hydrated.")
    return recs

@router.post("/assess", response_model=HealthAdvice)
def assess_health(profile: HealthProfile, aqi: float, current_user: models.User = Depends(get_current_user)):
    score = score_profile(profile, aqi)
    return HealthAdvice(
        risk_level="High" if score >= 6 else "Moderate" if score >= 3 else "Low",
        predicted_conditions=derive_risks(score),
        recommendations=derive_recommendations(score, aqi),
    )

@router.post("/simulate")
def simulate_scenario(sim: SimulationInput):
    trend = sim.current_aqi
    forecast = []
    for year in range(1, sim.years + 1):
        drift = trend * (1 + 0.08 * year)
        forecast.append({
            "year": sim.years if year == sim.years else year,
            "projected_aqi": min(500, float(drift)),
            "scenario": "Severe" if drift > 250 else "Warning" if drift > 150 else "Manageable",
        })
    return {
        "city": sim.city,
        "scenario": "If pollution continues unchanged, AQI may exceed hazardous thresholds in the next years.",
        "projection": forecast,
    }
