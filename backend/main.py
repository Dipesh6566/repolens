import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from models import AnalyzeRequest, AnalyzeResponse
from github_client import get_repo_data
from analyzer import get_complexity
from ai_summary import generate_summary
import cache

load_dotenv()

app = FastAPI(
    title="RepoLens API",
    description="GitHub Repository Analyzer backend",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("CORS_ORIGIN", "http://localhost:5173")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Health check ──────────────────────────────────────────
@app.get("/")
def root():
    return {"status": "ok", "message": "RepoLens API is running 🚀"}

# ── Main analyze endpoint ─────────────────────────────────
@app.post("/analyze")
def analyze(req: AnalyzeRequest):
    repo_url = req.repo_url.strip()

    # Check cache first
    cached = cache.get(repo_url)
    if cached:
        print(f"Cache hit: {repo_url}")
        return cached

    try:
        print(f"Fetching GitHub data for: {repo_url}")
        repo_data = get_repo_data(repo_url)

        print("Running complexity analysis...")
        complexity = get_complexity(repo_url)

        print("Generating AI summary...")
        ai_summary = generate_summary(repo_data)

        result = {
            **repo_data,
            "complexity": complexity,
            "aiSummary": ai_summary,
        }

        # Save to cache
        cache.set(repo_url, result)

        return result

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        print(f"Error analyzing {repo_url}: {e}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

# ── Cache management ──────────────────────────────────────
@app.delete("/cache")
def clear_cache():
    cache.clear_all()
    return {"message": "Cache cleared"}

@app.delete("/cache/{repo_path:path}")
def clear_repo_cache(repo_path: str):
    cache.clear(repo_path)
    return {"message": f"Cache cleared for {repo_path}"}

# ── Run ───────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.getenv("PORT", 8000)), reload=True)