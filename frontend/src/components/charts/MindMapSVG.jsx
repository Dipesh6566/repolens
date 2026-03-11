const COLORS = ["#ff6b6b", "#4d96ff", "#6bcb77", "#ffd93d", "#c77dff", "#ff9f43"]
const W = 700, H = 440

function TreeNodes({ node, x, y, depth, angleStart, angleEnd, colorIdx }) {
  if (!node.children || node.children.length === 0 || depth > 2) return null
  const count = node.children.length

  return node.children.map((child, i) => {
    const angle   = angleStart + ((angleEnd - angleStart) * (i + 0.5)) / count
    const rad     = (angle * Math.PI) / 180
    const dist    = depth === 0 ? 140 : 90
    const nx      = x + dist * Math.cos(rad)
    const ny      = y + dist * Math.sin(rad)
    const color   = depth === 0 ? COLORS[i % COLORS.length] : COLORS[colorIdx % COLORS.length]
    const span    = (angleEnd - angleStart) / count
    const anchor  = Math.cos(rad) > 0 ? "start" : "end"
    const offsetX = Math.cos(rad) > 0 ? 10 : -10

    return (
      <g key={`${depth}-${i}`}>
        <line
          x1={x} y1={y} x2={nx} y2={ny}
          stroke={color}
          strokeWidth={depth === 0 ? 2 : 1}
          strokeOpacity={0.5}
        />
        <circle cx={nx} cy={ny} r={depth === 0 ? 6 : 4} fill={color} fillOpacity={0.9} />
        <text
          x={nx + offsetX} y={ny + 4}
          textAnchor={anchor}
          fontSize={depth === 0 ? 11 : 9}
          fill="#ccc"
          fontFamily="'JetBrains Mono', monospace"
        >
          {child.label}
        </text>
        <TreeNodes
          node={child}
          x={nx} y={ny}
          depth={depth + 1}
          angleStart={angle - span / 2}
          angleEnd={angle + span / 2}
          colorIdx={depth === 0 ? i : colorIdx}
        />
      </g>
    )
  })
}

export default function MindMapSVG({ data }) {
  const cx = 180, cy = 220

  return (
    <svg width={W} height={H} style={{ display: "block", margin: "0 auto", maxWidth: "100%" }}>
      {/* Root node */}
      <circle cx={cx} cy={cy} r={36} fill="#ff6b6b22" stroke="#ff6b6b55" strokeWidth={2} />
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize={9}  fill="#ff6b6b" fontFamily="monospace">ROOT</text>
      <text x={cx} y={cy + 9} textAnchor="middle" fontSize={8}  fill="#ff6b6b88" fontFamily="monospace">
        {data.root?.split("/")[1] || data.root}
      </text>

      {/* Tree */}
      <TreeNodes
        node={data}
        x={cx} y={cy}
        depth={0}
        angleStart={-150}
        angleEnd={150}
        colorIdx={0}
      />
    </svg>
  )
}