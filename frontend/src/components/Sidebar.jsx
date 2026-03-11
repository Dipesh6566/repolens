import { PLUGIN_REGISTRY } from '../plugins/registry'

const CATEGORIES = [...new Set(Object.values(PLUGIN_REGISTRY).map(p => p.category))]

export default function Sidebar({ activePanel, onSelect }) {
  return (
    <div style={{
      width: 200, borderRight: "1px solid #0f0f0f",
      padding: "20px 0", flexShrink: 0,
      minHeight: "calc(100vh - 130px)"
    }}>

      {CATEGORIES.map(cat => (
        <div key={cat} style={{ marginBottom: 20 }}>

          {/* Category label */}
          <div style={{
            fontSize: 9, color: "#2a2a2a",
            textTransform: "uppercase", letterSpacing: 2,
            padding: "0 20px 8px", fontFamily: "monospace"
          }}>
            {cat}
          </div>

          {/* Panel buttons */}
          {Object.values(PLUGIN_REGISTRY)
            .filter(p => p.category === cat)
            .map(plugin => (
              <button
                key={plugin.id}
                onClick={() => onSelect(plugin.id)}
                style={{
                  width: "100%",
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "9px 20px",
                  background: activePanel === plugin.id ? "#ff6b6b11" : "none",
                  border: "none",
                  borderLeft: `2px solid ${activePanel === plugin.id ? "#ff6b6b" : "transparent"}`,
                  color: activePanel === plugin.id ? "#ff6b6b" : "#555",
                  fontSize: 12, fontFamily: "'Space Mono', monospace",
                  cursor: "pointer", textAlign: "left",
                  transition: "all 0.15s",
                }}
              >
                <span style={{ fontSize: 14 }}>{plugin.icon}</span>
                <span>{plugin.label}</span>
                {plugin.badge && (
                  <span style={{
                    fontSize: 8, padding: "1px 5px",
                    background: "#ff6b6b22", color: "#ff6b6b",
                    border: "1px solid #ff6b6b44",
                    borderRadius: 10, marginLeft: "auto"
                  }}>
                    {plugin.badge}
                  </span>
                )}
              </button>
            ))}
        </div>
      ))}

      {/* Add module placeholder */}
      <div style={{ padding: "8px 20px" }}>
        <button style={{
          width: "100%", padding: "8px",
          background: "none", border: "1px dashed #1a1a1a",
          borderRadius: 6, color: "#2a2a2a",
          fontSize: 11, fontFamily: "monospace",
          cursor: "pointer", display: "flex",
          alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          <span>+</span><span>Add Module</span>
        </button>
      </div>

    </div>
  )
}