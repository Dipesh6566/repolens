import BarChart from '../charts/BarChart'

export default function CommitsPanel({ data }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Monthly commits */}
      <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 24, border: "1px solid #1e1e1e" }}>
        <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 16, fontFamily: "monospace" }}>
          Monthly Commits
        </div>
        <BarChart data={data.commits} xKey="month" yKey="count" color="#ff6b6b" height={180} />
      </div>

      {/* Additions vs Deletions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 20, border: "1px solid #1e1e1e" }}>
          <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 16, fontFamily: "monospace" }}>
            Lines Added
          </div>
          <BarChart data={data.commits} xKey="month" yKey="additions" color="#6bcb77" height={120} />
        </div>
        <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 20, border: "1px solid #1e1e1e" }}>
          <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 2, marginBottom: 16, fontFamily: "monospace" }}>
            Lines Deleted
          </div>
          <BarChart data={data.commits} xKey="month" yKey="deletions" color="#ff6b6b" height={120} />
        </div>
      </div>

    </div>
  )
}