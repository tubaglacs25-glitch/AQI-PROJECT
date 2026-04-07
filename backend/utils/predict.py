import os
import pickle
import numpy as np
from pathlib import Path
from sklearn.ensemble import RandomForestRegressor

MODEL_PATH = Path(__file__).resolve().parent.parent / "ml_model" / "model.pkl"
SCALER_PATH = Path(__file__).resolve().parent.parent / "ml_model" / "scaler.pkl"


def load_ml_artifacts():
    if MODEL_PATH.exists() and SCALER_PATH.exists():
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
        with open(SCALER_PATH, "rb") as f:
            scaler = pickle.load(f)
        return model, scaler
    return None, None


def generate_forecast(observed: dict, days: int = 7):
    model, scaler = load_ml_artifacts()
    features = [
        observed.get("temperature", 25.0),
        observed.get("humidity", 55.0),
        observed.get("wind_speed", 3.0),
        observed.get("pressure", 1015.0),
        observed.get("aqi", 80.0),
    ]
    if model is None or scaler is None:
        trend = observed.get("aqi", 80.0)
        return [max(0, min(500, trend + (i * 6))) for i in range(days)]

    forecast = []
    current = np.array(features).reshape(1, -1)
    for i in range(days):
        scaled = scaler.transform(current)
        prediction = model.predict(scaled)[0]
        forecast.append(float(max(0, min(500, prediction))))
        current = np.roll(current, -1)
        current[0, -1] = prediction
    return forecast
