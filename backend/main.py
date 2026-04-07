import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from database import engine, Base
from routers import auth, aqi, health, gamification, news

load_dotenv()
Base.metadata.create_all(bind=engine)

app = FastAPI(title="ATMOSYNC API", description="Advanced AQI forecasting, health analytics, and real-time air quality services.")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(aqi.router, prefix="/aqi", tags=["aqi"])
app.include_router(health.router, prefix="/health", tags=["health"])
app.include_router(gamification.router, prefix="/gamification", tags=["gamification"])
app.include_router(news.router, prefix="/news", tags=["news"])

@app.get("/status")
def status():
    return {"status": "ok", "app": "ATMOSYNC"}
