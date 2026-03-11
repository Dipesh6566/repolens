import { useState } from 'react'
import Sidebar from './Sidebar'
import OverviewPanel      from './panels/OverviewPanel'
import CommitsPanel       from './panels/CommitsPanel'
import ContributorsPanel  from './panels/ContributorsPanel'
import LanguagesPanel     from './panels/LanguagesPanel'
import ComplexityPanel    from './panels/ComplexityPanel'
import MindMapPanel       from './panels/MindMapPanel'
import AISummaryPanel     from './panels/AISummaryPanel'
import { PLUGIN_REGISTRY } from '../plugins/registry'

// ── Panel Router ─────────────────────────────────────────
// To add a new panel: import it above + add a case below
function PanelRouter({ activePanel, data }) {
  switch (activePanel) {
    case "overview":     return <OverviewPanel     data={data} />
    case "commits":      return <CommitsPanel      data={data} />
    case "contributors": return <ContributorsPanel data={data} />
    case "languages":    return <LanguagesPanel    data={data} />
    case "complexity":   return <ComplexityPanel   data={data} />
    case "mindmap":      return <MindMapPanel      data={data} />
    case "ai":           return <AISummaryPanel    data={data} />
    default:             return <OverviewPanel     data={data} />
  }
}

export default function Dashboard({ data }) {
  const [activePanel, setActivePanel] = useState("overview")
  const plugin = PLUGIN_REGISTRY[activePanel]

  return (
    <div style={{ display: "flex", animation: "fadeIn 0.4s ease" }}>

      <Sidebar activePanel={activePanel} onSelect={setActivePanel} />

      <div style={{ flex: 1, padding: "24px 28px", overflow: "auto", maxWidth: "calc(100% - 200px)" }}>

        {/* Panel header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span style={{ fontSize: 18 }}>{plugin?.icon}</span>
          <span style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: 3 }}>
            {plugin?.label}
          </span>
          <span style={{ fontSize: 11, color: "#1e1e1e" }}>— {data.meta.name}</span>
        </div>

        {/* Active panel */}
        <PanelRouter activePanel={activePanel} data={data} />

      </div>
    </div>
  )
}