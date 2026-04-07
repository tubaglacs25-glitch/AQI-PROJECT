from pydantic import BaseModel
from typing import List

class AQIPoint(BaseModel):
    date: str
    aqi: float
    category: str
    recommendation: str

class AQIForecast(BaseModel):
    city: str
    current_aqi: float
    forecast: List[AQIPoint]
    heatmap: dict
    risk_level: str
