"""
Main FastAPI application.
This file imports routes from different team members and combines them.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pathlib import Path
from database.database import init_db
from routes import spyros_routes, loukas_routes

# Create FastAPI app
app = FastAPI(
    title="Discussions API",
    description="Example API showing parallel development workflow",
    version="1.0.0"
)

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database on startup
@app.on_event("startup")
def startup_event():
    """Initialize database tables on application startup."""
    init_db()


# Include routers from different team members
# Each team member works on their own route file independently
# Prefix all API routes with /api
app.include_router(spyros_routes.router, prefix="/api")
app.include_router(loukas_routes.router, prefix="/api")

# Serve static files from frontend/dist directory
frontend_dist = Path(__file__).parent.parent / "frontend" / "dist"
if frontend_dist.exists():
    # Mount static files (CSS, JS, images, etc.)
    app.mount("/assets", StaticFiles(directory=str(frontend_dist / "assets")), name="assets")
    
    # Serve static files like vite.svg
    static_files = StaticFiles(directory=str(frontend_dist))
    app.mount("/static", static_files, name="static")
    
    # Serve index.html for all non-API routes (SPA routing)
    @app.get("/{full_path:path}")
    def serve_spa(full_path: str):
        """Serve the React app for all non-API routes."""
        # Don't serve index.html for API routes, docs, or static assets
        if full_path.startswith(("api/", "docs", "openapi.json", "redoc", "assets/", "static/")):
            return {"detail": "Not found"}
        
        index_path = frontend_dist / "index.html"
        if index_path.exists():
            return FileResponse(str(index_path))
        return {"detail": "Frontend not built. Run 'npm run build' in frontend directory."}


@app.get("/api")
def api_root():
    """API root endpoint with API information."""
    return {
        "message": "Discussions API",
        "description": "Example API demonstrating parallel development",
        "docs": "/docs",
        "endpoints": {
            "posts": "/api/posts",
            "comments": "/api/comments"
        }
    }

