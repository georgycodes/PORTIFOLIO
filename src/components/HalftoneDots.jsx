/**
 * Decorative teal "halftone" circle — a disc built from small dots whose
 * opacity fades out toward the edge. Reused in a corner of a few sections
 * for visual continuity. Purely decorative, so aria-hidden.
 */
export default function HalftoneDots({
  className = '',
  size = 240,
  gap = 15,
  dot = 2.3,
  color = '#2dd4bf',
}) {
  const radius = size / 2
  const dots = []

  for (let y = dot; y <= size; y += gap) {
    for (let x = dot; x <= size; x += gap) {
      const dx = x - radius
      const dy = y - radius
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > radius) continue

      const t = dist / radius // 0 at centre -> 1 at edge
      const opacity = Math.max(0, 1 - t * t) * 0.85
      if (opacity < 0.05) continue

      dots.push(
        <circle
          key={`${x}-${y}`}
          cx={x.toFixed(1)}
          cy={y.toFixed(1)}
          r={dot}
          fill={color}
          opacity={opacity.toFixed(3)}
        />,
      )
    }
  }

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      focusable="false"
    >
      {dots}
    </svg>
  )
}
