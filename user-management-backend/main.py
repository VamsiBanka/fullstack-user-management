############1st iteration

# from fastapi import FastAPI
# from .database import engine, Base
# from .routers import users

# Base.metadata.create_all(bind=engine)

# app = FastAPI(title="User Management API")

# app.include_router(users.router)


########2nd iteration

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import users, auth

# Create DB tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(title="User Management API")

# ⭐ ADD CORS HERE ⭐
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
