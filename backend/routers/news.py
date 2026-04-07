import os
from fastapi import APIRouter
import requests

router = APIRouter()
NEWSAPI_KEY = os.getenv("NEWSAPI_KEY", "")

@router.get("/latest")
def latest_news(q: str = "air pollution"):
    if NEWSAPI_KEY:
        url = f"https://newsapi.org/v2/everything?q={q}&language=en&pageSize=5&apiKey={NEWSAPI_KEY}"
        resp = requests.get(url, timeout=10)
        if resp.ok:
            items = resp.json().get("articles", [])
            return [{"title": article["title"], "url": article["url"], "source": article["source"]["name"]} for article in items]
    return [
        {"title": "Urban planners deploy AI to reduce pollution hotspots", "url": "https://example.com/air-quality-ai", "source": "Future City News"},
        {"title": "Breathing easier: community masks and transit action", "url": "https://example.com/eco-action", "source": "Green Pulse"},
    ]

@router.get("/alerts")
def alerts(aqi: float = 120.0):
    if aqi >= 300:
        return [{"message": "Hazardous AQI today. Avoid all outdoor activity.", "severity": "critical"}]
    if aqi >= 200:
        return [{"message": "Very unhealthy AQI expected. Keep windows closed.", "severity": "warning"}]
    if aqi >= 150:
        return [{"message": "Unhealthy AQI for sensitive groups. Use protective masks.", "severity": "warning"}]
    return [{"message": "Air quality is usable with caution. Stay informed.", "severity": "info"}]
