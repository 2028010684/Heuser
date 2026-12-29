from fastapi import FastAPI
from fastapi.responses import HTMLResponse

app = FastAPI()

@app.get("/", response_class=HTMLResponse)
def home():
    return """
    <html>
        <head>
            <title>My Homework 9</title>
        </head>
        <body>
            <h1>Welcome to My Website!</h1>
            <p>My Homework 9 project is working.</p>
        </body>
    </html>
