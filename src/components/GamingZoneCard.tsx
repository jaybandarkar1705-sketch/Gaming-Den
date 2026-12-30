import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GamingZone } from '../data/venue';

interface GamingZoneCardProps {
  zone: GamingZone;
  aspectClass?: string;
  imagePosition?: string;
  onReserveZone: (zoneId: string) => void;
}

const CATEGORY_ACCENTS = {
  Digital: {
    badgeText: 'text-[#42D9E8]',
    badgeBorder: 'border-[#42D9E8]/45 bg-[#171329]/90',
    dot: 'bg-[#42D9E8]',
    glowRgba: 'rgba(66, 217, 232, 0.16)',
    ruleColor: 'bg-[#42D9E8]',
  },
  'Cue Sports': {
    badgeText: 'text-[#FF6B35]',
    badgeBorder: 'border-[#FF6B35]/45 bg-[#171329]/90',
    dot: 'bg-[#FF6B35]',
    glowRgba: 'rgba(255, 107, 53, 0.18)',
    ruleColor: 'bg-[#FF6B35]',
  },
  'Table & Board': {
    badgeText: 'text-[#F5F2FF]',
    badgeBorder: 'border-[#F5F2FF]/30 bg-[#171329]/90',
    dot: 'bg-[#FF6B35]',
    glowRgba: 'rgba(255, 107, 53, 0.16)',
    ruleColor: 'bg-[#FF6B35]',
  },
};

export function GamingZoneCard({
  zone,
  aspectClass = 'aspect-[16/10]',
  imagePosition = 'object-center',
  onReserveZone,
}: GamingZoneCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const isHovered = useMotionValue(0);

  const rotateX = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const hoverOpacity = useSpring(isHovered, { stiffness: 200, damping: 26 });

  const accent = CATEGORY_ACCENTS[zone.category];

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotX}% ${spotY}%, ${accent.glowRgba}, transparent 68%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    spotX.set(px * 100);
    spotY.set(py * 100);
    mouseX.set((px - 0.5) * 7.5);
    mouseY.set((0.5 - py) * 7.5);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    isHovered.set(1);
  };

  const handlePointerLeave = () => {
    isHovered.set(0);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: '1000px' }}>
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative overflow-hidden border border-[#4D3F7A] bg-gradient-to-b from-[#292044]/95 to-[#211B3A]/95 shadow-[0_24px_60px_-20px_rgba(14,10,32,0.75)] transition-colors duration-300 hover:border-[#715CB5] will-change-transform"
      >
        {/* Dynamic cursor-follow specular lighting layer */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{
              background: spotlightBg,
              opacity: hoverOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity"
          />
        )}

        {/* Interactive Image Window */}
        <div className={`relative ${aspectClass} overflow-hidden bg-[#171329]`}>
          <img
            src={zone.image}
            alt={zone.imageAlt}
            className={`h-full w-full object-cover ${imagePosition} brightness-[0.86] contrast-[1.06] transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-[0.95]`}
          />

          {/* Midnight-purple vignette gradient */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(23,19,41,0.22) 0%, rgba(23,19,41,0.10) 45%, rgba(33,27,58,0.90) 100%)',
            }}
          />

          {/* Category + Rate Badge Overlay */}
          <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] ${accent.badgeBorder} ${accent.badgeText}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
              <span>{zone.category}</span>
            </span>

            <span className="border border-[#4D3F7A] bg-[#171329]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F5F2FF]">
              {zone.hourlyRate}
            </span>
          </div>

          {/* Animated bottom hairline rule on hover */}
          <div className="absolute inset-x-0 bottom-0 z-10 h-[2px] bg-[#3D3263]/80">
            <div
              className={`h-full w-0 ${accent.ruleColor} transition-all duration-500 ease-out group-hover:w-full`}
            />
          </div>
        </div>

        {/* Architectural Content Body */}
        <div className="relative z-10 p-6 sm:p-7">
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]">
            <span className="text-[#FF6B35]">
              {zone.index} · {zone.capacity}
            </span>
            {zone.signalTag && (
              <span className="text-[#42D9E8]">{zone.signalTag}</span>
            )}
          </div>

          <h3 className="mt-2.5 font-display text-3xl font-bold uppercase leading-[0.95] text-[#F5F2FF] transition-transform duration-300 group-hover:translate-x-1 sm:text-[2.1rem]">
            {zone.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#C8C0E4]">
            {zone.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#3D3263] pt-4">
            {zone.specs.slice(0, 3).map((spec) => (
              <span
                key={spec}
                className="border border-[#3D3263] bg-[#171329]/75 px-2.5 py-1 font-mono-tech text-[10px] text-[#DED8F6]"
              >
                {spec}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9B91C2]">
              {zone.rateNote}
            </span>

            <button
              type="button"
              onClick={() => onReserveZone(zone.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 border-b border-[#FF6B35] pb-0.5 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F5F2FF] transition-colors duration-200 hover:text-[#FF6B35]"
            >
              <span>Book Zone</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
