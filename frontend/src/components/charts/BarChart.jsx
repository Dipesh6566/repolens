export default function BarChart({ data, xKey, yKey, color = "#ff6b6b", height = 160 }) {
  const max = Math.max(...data.map(d => d[yKey]))

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height, paddingTop: 8 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
            <div
              title={`${d[xKey]}: ${d[yKey]}`}
              style={{
                width: "100%",
                height: `${(d[yKey] / max) * 100}%`,
                background: typeof color === "function" ? color(d) : color,
                borderRadius: "3px 3px 0 0",
                transition: "height 0.6s cubic-bezier(.22,1,.36,1)",
                cursor: "pointer",
                minHeight: 2,
              }}
            />
          </div>
          {data.length <= 12 && (
            <div style={{
              fontSize: 9,
              color: "#555",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              maxHeight: 32,
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}>
              {d[xKey]}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}