import { useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { HERO_TUNNEL_MEDIA, VENUE_INFO } from '../data/venue';
import { MagneticButton } from './MagneticButton';

interface PerspectiveTunnelHeroProps {
  onReserveClick: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TunnelCardSpec {
  id: string;
  label: string;
  src: string;
  alt: string;
  angleDeg: number;
  radiusDesktop: number;
  initialZ: number;
  travelZ: number;
  accent: 'cyan' | 'orange';
  aspectClass: string;
  objectPos?: string;
}

const TUNNEL_CARDS: TunnelCardSpec[] = [
  {
    id: HERO_TUNNEL_MEDIA[0].id,
    label: HERO_TUNNEL_MEDIA[0].label,
    src: HERO_TUNNEL_MEDIA[0].src,
    alt: HERO_TUNNEL_MEDIA[0].alt,
    angleDeg: -145,
    radiusDesktop: 525,
    initialZ: -120,
    travelZ: 740,
    accent: 'cyan',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: HERO_TUNNEL_MEDIA[1].id,
    label: HERO_TUNNEL_MEDIA[1].label,
    src: HERO_TUNNEL_MEDIA[1].src,
    alt: HERO_TUNNEL_MEDIA[1].alt,
    angleDeg: -35,
    radiusDesktop: 525,
    initialZ: -260,
    travelZ: 880,
    accent: 'orange',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: HERO_TUNNEL_MEDIA[2].id,
    label: HERO_TUNNEL_MEDIA[2].label,
    src: HERO_TUNNEL_MEDIA[2].src,
    alt: HERO_TUNNEL_MEDIA[2].alt,
    angleDeg: 32,
    radiusDesktop: 540,
    initialZ: -420,
    travelZ: 1020,
    accent: 'cyan',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: HERO_TUNNEL_MEDIA[3].id,
    label: HERO_TUNNEL_MEDIA[3].label,
    src: HERO_TUNNEL_MEDIA[3].src,
    alt: HERO_TUNNEL_MEDIA[3].alt,
    angleDeg: 148,
    radiusDesktop: 535,
    initialZ: -560,
    travelZ: 1140,
    accent: 'orange',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: HERO_TUNNEL_MEDIA[4].id,
    label: HERO_TUNNEL_MEDIA[4].label,
    src: HERO_TUNNEL_MEDIA[4].src,
    alt: HERO_TUNNEL_MEDIA[4].alt,
    angleDeg: 180,
    radiusDesktop: 560,
    initialZ: -740,
    travelZ: 1280,
    accent: 'orange',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: HERO_TUNNEL_MEDIA[5].id,
    label: HERO_TUNNEL_MEDIA[5].label,
    src: HERO_TUNNEL_MEDIA[5].src,
    alt: HERO_TUNNEL_MEDIA[5].alt,
    angleDeg: 0,
    radiusDesktop: 560,
    initialZ: -900,
    travelZ: 1420,
    accent: 'orange',
    aspectClass: 'aspect-[4/3]',
    objectPos: 'object-[50%_75%]',
  },
];

interface TunnelCardNodeProps {
  card: TunnelCardSpec;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  spreadX: number;
  spreadY: number;
  hideOnMobile?: boolean;
}

function TunnelCardNode({
  card,
  progress,
  reducedMotion,
  spreadX,
  spreadY,
  hideOnMobile = false,
}: TunnelCardNodeProps) {
  const rad = (card.angleDeg * Math.PI) / 180;
  const baseX = Math.cos(rad) * card.radiusDesktop * spreadX;
  const baseY = Math.sin(rad) * (card.radiusDesktop * 0.62) * spreadY;

  const z = useTransform(
    progress,
    [0, 1],
    [card.initialZ, card.initialZ + card.travelZ],
  );
  const spreadScale = useTransform(progress, [0, 1], [1, 1.34]);
  const x = useTransform(spreadScale, (s) => baseX * s);
  const y = useTransform(spreadScale, (s) => baseY * s);

  const opacity = useTransform(z, [-1050, -520, 60, 320, 480], [0.22, 0.88, 0.95, 0.48, 0]);
  const staticX = baseX * 0.92;
  const staticY = baseY * 0.92;

  return (
    <motion.div
      style={
        reducedMotion
          ? {
              x: staticX,
              y: staticY,
              opacity: 0.78,
            }
          : {
              x,
              y,
              z,
              opacity,
            }
      }
      className={`${
        hideOnMobile ? 'hidden sm:block' : 'block'
      } pointer-events-none absolute left-1/2 top-1/2 w-[142px] -translate-x-1/2 -translate-y-1/2 sm:w-[205px] md:w-[250px] lg:w-[290px] will-change-transform`}
    >
      <div className="overflow-hidden border border-[#4D3F7A] bg-[#211B3A]/95 shadow-[0_24px_60px_rgba(16,12,34,0.72)]">
        <div className={`relative ${card.aspectClass} overflow-hidden bg-[#171329]`}>
          <img
            src={card.src}
            alt={card.alt}
            className={`h-full w-full object-cover ${card.objectPos ?? 'object-center'} brightness-[0.86] contrast-[1.06]`}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, transparent 40%, rgba(23,19,41,0.82) 100%)',
            }}
          />
        </div>
        <div className="flex items-center justify-between border-t border-[#3D3263] px-2.5 py-1.5 font-mono-tech text-[9px] tracking-[0.16em] text-[#C8C0E4] sm:text-[10px]">
          <span className="truncate">{card.label}</span>
          <span
            className={`ml-2 h-1.5 w-1.5 shrink-0 rounded-full ${
              card.accent === 'cyan' ? 'bg-[#42D9E8]' : 'bg-[#FF6B35]'
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
}

const WARP_RINGS = [
  { baseScale: 0.36, opacity: 0.42, accent: false },
  { baseScale: 0.58, opacity: 0.48, accent: true },
  { baseScale: 0.84, opacity: 0.36, accent: false },
  { baseScale: 1.14, opacity: 0.28, accent: false },
];

export function PerspectiveTunnelHero({
  onReserveClick,
}: PerspectiveTunnelHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [spread, setSpread] = useState({ x: 1, y: 1 });

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSpread({ x: 0.28, y: 0.92 });
      } else if (w < 1024) {
        setSpread({ x: 0.56, y: 0.85 });
      } else {
        setSpread({ x: 1, y: 1 });
      }
    };
    updateSpread();
    window.addEventListener('resize', updateSpread, { passive: true });
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
  });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 70, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 70, damping: 24 });

  const cameraRotateX = useTransform(smoothPointerY, [-0.5, 0.5], [3.2, -3.2]);
  const cameraRotateY = useTransform(smoothPointerX, [-0.5, 0.5], [-4.2, 4.2]);
  const cameraShiftX = useTransform(smoothPointerX, [-0.5, 0.5], [-18, 18]);
  const cameraShiftY = useTransform(smoothPointerY, [-0.5, 0.5], [-12, 12]);

  const ringExpand = useTransform(smoothProgress, [0, 1], [1, 1.55]);

  const copyScale = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.96, 0.92]);
  const copyY = useTransform(smoothProgress, [0, 1], [0, -48]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.78, 1], [1, 0.95, 0.12]);
  const progressBarScale = useTransform(smoothProgress, [0, 1], [0.12, 1]);
  const scrollCueOpacity = useTransform(smoothProgress, [0, 0.22], [1, 0]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 h-[155vh] sm:h-[175vh]"
      style={{
        background:
          'radial-gradient(ellipse 85% 70% at 50% 42%, rgba(53, 36, 90, 0.55) 0%, rgba(33, 27, 58, 0.45) 48%, rgba(23, 19, 41, 0.35) 100%)',
      }}
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden">
        {/* 3D Perspective Stage */}
        <motion.div
          aria-hidden="true"
          style={{
            perspective: '1100px',
            perspectiveOrigin: '50% 50%',
          }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Architectural vanishing perspective lines */}
          <svg
            className="absolute inset-0 h-full w-full opacity-50"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="gd-corridor-violet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#4D3F7A" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#42D9E8" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <line x1="0" y1="0" x2="590" y2="370" stroke="url(#gd-corridor-violet)" strokeWidth="1" />
            <line x1="1440" y1="0" x2="850" y2="370" stroke="url(#gd-corridor-violet)" strokeWidth="1" />
            <line x1="0" y1="900" x2="590" y2="530" stroke="url(#gd-corridor-violet)" strokeWidth="1" />
            <line x1="1440" y1="900" x2="850" y2="530" stroke="url(#gd-corridor-violet)" strokeWidth="1" />
            <line x1="720" y1="0" x2="720" y2="370" stroke="#4D3F7A" strokeWidth="1" strokeDasharray="4 8" />
            <line x1="720" y1="900" x2="720" y2="530" stroke="#4D3F7A" strokeWidth="1" strokeDasharray="4 8" />
          </svg>

          {/* Expanding architectural corridor depth frames */}
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: ringExpand }}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
          >
            {WARP_RINGS.map((ring, idx) => (
              <div
                key={idx}
                style={{
                  transform: `scale(${ring.baseScale})`,
                  opacity: ring.opacity,
                }}
                className={`absolute h-[76vh] w-[82vw] max-w-5xl border ${
                  ring.accent ? 'border-[#FF6B35]/45' : 'border-[#4D3F7A]/60'
                }`}
              />
            ))}
          </motion.div>

          {/* 3D Z-Axis Tunnel Card Corridor */}
          <motion.div
            style={
              prefersReducedMotion
                ? { transformStyle: 'preserve-3d' }
                : {
                    transformStyle: 'preserve-3d',
                    rotateX: cameraRotateX,
                    rotateY: cameraRotateY,
                    x: cameraShiftX,
                    y: cameraShiftY,
                  }
            }
            className="relative h-full w-full will-change-transform"
          >
            {TUNNEL_CARDS.map((card, index) => (
              <TunnelCardNode
                key={card.id}
                card={card}
                progress={smoothProgress}
                reducedMotion={prefersReducedMotion}
                spreadX={spread.x}
                spreadY={spread.y}
                hideOnMobile={index >= 4}
              />
            ))}
          </motion.div>

          {/* Midnight-purple & dark-indigo central radial scrim (preserves rich purple depth, never black) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(23,19,41,0.88) 0%, rgba(33,27,58,0.68) 28%, rgba(41,32,68,0.28) 58%, rgba(23,19,41,0.82) 100%)',
            }}
          />
        </motion.div>

        {/* Central Arena Entry Lockup */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  y: copyY,
                  scale: copyScale,
                  opacity: copyOpacity,
                }
          }
          className="relative z-10 mx-auto max-w-3xl px-6 text-center will-change-transform"
        >
          {/* Status badge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 border border-[#4D3F7A] bg-[#211B3A]/90 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C8C0E4] sm:text-[11px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#42D9E8] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#42D9E8]" />
            </span>
            <span>{VENUE_INFO.statusLabel}</span>
          </motion.div>

          {/* Masked Headline Reveal */}
          <h1 className="font-display text-[3.4rem] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#F5F2FF] sm:text-7xl md:text-8xl lg:text-[7.25rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
              >
                LEVEL UP
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-[#F5F2FF]"
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
              >
                YOUR <span className="text-[#FF6B35]">GAME.</span>
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.56, ease: EDITORIAL_EASE }}
            className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#DED8F6] sm:text-base md:text-lg"
          >
            Enter a modern midnight-purple arena built for every way you play—240Hz
            PC stations, private PS5 suites, full-size snooker, 8-ball pool,
            table tennis, and carrom under one roof.
          </motion.p>

          {/* Magnetic CTA Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.68, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5"
          >
            <MagneticButton onClick={onReserveClick} variant="primary">
              <span>Reserve a Station</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton href="#digital-arena" variant="secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-[#42D9E8]" />
              <span>Explore the Arena</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Bottom Tunnel Telemetry & Scroll Progress Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 border-t border-[#3D3263] bg-[#171329]/85 backdrop-blur-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4] md:px-10 sm:text-[11px]">
            <span className="truncate">
              01 PC ARENA · 02 PS5 · 03 SNOOKER · 04 POOL · 05 TABLE TENNIS · 06 CARROM
            </span>
            <motion.span
              style={prefersReducedMotion ? undefined : { opacity: scrollCueOpacity }}
              className="ml-4 inline-flex shrink-0 items-center gap-1.5 text-[#F5F2FF]"
            >
              <span className="hidden sm:inline">SCROLL TO ENTER</span>
              <span className="sm:hidden">ENTER</span>
              <ArrowDown className="h-3 w-3 text-[#FF6B35]" />
            </motion.span>
          </div>
          <motion.div
            style={
              prefersReducedMotion
                ? { scaleX: 1 }
                : { scaleX: progressBarScale }
            }
            className="h-[2px] w-full origin-left bg-[#FF6B35]"
          />
        </div>
      </div>
    </section>
  );
}
