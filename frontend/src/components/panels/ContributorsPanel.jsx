export default function ContributorsPanel({ data }) {
  const max = data.contributors[0]?.commits || 1

  return (
    <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 24, border: "1px solid #1e1e1e" }}>
      <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 20, fontFamily: "monospace" }}>
        Top Contributors
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {data.contributors.map((c, i) => (
          <div key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>

              {/* Avatar + name */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: c.color + "22", border: `2px solid ${c.color}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, color: c.color, fontFamily: "monospace", fontWeight: 700,
                }}>
                  {c.name[0].toUpperCase()}
                </div>
                <span style={{ fontSize: 13, color: "#ccc", fontFamily: "monospace" }}>{c.name}</span>
              </div>

              {/* Stats */}
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: 13, color: c.color, fontFamily: "monospace" }}>
                  {c.commits.toLocaleString()} commits
                </span>
                <span style={{ fontSize: 11, color: "#444", marginLeft: 10, fontFamily: "monospace" }}>
                  +{(c.additions / 1000).toFixed(1)}k lines
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{ height: 4, background: "#1a1a1a", borderRadius: 2 }}>
              <div style={{
                height: "100%",
                width: `${(c.commits / max) * 100}%`,
                background: c.color,
                borderRadius: 2,
                transition: "width 0.8s cubic-bezier(.22,1,.36,1)",
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}