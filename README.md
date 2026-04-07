# ATMOSYNC

ATMOSYNC is a full-stack, AI-powered air quality intelligence platform with AQI forecasting, health risk analysis, real-time pollution mapping, gamification, and futuristic visualizations.

## Project Structure

- `backend/` - FastAPI backend with auth, AQI and health APIs, gamification, and news.
- `frontend/` - React + Tailwind frontend with 3D effects and live dashboard.
- `ml_model/` - Model training code, dataset folder, and saved artifacts.

## Features

- Secure authentication with JWT
- Real-time AQI & weather ingestion via OpenWeather / WAQI APIs
- 7-day AQI forecasting using machine learning
- Health risk recommendations based on user profile
- Interactive pollution heatmap with Leaflet
- Future pollution simulation via 3D visualization
- Gamified eco actions, levels, and progress tracking
- News feed and smart alerts
- Voice assistant guidance

## Setup

### Backend

1. Navigate to the backend folder:
   ```bash
   cd "c:\Users\tubaa\OneDrive\Desktop\my project\backend"
   ```
2. Create a Python environment and install dependencies:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Copy environment variables:
   ```bash
   copy .env.example .env
   ```
4. Update `.env` with your API keys and database URL.
5. Run the backend server:
   ```bash
   python -m backend.main
   ```

### Frontend

1. Navigate to the frontend folder:
   ```bash
   cd "c:\Users\tubaa\OneDrive\Desktop\my project\frontend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the frontend env file:
   ```bash
   copy .env.example .env
   ```
4. Start the app:
   ```bash
   npm run dev
   ```

### ML Training

1. If you have a Kaggle dataset, place it at `ml_model/data/aqi.csv`.
2. Install Python dependencies from the backend environment.
3. Run training:
   ```bash
   python ml_model/train.py
   ```
4. The trained `model.pkl` and `scaler.pkl` will be created in `ml_model/`.

## Deployment

### Recommended stack

- Backend: deploy FastAPI on a container or cloud VM with PostgreSQL
- Frontend: deploy Vite build via Netlify, Vercel, or static host
- Database: managed PostgreSQL for scale
- API keys: store secrets securely in environment variables

### Production build

- Frontend:
  ```bash
  npm run build
  ```
- Backend: run with Uvicorn or Gunicorn behind a reverse proxy

## Notes

- Use `VITE_API_URL` to point the frontend to the backend API.
- The app is built to support global cities and multi-language extension.
- For maximum accuracy, supply a real AQI dataset in `ml_model/data/aqi.csv`.
