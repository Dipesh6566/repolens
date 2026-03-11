// ============================================================
// PLUGIN REGISTRY
// To add a new panel:
//   1. Add an entry here
//   2. Create the panel component in components/panels/
//   3. Add a case in components/Dashboard.jsx
// That's it. Nothing else needs to change.
// ============================================================

export const PLUGIN_REGISTRY = {
  overview: {
    id:       "overview",
    label:    "Overview",
    icon:     "⬡",
    category: "core",
  },
  commits: {
    id:       "commits",
    label:    "Commits",
    icon:     "◈",
    category: "activity",
  },
  contributors: {
    id:       "contributors",
    label:    "Contributors",
    icon:     "◉",
    category: "activity",
  },
  languages: {
    id:       "languages",
    label:    "Languages",
    icon:     "◐",
    category: "code",
  },
  complexity: {
    id:       "complexity",
    label:    "Complexity",
    icon:     "◬",
    category: "code",
  },
  mindmap: {
    id:       "mindmap",
    label:    "Mind Map",
    icon:     "❋",
    category: "visual",
    badge:    "NEW",
  },
  ai: {
    id:       "ai",
    label:    "AI Summary",
    icon:     "✦",
    category: "ai",
  },
}

// ── Future plugins (uncomment when ready) ────────────────
// depgraph: { id: "depgraph", label: "Dep Graph",   icon: "⬡", category: "visual", badge: "SOON" },
// prheatmap: { id: "prheatmap", label: "PR Heatmap", icon: "◫", category: "activity", badge: "SOON" },
// churn:    { id: "churn",    label: "Code Churn",  icon: "↻", category: "code",   badge: "SOON" },
// chat:     { id: "chat",     label: "Ask AI",      icon: "✧", category: "ai",     badge: "SOON" },