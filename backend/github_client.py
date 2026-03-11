import os
import re
from datetime import datetime
from collections import defaultdict
from github import Github
from dotenv import load_dotenv

load_dotenv()

LANGUAGE_COLORS = {
    "TypeScript": "#3178c6", "JavaScript": "#f7df1e", "Python": "#3572A5",
    "Rust": "#dea584",       "Go": "#00ADD8",          "Java": "#b07219",
    "C++": "#f34b7d",        "C": "#555555",            "CSS": "#563d7c",
    "HTML": "#e34c26",       "Ruby": "#701516",         "Swift": "#ffac45",
    "Kotlin": "#A97BFF",     "Shell": "#89e051",        "Vue": "#41b883",
    "Dart": "#00B4AB",       "PHP": "#4F5D95",          "Scala": "#c22d40",
}

def _color(lang: str) -> str:
    return LANGUAGE_COLORS.get(lang, "#888888")

def parse_repo_url(url: str) -> tuple[str, str]:
    """Extract owner and repo name from GitHub URL or 'owner/repo' string."""
    url = url.strip().rstrip("/")
    match = re.search(r"github\.com/([^/]+)/([^/]+)", url)
    if match:
        return match.group(1), match.group(2).replace(".git", "")
    parts = url.split("/")
    if len(parts) == 2:
        return parts[0], parts[1]
    raise ValueError(f"Invalid GitHub URL or repo string: {url}")

def get_repo_data(repo_url: str) -> dict:
    token = os.getenv("GITHUB_TOKEN")
    g = Github(token)

    owner, name = parse_repo_url(repo_url)
    repo = g.get_repo(f"{owner}/{name}")

    # ── Meta ─────────────────────────────────────────────
    license_name = repo.license.name if repo.license else "N/A"
    meta = {
        "name": repo.full_name,
        "description": repo.description or "",
        "stars": repo.stargazers_count,
        "forks": repo.forks_count,
        "issues": repo.open_issues_count,
        "watchers": repo.watchers_count,
        "license": license_name,
        "created": repo.created_at.strftime("%Y-%m-%d"),
        "updated": repo.updated_at.strftime("%Y-%m-%d"),
        "size": f"{repo.size / 1024:.1f} MB",
        "defaultBranch": repo.default_branch,
    }

    # ── Languages ─────────────────────────────────────────
    raw_langs = repo.get_languages()
    total = sum(raw_langs.values()) or 1
    languages = [
        {"name": lang, "pct": round(bytes_ / total * 100, 1), "color": _color(lang)}
        for lang, bytes_ in sorted(raw_langs.items(), key=lambda x: -x[1])
    ][:8]

    # ── Commits (last 24 months) ──────────────────────────
    monthly = defaultdict(lambda: {"count": 0, "additions": 0, "deletions": 0})
    try:
        stats = repo.get_stats_commit_activity()
        if stats:
            for week in stats:
                dt = datetime.fromtimestamp(week.week)
                key = dt.strftime("%b %y")
                monthly[key]["count"] += week.total
    except Exception:
        pass

    commits = [{"month": k, **v} for k, v in list(monthly.items())[-24:]]

    # ── Contributors ──────────────────────────────────────
    colors = ["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#c77dff","#ff9f43","#48dbfb","#ff9ff3"]
    contributors = []
    try:
        for i, c in enumerate(repo.get_stats_contributors() or []):
            contributors.append({
                "name": c.author.login,
                "commits": c.total,
                "additions": sum(w.a for w in c.weeks),
                "color": colors[i % len(colors)],
            })
        contributors = sorted(contributors, key=lambda x: -x["commits"])[:8]
    except Exception:
        pass

    # ── File Tree for Mind Map ────────────────────────────
    def build_tree(path="", depth=0):
        if depth > 2:
            return []
        try:
            contents = repo.get_contents(path)
            nodes = []
            for item in contents[:10]:
                node = {"label": item.name}
                if item.type == "dir":
                    node["label"] += "/"
                    node["children"] = build_tree(item.path, depth + 1)
                nodes.append(node)
            return nodes
        except Exception:
            return []

    mindmap = {"root": repo.full_name, "children": build_tree()}

    return {
        "meta": meta,
        "languages": languages,
        "commits": commits,
        "contributors": contributors,
        "mindmap": mindmap,
    }