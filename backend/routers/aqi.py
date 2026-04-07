import os
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List
import requests
from database import get_db
from utils.predict import generate_forecast
from schemas.aqi import AQIForecast, AQIPoint
from routers.auth import get_current_user

router = APIRouter()

OPENWEATHER_KEY = os.getenv("OPENWEATHER_API_KEY", "")
WAQI_TOKEN = os.getenv("WAQI_API_TOKEN", "")


def aqi_category(aqi: float) -> str:
    if aqi <= 50:
        return "Good"
    if aqi <= 100:
        return "Moderate"
    if aqi <= 150:
        return "Unhealthy for Sensitive"
    if aqi <= 200:
        return "Unhealthy"
    if aqi <= 300:
        return "Very Unhealthy"
    return "Hazardous"


def recommendation_for_aqi(aqi: float) -> str:
    if aqi <= 100:
        return "Safe for most people; enjoy outdoor activity."
    if aqi <= 150:
        return "Sensitive groups should limit prolonged outdoor exertion."
    if aqi <= 200:
        return "Avoid intensive outdoor exercise. Wear a mask."
    return "Stay indoors and use air purifiers."


def fetch_city_aqi(city: str = "Delhi") -> dict:
    if OPENWEATHER_KEY:
        weather_url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={OPENWEATHER_KEY}&units=metric"
        r = requests.get(weather_url, timeout=10)
        if r.ok:
            data = r.json()
            coords = data.get("coord", {})
            return {
                "city": city,
                "temperature": data["main"]["temp"],
                "humidity": data["main"]["humidity"],
                "wind_speed": data["wind"]["speed"],
                "pressure": data["main"]["pressure"],
                "lat": coords.get("lat", 0),
                "lon": coords.get("lon", 0),
                "aqi": data.get("aqi", 95),
            }
    if WAQI_TOKEN:
        waqi_url = f"https://api.waqi.info/feed/{city}/?token={WAQI_TOKEN}"
        r = requests.get(waqi_url, timeout=10)
        if r.ok:
            payload = r.json()
            iaqi = payload.get("data", {}).get("iaqi", {})
            return {
                "city": city,
                "temperature": iaqi.get("t", {}).get("v", 25.0),
                "humidity": iaqi.get("h", {}).get("v", 55.0),
                "wind_speed": iaqi.get("w", {}).get("v", 3.0),
                "pressure": iaqi.get("p", {}).get("v", 1015.0),
                "lat": payload.get("data", {}).get("city", {}).get("geo", [0, 0])[0],
                "lon": payload.get("data", {}).get("city", {}).get("geo", [0, 0])[1],
                "aqi": payload.get("data", {}).get("aqi", 95),
            }
    return {
        "city": city,
        "temperature": 27.0,
        "humidity": 60.0,
        "wind_speed": 3.5,
        "pressure": 1012.0,
        "lat": 28.6139,
        "lon": 77.2090,
        "aqi": 120.0,
    }


def build_heatmap(lat: float, lon: float, aqi: float) -> dict:
    palette = ["#00e400", "#ffff00", "#ff7e00", "#ff0000", "#8f3f97"]
    return {
        "center": {"lat": lat, "lon": lon},
        "zones": [
            {"color": palette[0], "max": 50},
            {"color": palette[1], "max": 100},
            {"color": palette[2], "max": 150},
            {"color": palette[3], "max": 200},
            {"color": palette[4], "max": 500},
        ],
        "focused": {"aqi": aqi, "color": palette[min(int(aqi/100), 4)]},
    }

@router.get("/forecast", response_model=AQIForecast)
def forecast(city: str = "Delhi", current_user=Depends(get_current_user)):
    observed = fetch_city_aqi(city)
    predicted_values = generate_forecast(observed, days=7)
    points: List[AQIPoint] = []
    start = datetime.utcnow()
    for index, value in enumerate(predicted_values):
        date = (start + timedelta(days=index + 1)).strftime("%Y-%m-%d")
        points.append(AQIPoint(date=date, aqi=value, category=aqi_category(value), recommendation=recommendation_for_aqi(value)))
    return AQIForecast(
        city=observed["city"],
        current_aqi=observed["aqi"],
        forecast=points,
        heatmap=build_heatmap(observed["lat"], observed["lon"], observed["aqi"]),
        risk_level=aqi_category(observed["aqi"]),
    )

@router.get("/realtime")
def realtime(city: str = "Delhi"):
    return fetch_city_aqi(city)
