import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db import db_ping

app = FastAPI(title="Generic FastAPI Backend", version="0.1.0")

# CORS
origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/db/health")
def db_health():
    # raises if not healthy -> Docker healthcheck will fail
    db_ping()
    return {"db": "ok"}