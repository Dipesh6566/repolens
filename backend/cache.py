import json
import os
import time
from pathlib import Path

CACHE_DIR = Path(".repolens_cache")
CACHE_TTL = 60 * 60  # 1 hour in seconds

def _cache_path(key: str) -> Path:
    safe = key.replace("/", "_").replace(":", "_")
    return CACHE_DIR / f"{safe}.json"

def get(key: str) -> dict | None:
    path = _cache_path(key)
    if not path.exists():
        return None
    try:
        data = json.loads(path.read_text())
        if time.time() - data["_cached_at"] > CACHE_TTL:
            path.unlink()  # expired
            return None
        return data["payload"]
    except Exception:
        return None

def set(key: str, payload: dict):
    CACHE_DIR.mkdir(exist_ok=True)
    path = _cache_path(key)
    path.write_text(json.dumps({
        "_cached_at": time.time(),
        "payload": payload
    }))

def clear(key: str):
    path = _cache_path(key)
    if path.exists():
        path.unlink()

def clear_all():
    if CACHE_DIR.exists():
        for f in CACHE_DIR.glob("*.json"):
            f.unlink()