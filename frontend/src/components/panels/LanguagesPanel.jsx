import DonutChart from '../charts/DonutChart'

export default function LanguagesPanel({ data }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{
        background: "#0a0a0a", borderRadius: 12, padding: 24,
        border: "1px solid #1e1e1e", display: "flex",
        alignItems: "center", gap: 40, flexWrap: "wrap"
      }}>

        <DonutChart data={data.languages} size={160} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, minWidth: 200 }}>
          {data.languages.map((l, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: l.color, flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: 13, color: "#ccc", fontFamily: "monospace" }}>{l.name}</span>
              <div style={{ flex: 2, height: 6, background: "#1a1a1a", borderRadius: 3 }}>
                <div style={{
                  height: "100%", width: `${l.pct}%`,
                  background: l.color, borderRadius: 3,
                  transition: "width 0.8s cubic-bezier(.22,1,.36,1)"
                }} />
              </div>
              <span style={{ fontSize: 13, color: l.color, fontFamily: "monospace", width: 40, textAlign: "right" }}>
                {l.pct}%
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}