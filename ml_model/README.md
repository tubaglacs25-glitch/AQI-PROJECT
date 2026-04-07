# ATMOSYNC ML Model

This folder contains the training script for ATMOSYNC's AQI forecasting engine.

## Training

1. Place a real AQI dataset in `ml_model/data/aqi.csv` if available.
   - Expected columns: `date`, `temperature`, `humidity`, `wind_speed`, `pressure`, `previous_aqi`, `aqi`
2. Run:
   ```bash
   python ml_model/train.py
   ```
3. The model and scaler will be saved as `ml_model/model.pkl` and `ml_model/scaler.pkl`.

## Fallback

If no dataset exists, `train.py` creates synthetic training data and trains a Random Forest model automatically.
