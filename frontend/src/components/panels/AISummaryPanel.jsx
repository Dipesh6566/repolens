export default function AISummaryPanel({ data }) {
  const ai = data.aiSummary

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* TL;DR */}
      <div style={{
        background: "linear-gradient(135deg, #0f0a0a, #0a0a0f)",
        borderRadius: 12, padding: 24, border: "1px solid #ff6b6b33"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span style={{ fontSize: 16 }}>✦</span>
          <span style={{ fontSize: 11, color: "#ff6b6b", textTransform: "uppercase", letterSpacing: 2, fontFamily: "monospace" }}>
            AI Analysis
          </span>
        </div>
        <div style={{ fontSize: 14, color: "#ddd", lineHeight: 1.8 }}>{ai.tldr}</div>
      </div>

      {/* Health + Stack */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

        <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 20, border: "1px solid #1e1e1e" }}>
          <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12, fontFamily: "monospace" }}>
            Health Score
          </div>
          <div style={{ fontSize: 52, fontFamily: "'Space Mono', monospace", color: "#6bcb77", fontWeight: 700, lineHeight: 1 }}>
            {ai.healthScore}
          </div>
          <div style={{ fontSize: 11, color: "#555", fontFamily: "monospace", marginTop: 4 }}>out of 100</div>
          <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[["Maintainability", ai.maintainability], ["Activity", ai.activity]].map(([k, v], i) => (
              <span key={i} style={{
                fontSize: 10, padding: "3px 10px",
                background: "#1a1a1a", border: "1px solid #2a2a2a",
                borderRadius: 20, color: "#888", fontFamily: "monospace"
              }}>
                {v}
              </span>
            ))}
          </div>
        </div>

        <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 20, border: "1px solid #1e1e1e" }}>
          <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12, fontFamily: "monospace" }}>
            Tech Stack
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {ai.techStack.map((t, i) => (
              <span key={i} style={{
                fontSize: 11, padding: "4px 10px",
                background: "#4d96ff18", border: "1px solid #4d96ff44",
                borderRadius: 20, color: "#4d96ff", fontFamily: "monospace"
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Architecture + Highlights */}
      <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 20, border: "1px solid #1e1e1e" }}>
        <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12, fontFamily: "monospace" }}>
          Architecture
        </div>
        <div style={{ fontSize: 13, color: "#777", lineHeight: 1.8, marginBottom: 16 }}>
          {ai.architecture}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ai.highlights.map((h, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ color: "#ff6b6b", marginTop: 2, flexShrink: 0 }}>▸</span>
              <span style={{ fontSize: 13, color: "#aaa" }}>{h}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}