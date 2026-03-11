export default function DonutChart({ data, size = 140 }) {
  const total = data.reduce((s, d) => s + d.pct, 0)
  let cumulative = 0
  const cx = size / 2, cy = size / 2
  const r = size * 0.38, inner = size * 0.22

  const slices = data.map(d => {
    const start = (cumulative / total) * 360
    cumulative += d.pct
    const end = (cumulative / total) * 360

    const startRad = ((start - 90) * Math.PI) / 180
    const endRad   = ((end   - 90) * Math.PI) / 180

    const x1  = cx + r     * Math.cos(startRad)
    const y1  = cy + r     * Math.sin(startRad)
    const x2  = cx + r     * Math.cos(endRad)
    const y2  = cy + r     * Math.sin(endRad)
    const xi1 = cx + inner * Math.cos(startRad)
    const yi1 = cy + inner * Math.sin(startRad)
    const xi2 = cx + inner * Math.cos(endRad)
    const yi2 = cy + inner * Math.sin(endRad)

    const large = end - start > 180 ? 1 : 0
    const path  = `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${inner} ${inner} 0 ${large} 0 ${xi1} ${yi1} Z`

    return { ...d, path }
  })

  return (
    <svg width={size} height={size} style={{ overflow: "visible", flexShrink: 0 }}>
      {slices.map((s, i) => (
        <path
          key={i}
          d={s.path}
          fill={s.color}
          stroke="#0d0d0d"
          strokeWidth={2}
          style={{ cursor: "pointer" }}
        >
          <title>{s.name}: {s.pct}%</title>
        </path>
      ))}
    </svg>
  )
}