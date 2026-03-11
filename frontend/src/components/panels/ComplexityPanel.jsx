const RISK_COLOR = { high: "#ff6b6b", medium: "#ffd93d", low: "#6bcb77" }

export default function ComplexityPanel({ data }) {
  const max = data.complexity[0]?.score || 1

  return (
    <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 24, border: "1px solid #1e1e1e" }}>
      <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 4, fontFamily: "monospace" }}>
        Cyclomatic Complexity
      </div>
      <div style={{ fontSize: 11, color: "#333", marginBottom: 20, fontFamily: "monospace" }}>
        Higher score = more complex = harder to maintain
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {data.complexity.map((f, i) => {
          const color = RISK_COLOR[f.risk]
          return (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "#999", fontFamily: "'JetBrains Mono', monospace" }}>
                  {f.file}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{
                    fontSize: 10, padding: "2px 8px",
                    background: color + "22", color,
                    border: `1px solid ${color}44`,
                    borderRadius: 20, fontFamily: "monospace"
                  }}>
                    {f.risk}
                  </span>
                  <span style={{ fontSize: 13, color, fontFamily: "monospace", width: 28, textAlign: "right" }}>
                    {f.score}
                  </span>
                </div>
              </div>
              <div style={{ height: 5, background: "#1a1a1a", borderRadius: 3 }}>
                <div style={{
                  height: "100%",
                  width: `${(f.score / max) * 100}%`,
                  background: color, borderRadius: 3,
                  transition: "width 0.8s cubic-bezier(.22,1,.36,1)"
                }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}