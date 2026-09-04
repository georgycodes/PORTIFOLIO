import { useEffect, useRef } from 'react'

/**
 * Full-viewport canvas that lights up a grid of teal "pixels" along the
 * cursor's path and fades them out. Purely decorative, pointer-transparent,
 * and disabled for touch devices / reduced-motion users.
 */
export default function PixelTrail({
  pixelSize = 26,
  color = '45, 212, 191',
  fade = 0.055,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduce || coarse) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let grid = new Float32Array(0)
    let raf = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      cols = Math.ceil(width / pixelSize) + 1
      rows = Math.ceil(height / pixelSize) + 1
      grid = new Float32Array(cols * rows)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e) => {
      const cx = Math.floor(e.clientX / pixelSize)
      const cy = Math.floor(e.clientY / pixelSize)
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const gx = cx + dx
          const gy = cy + dy
          if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue
          const strength = dx === 0 && dy === 0 ? 1 : 0.4
          const i = gy * cols + gx
          if (grid[i] < strength) grid[i] = strength
        }
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < grid.length; i++) {
        const v = grid[i]
        if (v <= 0.02) {
          grid[i] = 0
          continue
        }
        const gx = i % cols
        const gy = (i / cols) | 0
        ctx.fillStyle = `rgba(${color}, ${(v * 0.5).toFixed(3)})`
        ctx.fillRect(
          gx * pixelSize + 1,
          gy * pixelSize + 1,
          pixelSize - 2,
          pixelSize - 2,
        )
        grid[i] = v - fade
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [pixelSize, color, fade])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] mix-blend-screen"
    />
  )
}
