import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from src.db.database import create_db_and_tables
from src.dependencies.auth import jwt_auth_middleware

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables from .env file
load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan event handler for application startup/shutdown.
    """
    logger.info("Application starting up, initializing database tables...")
    create_db_and_tables()
    logger.info("Database tables created successfully")
    yield
    logger.info("Application shutting down...")

app = FastAPI(
    title="Todo Application Backend API",
    description="REST API for managing user tasks in a Todo application with JWT authentication",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add JWT authentication middleware
app.middleware("http")(jwt_auth_middleware)

# Include the auth and tasks routers
from src.routers import tasks
from src.routers.auth import router as auth_router
app.include_router(tasks.router, prefix="/api/{user_id}", tags=["tasks"])
app.include_router(auth_router, prefix="/api", tags=["auth"])

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """
    Global exception handler for consistent error responses.
    """
    logger.error(f"Unhandled exception at {request.url.path}: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error occurred"}
    )

@app.get("/")
def read_root():
    logger.info("Root endpoint accessed")
    return {"message": "Welcome to the Todo Application Backend API with Better Auth JWT Authentication"}

@app.get("/health")
def health_check():
    logger.info("Health check endpoint accessed")
    return {"status": "healthy", "app": "todo-backend"}