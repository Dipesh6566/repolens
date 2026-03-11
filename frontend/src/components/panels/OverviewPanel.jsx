import MiniLine from '../charts/MiniLine'

export default function OverviewPanel({ data }) {
  const stats = [
    { label: "Stars",    value: data.meta.stars.toLocaleString(), icon: "★", color: "#ffd93d" },
    { label: "Forks",    value: data.meta.forks.toLocaleString(), icon: "⑂", color: "#4d96ff" },
    { label: "Issues",   value: data.meta.issues,                 icon: "◎", color: "#ff6b6b" },
    { label: "Watchers", value: data.meta.watchers,               icon: "◉", color: "#6bcb77" },
  ]

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* Repo info */}
      <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 24, border: "1px solid #1e1e1e" }}>
        <div style={{ fontSize: 22, fontFamily: "'Space Mono', monospace", color: "#f0f0f0", marginBottom: 8 }}>
          {data.meta.name}
        </div>
        <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6, maxWidth: 600 }}>
          {data.meta.description || "No description provided."}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          {[data.meta.license, data.meta.defaultBranch, data.meta.size].map((t, i) => (
            <span key={i} style={{
              fontSize: 11, padding: "3px 10px",
              background: "#1a1a1a", border: "1px solid #2a2a2a",
              borderRadius: 20, color: "#888", fontFamily: "monospace"
            }}>{t}</span>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: 11, color: "#444", fontFamily: "monospace" }}>
          Created {data.meta.created} · Last updated {data.meta.updated}
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            background: "#0a0a0a",
            border: `1px solid ${s.color}22`,
            borderRadius: 12, padding: "18px 16px"
          }}>
            <div style={{ fontSize: 22, color: s.color, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ fontSize: 24, fontFamily: "'Space Mono', monospace", color: "#f0f0f0", fontWeight: 700 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 11, color: "#555", marginTop: 2, textTransform: "uppercase", letterSpacing: 1 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Commit sparkline */}
      <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 20, border: "1px solid #1e1e1e" }}>
        <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12, fontFamily: "monospace" }}>
          Commit Activity (24 months)
        </div>
        <MiniLine data={data.commits} color="#ff6b6b" height={60} />
      </div>

    </div>
  )
}