import os
import tempfile
import subprocess
from github import Github
from dotenv import load_dotenv

load_dotenv()

def _risk(score: int) -> str:
    if score >= 25:   return "high"
    if score >= 15:   return "medium"
    return "low"

def get_complexity(repo_url: str) -> list[dict]:
    """
    Fetches Python files from the repo and runs radon cyclomatic complexity.
    For non-Python repos, returns a static structure based on file names.
    """
    token = os.getenv("GITHUB_TOKEN")
    g = Github(token)

    # Parse repo
    url = repo_url.strip().rstrip("/")
    if "github.com" in url:
        parts = url.split("github.com/")[-1].split("/")
        owner, name = parts[0], parts[1].replace(".git", "")
    else:
        owner, name = url.split("/")

    repo = g.get_repo(f"{owner}/{name}")
    results = []

    try:
        # Get all files recursively
        tree = repo.get_git_tree(repo.default_branch, recursive=True).tree
        py_files = [f for f in tree if f.path.endswith(".py") and f.type == "blob"][:10]

        if not py_files:
            # Non-Python repo: estimate complexity from file names heuristically
            all_files = [f for f in tree if f.type == "blob" and
                         any(f.path.endswith(ext) for ext in [".ts", ".tsx", ".js", ".jsx"])][:10]
            for f in all_files:
                # Rough heuristic: longer paths = more complex
                score = min(50, max(5, len(f.path.split("/")) * 7 + len(f.path) // 8))
                results.append({"file": f.path, "score": score, "risk": _risk(score)})
            return sorted(results, key=lambda x: -x["score"])

        # For Python files: download and run radon
        with tempfile.TemporaryDirectory() as tmpdir:
            for f in py_files:
                try:
                    content = repo.get_contents(f.path)
                    fpath = os.path.join(tmpdir, f.path.replace("/", "_"))
                    with open(fpath, "wb") as fp:
                        fp.write(content.decoded_content)

                    out = subprocess.run(
                        ["radon", "cc", fpath, "-s", "-a"],
                        capture_output=True, text=True
                    )
                    # Parse average complexity from radon output
                    for line in out.stdout.splitlines():
                        if "Average complexity" in line:
                            try:
                                score = int(float(line.split(":")[-1].strip().split()[0]))
                                results.append({"file": f.path, "score": score, "risk": _risk(score)})
                            except Exception:
                                pass
                except Exception:
                    continue

    except Exception as e:
        print(f"Complexity analysis error: {e}")

    # Fallback if nothing worked
    if not results:
        results = [{"file": "Unable to analyze", "score": 0, "risk": "low"}]

    return sorted(results, key=lambda x: -x["score"])