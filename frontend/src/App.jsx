import { useState } from 'react'
import SearchBar from './components/SearchBar'
import Dashboard from './components/Dashboard'
import { analyzeRepo } from './api/repoApi'
import { PLUGIN_REGISTRY } from './plugins/registry'

// ── Loading screen ────────────────────────────────────────
function LoadingScreen() {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 28px", gap: 16
    }}>
      <div style={{ display: "flex", gap: 6 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{
            width: 4, height: 24, background: "#ff6b6b", borderRadius: 2,
            animation: "pulse 1.2s ease infinite",
            animationDelay: `${i * 0.15}s`
          }} />
        ))}
      </div>
      <div style={{ fontSize: 11, color: "#333", letterSpacing: 2, fontFamily: "monospace" }}>
        FETCHING REPO DATA...
      </div>
    </div>
  )
}

// ── Empty state ───────────────────────────────────────────
function EmptyState() {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "80px 28px", gap: 16
    }}>
      <div style={{ fontSize: 56, opacity: 0.06 }}>⬡</div>
      <div style={{ fontSize: 11, color: "#2a2a2a", letterSpacing: 3, fontFamily: "monospace" }}>
        PASTE A REPO URL TO BEGIN
      </div>

      {/* Feature grid */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: 12, marginTop: 24, maxWidth: 500
      }}>
        {Object.values(PLUGIN_REGISTRY).map(p => (
          <div key={p.id} style={{
            padding: "12px 14px", background: "#0d0d0d",
            border: "1px solid #141414", borderRadius: 8,
            display: "flex", alignItems: "center", gap: 8
          }}>
            <span style={{ fontSize: 16 }}>{p.icon}</span>
            <span style={{ fontSize: 11, color: "#333" }}>{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Error banner ──────────────────────────────────────────
function ErrorBanner({ message, onDismiss }) {
  return (
    <div style={{
      margin: "16px 28px", padding: "12px 16px",
      background: "#ff6b6b11", border: "1px solid #ff6b6b33",
      borderRadius: 8, display: "flex",
      justifyContent: "space-between", alignItems: "center"
    }}>
      <span style={{ fontSize: 12, color: "#ff6b6b", fontFamily: "monospace" }}>
        ✕ {message}
      </span>
      <button onClick={onDismiss} style={{
        background: "none", border: "none",
        color: "#ff6b6b55", cursor: "pointer", fontSize: 16
      }}>×</button>
    </div>
  )
}

// ── Root App ──────────────────────────────────────────────
export default function App() {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)

  const handleAnalyze = async (repoUrl) => {
    setLoading(true)
    setError(null)
    setData(null)
    try {
      const result = await analyzeRepo(repoUrl)
      setData(result)
    } catch (err) {
      setError(err.message || "Something went wrong. Check the repo URL and try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#f0f0f0" }}>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #141414",
        padding: "16px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 28, height: 28, border: "2px solid #ff6b6b",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, color: "#ff6b6b"
          }}>
            ⬡
          </div>
          <span style={{ fontSize: 14, letterSpacing: 3, color: "#f0f0f0" }}>
            REPO<span style={{ color: "#ff6b6b" }}>LENS</span>
          </span>
          <span style={{ fontSize: 10, color: "#222", fontFamily: "monospace" }}>v0.1.0</span>
        </div>
        <div style={{ fontSize: 10, color: "#2a2a2a", fontFamily: "monospace" }}>
          GitHub Repo Analyzer
        </div>
      </div>

      {/* Search */}
      <SearchBar onAnalyze={handleAnalyze} loading={loading} />

      {/* Error */}
      {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

      {/* Content */}
      {loading  && <LoadingScreen />}
      {!loading && data  && <Dashboard data={data} />}
      {!loading && !data && !error && <EmptyState />}

    </div>
  )
}