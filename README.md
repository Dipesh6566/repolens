# ⬡ RepoLens

> GitHub Repository Analyzer — visualize commits, contributors, code complexity, and get AI-powered summaries of any public repo.

---

## Features

- 📊 Commit activity charts (24 months)
- 👥 Contributor breakdown
- 🧠 AI-generated repo summary
- 🌐 Language distribution
- ⚠️ Code complexity analysis (cyclomatic)
- 🗺️ Repo mind map / file tree visual
- 🔌 Plugin-based architecture (easy to extend)

---

## Tech Stack

**Frontend** — React + Vite + Recharts + Tailwind  
**Backend** — FastAPI + Python  
**AI** — Groq (free) or OpenAI  
**Data** — GitHub REST API + radon  

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/repolens.git
cd repolens
```

### 2. Backend setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux
pip install -r requirements.txt
cp .env.example .env         # Fill in your API keys
python main.py
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open in browser
```
http://localhost:5173
```

---

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in:

| Variable | Description | Get it from |
|---|---|---|
| `GITHUB_TOKEN` | GitHub PAT | [github.com/settings/tokens](https://github.com/settings/tokens) |
| `GROQ_API_KEY` | Groq AI key | [console.groq.com](https://console.groq.com) |
| `AI_PROVIDER` | `groq` or `openai` | — |

---

## Adding a New Panel (Plugin System)

1. Create `frontend/src/components/panels/YourPanel.jsx`
2. Add entry to `frontend/src/plugins/registry.js`
3. Add a `case` in `frontend/src/components/Dashboard.jsx`

That's it. No other files need to change.

---

## Roadmap

- [ ] Dependency graph (D3 force-directed)
- [ ] PR merge time heatmap
- [ ] Code churn risk map
- [ ] Live AI chat ("ask anything about this repo")
- [ ] Compare two repos side by side
- [ ] Export report as PDF

---

## License

MIT