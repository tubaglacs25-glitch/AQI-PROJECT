from pydantic import BaseModel

class HealthProfile(BaseModel):
    age: int
    breathing_issues: bool
    outdoor_exposure: str
    symptoms: list[str] = []

class HealthAdvice(BaseModel):
    risk_level: str
    predicted_conditions: list[str]
    recommendations: list[str]

class SimulationInput(BaseModel):
    city: str
    current_aqi: float
    years: int = 10
