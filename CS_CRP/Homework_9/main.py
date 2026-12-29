from fastapi import FastAPI
from fastapi.responses import FileResponse
from pathlib import Path

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent

@app.get("/")
def home():
    return FileResponse(BASE_DIR / "home" / "index.html")

@app.get("/game")
def game():
    return FileResponse(BASE_DIR / "game" / "index.html")

@app.get("/portfolio")
def portfolio():
    return FileResponse(BASE_DIR / "portfolio" / "index.html")

@app.get("/api")
def magical_library():
    return FileResponse(BASE_DIR / "api" / "index.html")

@app.get("/game/{filename:path}")
def game_files(filename: str):
    return FileResponse(BASE_DIR / "game" / filename)

@app.get("/portfolio/{filename:path}")
def portfolio_files(filename: str):
    return FileResponse(BASE_DIR / "portfolio" / filename)

@app.get("/api/{filename:path}")
def api_files(filename: str):
    return FileResponse(BASE_DIR / "api" / filename)
