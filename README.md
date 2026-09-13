# ⬡ RepoLens

> **A GitHub Repository Analyzer that turns repository data into actionable insights through interactive visualizations, code analysis, and AI-powered summaries.**

[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Language-Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 📌 Overview

**RepoLens** is a full-stack GitHub repository analysis application designed to help developers understand the structure, activity, contributors, and code characteristics of public GitHub repositories.

Instead of manually exploring multiple GitHub pages, RepoLens brings important repository insights together into a single interactive dashboard.

It combines the **GitHub REST API**, **React**, **FastAPI**, **code complexity analysis**, and **AI-powered summaries** to provide a deeper view of a repository.

---

## ✨ Features

### 📊 Repository Analytics

- Commit activity visualization covering up to 24 months
- Contributor breakdown and statistics
- Programming language distribution
- Repository file structure visualization
- Repository mind map / file tree view

### 🧠 AI-Powered Analysis

- AI-generated repository summaries
- Supports **Groq** or **OpenAI** as the AI provider
- Converts repository information into easier-to-understand insights

### ⚠️ Code Analysis

- Cyclomatic complexity analysis
- Code complexity insights using `radon`
- Helps identify potentially complex areas of a codebase

### 🔌 Extensible Architecture

- Plugin-based dashboard architecture
- New analysis panels can be added without restructuring the entire application
- Designed to make future features easier to integrate

---

## 🏗️ Architecture

RepoLens follows a **frontend + backend architecture**:

```text
                    ┌─────────────────────┐
                    │     GitHub Repo     │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   GitHub REST API   │
                    └──────────┬──────────┘
                               │
                               ▼
┌──────────────────┐   ┌─────────────────────┐
│                  │   │                     │
│  React Frontend  │◄──►│  FastAPI Backend   │
│                  │   │                     │
└────────┬─────────┘   └──────────┬──────────┘
         │                        │
         │                        ├── Repository Analysis
         │                        ├── Contributor Analysis
         │                        ├── Code Complexity
         │                        └── AI Integration
         │
         ▼
┌──────────────────────────────┐
│ Interactive Dashboard        │
│                              │
│ • Charts                     │
│ • Contributors               │
│ • Languages                  │
│ • Complexity                 │
│ • File Tree / Mind Map       │
│ • AI Summary                 │
└──────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, Vite, Recharts, Tailwind CSS |
| **Backend** | Python, FastAPI |
| **AI** | Groq / OpenAI |
| **Repository Data** | GitHub REST API |
| **Code Analysis** | Radon |
| **Development** | Git, GitHub |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Python 3.x**
- **Node.js**
- **npm**
- **Git**

---

### 1. Clone the repository

```bash
git clone https://github.com/Dipesh6566/repolens.git
cd repolens
```

---

### 2. Set up the backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows:**

```bash
venv\Scripts\activate
```

**macOS / Linux:**

```bash
source venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Create your environment file:

```bash
cp .env.example .env
```

Then add the required API keys to `.env`.

Start the backend:

```bash
python main.py
```

---

### 3. Set up the frontend

Open another terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

### 4. Open RepoLens

Once the frontend is running, open:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

Create:

```text
backend/.env
```

using:

```text
backend/.env.example
```

Configure the following variables:

| Variable | Description |
|---|---|
| `GITHUB_TOKEN` | GitHub Personal Access Token |
| `GROQ_API_KEY` | Groq API key |
| `AI_PROVIDER` | AI provider: `groq` or `openai` |

> **Security:** Never commit your `.env` file or expose API keys publicly.

---

## 🔌 Plugin System

RepoLens uses a plugin-based architecture for dashboard panels.

Adding a new panel involves:

### 1. Create the panel

```text
frontend/src/components/panels/YourPanel.jsx
```

### 2. Register the panel

```text
frontend/src/plugins/registry.js
```

### 3. Add the panel to the dashboard

Update:

```text
frontend/src/components/Dashboard.jsx
```

This structure makes it easier to extend RepoLens with additional repository analysis features.

---

## 🧠 Technical Highlights

RepoLens brings together several concepts commonly used in modern software applications:

- REST API integration
- Full-stack frontend/backend communication
- GitHub API data processing
- Data visualization
- Code complexity analysis
- AI API integration
- Environment-based configuration
- Modular/plugin-based architecture
- React component-based UI development
- FastAPI backend development

---

## 🗺️ Roadmap

Planned improvements include:

- [ ] Dependency graph using D3 force-directed visualization
- [ ] Pull request merge-time heatmap
- [ ] Code churn risk map
- [ ] Live AI chat — ask questions about a repository
- [ ] Compare two repositories side by side
- [ ] Export analysis reports as PDF

---

## 📂 Project Structure

```text
repolens/
│
├── backend/
│   ├── ...
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── plugins/
│   │   └── ...
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## 🎯 Project Goal

RepoLens was built to explore how repository data can be collected, processed, analyzed, and presented through a modern full-stack application.

The project also serves as a practical implementation of concepts involving:

**Frontend Development → Backend APIs → External API Integration → Data Analysis → Visualization → AI Integration**

---

## 👨‍💻 Author

**Dipesh Patel**

B.Tech Computer Science Student @ Parul University  
Aspiring MERN Stack Developer

- 🐙 GitHub: [Dipesh6566](https://github.com/Dipesh6566)
- 💼 LinkedIn: [Dipesh Patel](https://www.linkedin.com/in/dipeshpatel6566)

---

## 📄 License

This project is licensed under the **MIT License**.
