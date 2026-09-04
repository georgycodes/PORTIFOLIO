import { Suspense, lazy, useState } from 'react'

// Code-split: the Spline runtime is heavy, so it only downloads when this
// component actually mounts (About section on large screens).
const Spline = lazy(() => import('@splinetool/react-spline'))

const SCENE = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode'

function Loader() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-white/40">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/15 border-t-accent" />
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">
          Loading robot
        </span>
      </div>
    </div>
  )
}

/**
 * Interactive 3D robot that tracks the cursor. Renders nothing until in view
 * (parent gates it) and hides the Spline watermark.
 */
export default function SplineRobot({ className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed) return null

  return (
    <div className={`relative ${className}`}>
      <Suspense fallback={<Loader />}>
        <Spline
          scene={SCENE}
          onError={() => setFailed(true)}
          className="!h-full !w-full"
        />
      </Suspense>
      {/* mask the "Built with Spline" badge */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-12 w-36 bg-gradient-to-tl from-[#060a14] via-[#060a14]/90 to-transparent" />
    </div>
  )
}
