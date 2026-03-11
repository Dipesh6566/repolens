import MindMapSVG from '../charts/MindMapSVG'

export default function MindMapPanel({ data }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ background: "#0a0a0a", borderRadius: 12, padding: 24, border: "1px solid #1e1e1e" }}>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span style={{ fontSize: 11, color: "#ff6b6b", textTransform: "uppercase", letterSpacing: 2, fontFamily: "monospace" }}>
            Repo File Tree
          </span>
          <span style={{
            fontSize: 10, background: "#ff6b6b22", color: "#ff6b6b",
            padding: "2px 8px", borderRadius: 20, border: "1px solid #ff6b6b44"
          }}>
            VISUAL
          </span>
        </div>

        <div style={{ overflowX: "auto" }}>
          <MindMapSVG data={data.mindmap} />
        </div>

      </div>

      {/* Future upgrades hint */}
      <div style={{
        padding: "12px 16px", background: "#0a0a0a",
        border: "1px dashed #1e1e1e", borderRadius: 12,
        fontSize: 11, color: "#333", fontFamily: "monospace",
        display: "flex", alignItems: "center", gap: 8
      }}>
        <span style={{ color: "#ff6b6b" }}>💡</span>
        Coming soon: drag-to-explore, click-to-open-file, dependency graph overlay
      </div>
    </div>
  )
}