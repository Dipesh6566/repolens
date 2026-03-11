from pydantic import BaseModel
from typing import List, Optional

# ── Request ──────────────────────────────────────────────
class AnalyzeRequest(BaseModel):
    repo_url: str          # e.g. "https://github.com/vercel/next.js"

# ── Sub-models ───────────────────────────────────────────
class RepoMeta(BaseModel):
    name: str
    description: Optional[str] = ""
    stars: int
    forks: int
    issues: int
    watchers: int
    license: Optional[str] = "N/A"
    created: str
    updated: str
    size: str
    defaultBranch: str

class LanguageStat(BaseModel):
    name: str
    pct: float
    color: str

class CommitStat(BaseModel):
    month: str
    count: int
    additions: int
    deletions: int

class Contributor(BaseModel):
    name: str
    commits: int
    additions: int
    color: str

class ComplexityResult(BaseModel):
    file: str
    score: int
    risk: str              # "low" | "medium" | "high"

class MindMapNode(BaseModel):
    label: str
    color: Optional[str] = None
    children: Optional[List["MindMapNode"]] = []

MindMapNode.model_rebuild()

class MindMap(BaseModel):
    root: str
    children: List[MindMapNode]

class AISummary(BaseModel):
    tldr: str
    architecture: str
    techStack: List[str]
    highlights: List[str]
    healthScore: int
    maintainability: str
    activity: str

# ── Final response ────────────────────────────────────────
class AnalyzeResponse(BaseModel):
    meta: RepoMeta
    languages: List[LanguageStat]
    commits: List[CommitStat]
    contributors: List[Contributor]
    complexity: List[ComplexityResult]
    mindmap: MindMap
    aiSummary: AISummary