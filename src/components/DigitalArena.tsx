import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GAMING_ZONES } from '../data/venue';
import { GamingZoneCard } from './GamingZoneCard';
import { MagneticButton } from './MagneticButton';
import { ParallaxMedia } from './ParallaxMedia';
import { RevealGroup, RevealItem } from './Reveal';

interface DigitalArenaProps {
  onReserveZone: (zoneId: string) => void;
}

export function DigitalArena({ onReserveZone }: DigitalArenaProps) {
  const pcZone = GAMING_ZONES[0];
  const ps5Zone = GAMING_ZONES[1];
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const active = useMotionValue(0);
  const smoothActive = useSpring(active, { stiffness: 180, damping: 26 });

  const cursorSpotlight = useMotionTemplate`radial-gradient(560px circle at ${spotX}% ${spotY}%, rgba(66, 217, 232, 0.14), rgba(255, 107, 53, 0.11) 38%, transparent 72%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="digital-arena"
      className="relative z-10 border-t border-[#4D3F7A] py-24 md:py-36"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 72% 18%, rgba(53, 36, 90, 0.94) 0%, rgba(41, 32, 68, 0.94) 55%, rgba(33, 27, 58, 0.95) 100%)',
      }}
    >
      {/* Subtle section top edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#42D9E8]/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Title Row */}
        <RevealGroup className="flex flex-col justify-between gap-6 border-b border-[#4D3F7A]/70 pb-10 md:flex-row md:items-end">
          <div>
            <RevealItem>
              <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                <span className="h-px w-6 bg-[#FF6B35]" />
                <span>02 / DIGITAL ARENA</span>
              </div>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[#F5F2FF] sm:text-5xl md:text-6xl">
                PC BAYS &amp; PRIVATE PS5 SUITES.
              </h2>
            </RevealItem>
          </div>
          <RevealItem className="max-w-md">
            <p className="text-sm leading-relaxed text-[#C8C0E4] md:text-base">
              Tuned for zero distractions—competitive 240Hz stations at the front
              of the floor and private OLED sectional lounges tucked just behind.
            </p>
          </RevealItem>
        </RevealGroup>

        {/* PART A: Cursor-Spotlight Widescreen PC Arena Feature */}
        <RevealGroup className="mt-14">
          <RevealItem>
            <div
              ref={stageRef}
              onPointerMove={handleMove}
              onPointerEnter={(e) => {
                if (!prefersReducedMotion && e.pointerType === 'mouse') active.set(1);
              }}
              onPointerLeave={() => active.set(0)}
              className="group relative overflow-hidden border border-[#4D3F7A] bg-[#171329] shadow-[0_24px_60px_-20px_rgba(14,10,32,0.75)]"
            >
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ background: cursorSpotlight, opacity: smoothActive }}
                  className="pointer-events-none absolute inset-0 z-20"
                />
              )}

              <ParallaxMedia
                src={pcZone.image}
                alt={pcZone.imageAlt}
                className="aspect-[16/10] md:aspect-[21/9]"
                imgClassName="brightness-[0.82] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                range={26}
              />

              <div
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                  background:
                    'linear-gradient(to top, rgba(23,19,41,0.95) 0%, rgba(33,27,58,0.44) 48%, rgba(23,19,41,0.12) 100%)',
                }}
              />

              <div className="relative z-20 -mt-12 flex flex-col justify-between gap-6 p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:flex-row sm:items-end md:p-10">
                <div>
                  <div className="mb-2.5 inline-flex items-center gap-2 border border-[#42D9E8]/40 bg-[#171329]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#42D9E8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#42D9E8]" />
                    <span>{pcZone.signalTag} · {pcZone.hourlyRate}</span>
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase text-[#F5F2FF] sm:text-4xl md:text-5xl">
                    {pcZone.name}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-[#DED8F6]">
                    {pcZone.description}
                  </p>
                </div>

                <MagneticButton
                  onClick={() => onReserveZone(pcZone.id)}
                  variant="primary"
                  className="shrink-0"
                >
                  <span>Book PC Station</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>
              </div>
            </div>
          </RevealItem>

          {/* Clean architectural spec ledger strip contrasting against highlight purple */}
          <RevealItem>
            <div className="grid grid-cols-2 border-x border-b border-[#4D3F7A] bg-[#171329]/85 md:grid-cols-4">
              {pcZone.specs.map((spec, idx) => (
                <div
                  key={spec}
                  className={`group/spec relative p-5 transition-colors hover:bg-[#211B3A] ${
                    idx > 0 ? 'md:border-l md:border-[#3D3263]' : ''
                  } ${idx % 2 === 1 ? 'border-l border-[#3D3263]' : ''} ${
                    idx >= 2 ? 'border-t border-[#3D3263] md:border-t-0' : ''
                  }`}
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9B91C2] transition-colors group-hover/spec:text-[#42D9E8]">
                    SPEC 0{idx + 1}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#F5F2FF]">{spec}</p>
                </div>
              ))}
            </div>
          </RevealItem>
        </RevealGroup>

        {/* PART B: Asymmetrical 5/7 Split with Interactive 3D PS5 Lounge Card */}
        <RevealGroup className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <RevealItem>
              <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8C0E4]">
                <span className="text-[#FF6B35]">SUITE 02</span>
                <span>·</span>
                <span className="text-[#42D9E8]">{ps5Zone.signalTag}</span>
              </div>
            </RevealItem>

            <RevealItem>
              <h3 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[0.94] text-[#F5F2FF] sm:text-4xl md:text-5xl">
                {ps5Zone.headline}
              </h3>
            </RevealItem>

            <RevealItem>
              <p className="mt-5 text-base leading-relaxed text-[#C8C0E4]">
                Four private lounge bays designed for groups that want big-screen
                sound, zero console latency, and generous sofa seating without
                crowd spillover.
              </p>
            </RevealItem>

            <RevealItem>
              <ul className="mt-7 space-y-2.5 border-t border-[#4D3F7A]/70 pt-6 text-sm text-[#DED8F6]">
                {ps5Zone.specs.map((spec) => (
                  <li key={spec} className="flex items-center justify-between">
                    <span>{spec}</span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#42D9E8]">
                      INCLUDED
                    </span>
                  </li>
                ))}
              </ul>
            </RevealItem>

            <RevealItem>
              <div className="mt-8 flex items-center justify-between border-t border-[#4D3F7A]/70 pt-6">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                    {ps5Zone.capacity}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#F5F2FF]">
                    {ps5Zone.hourlyRate}
                  </p>
                </div>
                <MagneticButton
                  onClick={() => onReserveZone(ps5Zone.id)}
                  variant="outline"
                >
                  <span>Reserve Suite</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </RevealItem>
          </div>

          <RevealItem className="order-1 lg:order-2 lg:col-span-7">
            <GamingZoneCard
              zone={ps5Zone}
              aspectClass="aspect-[16/10]"
              onReserveZone={onReserveZone}
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
