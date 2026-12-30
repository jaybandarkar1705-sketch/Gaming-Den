import { useReducedMotion } from 'framer-motion';

export function AtmosphericCanvas() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#171329]"
    >
      {/* Layered midnight-purple to indigo & violet base canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(145deg, #171329 0%, #211B3A 46%, #292044 78%, #171329 100%)',
        }}
      />

      {/* Animated muted electric-purple horizon depth layer */}
      <div
        className={`absolute -inset-[8%] will-change-transform ${
          prefersReducedMotion ? '' : 'animate-gradient-shift'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 18%, rgba(53, 36, 90, 0.85) 0%, rgba(41, 32, 68, 0.48) 52%, transparent 82%)',
        }}
      />

      {/* Slow drifting muted-electric-purple & warm orange bloom (upper-left) */}
      <div
        className={`absolute -left-[16%] top-[6%] h-[62vw] w-[62vw] min-h-[380px] min-w-[380px] max-h-[820px] max-w-[820px] rounded-full will-change-transform ${
          prefersReducedMotion ? '' : 'animate-ambient-primary'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(96, 62, 168, 0.32) 0%, rgba(255, 107, 53, 0.11) 42%, transparent 72%)',
        }}
      />

      {/* Counter-drifting indigo & electric-orange warm depth bloom (lower-right) */}
      <div
        className={`absolute -right-[14%] bottom-[6%] h-[58vw] w-[58vw] min-h-[340px] min-w-[340px] max-h-[780px] max-w-[780px] rounded-full will-change-transform ${
          prefersReducedMotion ? '' : 'animate-ambient-secondary'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(53, 36, 90, 0.68) 0%, rgba(255, 107, 53, 0.10) 46%, transparent 74%)',
        }}
      />

      {/* Soft cyan ambient highlight accent */}
      <div
        className={`hidden md:block absolute right-[12%] top-[24%] h-[36vw] w-[36vw] max-h-[520px] max-w-[520px] rounded-full will-change-transform ${
          prefersReducedMotion ? '' : 'animate-ambient-secondary'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(66, 217, 232, 0.11) 0%, rgba(66, 217, 232, 0.03) 48%, transparent 72%)',
        }}
      />

      {/* Subtle architectural grid softly masked across the purple floor */}
      <div
        className="bg-architectural-grid absolute inset-0 opacity-85"
        style={{
          maskImage:
            'radial-gradient(ellipse 84% 78% at 50% 42%, black 22%, transparent 96%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 84% 78% at 50% 42%, black 22%, transparent 96%)',
        }}
      />

      {/* Diagonal subtle directional light streak */}
      {!prefersReducedMotion && (
        <div
          className="animate-streak-sweep absolute left-[-15%] top-[28%] hidden h-[1px] w-[70vw] md:block will-change-transform"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,107,53,0.34) 36%, rgba(245,242,255,0.28) 52%, rgba(66,217,232,0.26) 68%, transparent 100%)',
          }}
        />
      )}

      {/* Subtle organic SVG film grain texture */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.03] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="gd-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#gd-noise)" />
      </svg>
    </div>
  );
}
