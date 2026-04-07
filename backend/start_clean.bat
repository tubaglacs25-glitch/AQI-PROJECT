@echo off
echo Cleaning Python cache files...
rd /s /q __pycache__
rd /s /q routers\__pycache__
rd /s /q schemas\__pycache__
rd /s /q utils\__pycache__

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Starting server...
uvicorn main:app --reload --host 0.0.0.0 --port 8000
