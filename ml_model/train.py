import os
from pathlib import Path
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import mean_absolute_error
import pickle

ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / 'data' / 'aqi.csv'
MODEL_PATH = ROOT / 'model.pkl'
SCALER_PATH = ROOT / 'scaler.pkl'


def build_dataset() -> pd.DataFrame:
    if DATA_PATH.exists():
        print('Loading dataset from', DATA_PATH)
        df = pd.read_csv(DATA_PATH)
    else:
        print('No local dataset found. Creating synthetic AQI dataset.')
        dates = pd.date_range(end=pd.Timestamp.today(), periods=180, freq='D')
        df = pd.DataFrame({
            'date': dates,
            'temperature': np.random.normal(28, 5, len(dates)),
            'humidity': np.random.normal(55, 15, len(dates)).clip(10, 100),
            'wind_speed': np.random.normal(3.5, 1.2, len(dates)).clip(0, 10),
            'pressure': np.random.normal(1013, 7, len(dates)),
            'previous_aqi': np.random.normal(110, 50, len(dates)).clip(10, 450),
        })
        df['aqi'] = (0.4 * df['temperature'] + 0.3 * df['humidity'] - 2 * df['wind_speed'] + 0.25 * df['previous_aqi'] + np.random.normal(0, 12, len(dates))).clip(10, 500)
    return df


def train():
    df = build_dataset()
    df = df.dropna()
    if 'date' in df.columns:
        df['day_of_year'] = pd.to_datetime(df['date']).dt.dayofyear
    feature_cols = ['temperature', 'humidity', 'wind_speed', 'pressure', 'previous_aqi', 'day_of_year']
    X = df[feature_cols].fillna(method='ffill').fillna(0)
    y = df['aqi']
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

    model = RandomForestRegressor(n_estimators=150, random_state=42, n_jobs=-1)
    model.fit(X_train, y_train)
    preds = model.predict(X_test)

    mae = mean_absolute_error(y_test, preds)
    print('Model MAE:', mae)

    with open(MODEL_PATH, 'wb') as f:
        pickle.dump(model, f)
    with open(SCALER_PATH, 'wb') as f:
        pickle.dump(scaler, f)

    print('Saved model to', MODEL_PATH)
    print('Saved scaler to', SCALER_PATH)


if __name__ == '__main__':
    os.makedirs(ROOT / 'data', exist_ok=True)
    train()
