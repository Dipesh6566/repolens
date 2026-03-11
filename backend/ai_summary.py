import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

PROMPT = """
You are a senior software engineer analyzing a GitHub repository.
Given the repo metadata below, return a JSON object with EXACTLY these fields:

{{
  "tldr": "one sentence summary of what this repo does",
  "architecture": "2-3 sentences about the architecture and code structure",
  "techStack": ["list", "of", "main", "technologies"],
  "highlights": ["4 interesting technical highlights or notable decisions"],
  "healthScore": <integer 0-100>,
  "maintainability": "Low | Medium | High",
  "activity": "Inactive | Low | Active | Very Active"
}}

Repo data:
{repo_data}

Return ONLY the JSON object. No markdown, no explanation, no backticks.
"""

def generate_summary(repo_data: dict) -> dict:
    provider = os.getenv("AI_PROVIDER", "groq").lower()

    summary_input = {
        "name": repo_data["meta"]["name"],
        "description": repo_data["meta"]["description"],
        "stars": repo_data["meta"]["stars"],
        "languages": [l["name"] for l in repo_data["languages"]],
        "top_contributors": [c["name"] for c in repo_data["contributors"][:3]],
        "license": repo_data["meta"]["license"],
        "created": repo_data["meta"]["created"],
        "updated": repo_data["meta"]["updated"],
        "open_issues": repo_data["meta"]["issues"],
    }

    prompt = PROMPT.format(repo_data=json.dumps(summary_input, indent=2))

    try:
        if provider == "groq":
            client = Groq(api_key=os.getenv("GROQ_API_KEY"))
            response = client.chat.completions.create(
                model="llama3-70b-8192",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3,
                max_tokens=800,
            )
            raw = response.choices[0].message.content.strip()

        elif provider == "openai":
            from openai import OpenAI
            client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.3,
                max_tokens=800,
            )
            raw = response.choices[0].message.content.strip()

        else:
            raise ValueError(f"Unknown AI provider: {provider}")

        # Strip markdown fences if model adds them anyway
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]

        return json.loads(raw)

    except Exception as e:
        print(f"AI summary error: {e}")
        return {
            "tldr": repo_data["meta"]["description"] or "No summary available.",
            "architecture": "Could not generate architecture summary.",
            "techStack": [l["name"] for l in repo_data["languages"][:5]],
            "highlights": ["Open source project", f"{repo_data['meta']['stars']} stars on GitHub"],
            "healthScore": 50,
            "maintainability": "Medium",
            "activity": "Active",
        }