from fastapi import FastAPI, WebSocket, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from .database import Base, engine, SessionLocal
from . import models
models.Base.metadata.create_all(bind=engine)

# Create tables in DB
Base.metadata.create_all(bind=engine)

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to NestLink!"}

@app.websocket("/ws/chat")
async def chat_endpoint(websocket: WebSocket):
    await websocket.accept()
    while True:
        data = await websocket.receive_text()
        await websocket.send_text(f"You said: {data}")

# Dependency: get a DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# New route to test DB connection
@app.get("/db-check")
def read_root(db: Session = Depends(get_db)):
    result = db.execute(text("SELECT DATABASE();")).fetchone()
    return {"connected_to": result[0]}


from fastapi import Depends
from sqlalchemy.orm import Session
from .database import SessionLocal
from . import models

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/test-user")
def create_user(db: Session = Depends(get_db)):
    user = models.User(username="sawan", password="secret123")
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"id": user.id, "username": user.username}
