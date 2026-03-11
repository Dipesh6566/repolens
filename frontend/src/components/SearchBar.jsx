const SUGGESTIONS = ["vercel/next.js", "facebook/react", "microsoft/vscode"]

export default function SearchBar({ onAnalyze, loading }) {
  const handleSubmit = (url) => {
    if (url.trim()) onAnalyze(url.trim())
  }

  return (
    <div style={{ padding: "32px 28px 24px", borderBottom: "1px solid #0f0f0f" }}>

      <div style={{ maxWidth: 680, display: "flex", gap: 10 }}>

        {/* Input */}
        <div style={{
          flex: 1, display: "flex", alignItems: "center", gap: 10,
          background: "#0d0d0d", border: "1px solid #1e1e1e",
          borderRadius: 8, padding: "10px 16px"
        }}>
          <span style={{ color: "#333", fontSize: 13, flexShrink: 0 }}>github.com/</span>
          <input
            id="repo-input"
            placeholder="owner/repository"
            onKeyDown={e => e.key === "Enter" && handleSubmit(e.target.value)}
            style={{
              flex: 1, background: "none", border: "none", outline: "none",
              color: "#f0f0f0", fontSize: 13,
              fontFamily: "'JetBrains Mono', monospace"
            }}
          />
        </div>

        {/* Button */}
        <button
          onClick={() => {
            const val = document.getElementById("repo-input").value
            handleSubmit(val)
          }}
          disabled={loading}
          style={{
            background: loading ? "#1a1a1a" : "#ff6b6b",
            color: loading ? "#555" : "#000",
            border: "none", borderRadius: 8,
            padding: "10px 24px", fontSize: 12,
            fontFamily: "'Space Mono', monospace",
            letterSpacing: 2, cursor: loading ? "not-allowed" : "pointer",
            transition: "all 0.2s", whiteSpace: "nowrap"
          }}
        >
          {loading ? "SCANNING..." : "ANALYZE"}
        </button>

      </div>

      {/* Suggestions */}
      {!loading && (
        <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => {
                document.getElementById("repo-input").value = s
                handleSubmit(s)
              }}
              style={{
                fontSize: 10, padding: "3px 10px",
                background: "none", border: "1px solid #1e1e1e",
                borderRadius: 20, color: "#444",
                cursor: "pointer", fontFamily: "monospace"
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

    </div>
  )
}