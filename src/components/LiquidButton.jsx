/**
 * Pill button with a teal "liquid" fill that rises on hover, plus a blurred
 * glow that follows it up. Renders as <a>.
 */
export default function LiquidButton({
  href,
  icon,
  children,
  download = false,
  variant = 'outline',
}) {
  const external = href?.startsWith('http')
  const solid = variant === 'solid'

  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={`group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base-900 ${
        solid
          ? 'bg-accent text-base-900 hover:text-base-900'
          : 'border border-white/15 text-white/85 hover:text-base-900'
      }`}
    >
      {/* liquid fill */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
          solid
            ? 'translate-y-0 bg-accent-soft opacity-0 group-hover:opacity-100'
            : 'translate-y-[110%] group-hover:translate-y-0'
        }`}
      />
      {/* glow that trails the fill */}
      <span
        aria-hidden="true"
        className="absolute -inset-10 translate-y-[130%] opacity-70 blur-2xl transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-y-[45%]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(45,212,191,0.85), transparent)',
        }}
      />
      <span className="relative z-10 flex items-center gap-2.5">
        {icon}
        {children}
      </span>
    </a>
  )
}
