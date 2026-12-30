import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GAMING_ZONES, ZoneCategory } from '../data/venue';
import { MagneticButton } from './MagneticButton';
import { RevealGroup, RevealItem } from './Reveal';

interface FloorDirectoryProps {
  onReserveZone: (zoneId: string) => void;
}

type FilterOption = 'All' | ZoneCategory;

const FILTERS: FilterOption[] = ['All', 'Digital', 'Cue Sports', 'Table & Board'];
const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FloorDirectory({ onReserveZone }: FloorDirectoryProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [selectedId, setSelectedId] = useState<string>(GAMING_ZONES[0].id);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const visibleZones =
    filter === 'All'
      ? GAMING_ZONES
      : GAMING_ZONES.filter((z) => z.category === filter);

  const activeZone =
    visibleZones.find((z) => z.id === selectedId) ?? visibleZones[0];

  const handleFilterChange = (next: FilterOption) => {
    setFilter(next);
    const matching =
      next === 'All' ? GAMING_ZONES : GAMING_ZONES.filter((z) => z.category === next);
    if (matching.length > 0 && !matching.some((z) => z.id === selectedId)) {
      setSelectedId(matching[0].id);
    }
  };

  return (
    <section
      id="directory"
      className="relative z-10 border-t border-[#3D3263] py-24 md:py-36"
      style={{
        background:
          'linear-gradient(180deg, rgba(33, 27, 58, 0.93) 0%, rgba(23, 19, 41, 0.93) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#42D9E8]/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header & Animated Filter Tabs */}
        <RevealGroup className="flex flex-col justify-between gap-8 border-b border-[#3D3263] pb-10 lg:flex-row lg:items-end">
          <div>
            <RevealItem>
              <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                <span className="h-px w-6 bg-[#FF6B35]" />
                <span>05 / FLOOR DIRECTORY &amp; RATES</span>
              </div>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[#F5F2FF] sm:text-5xl md:text-6xl">
                EVERY ZONE ON THE FLOOR.
              </h2>
            </RevealItem>
          </div>

          <RevealItem>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter floor zones"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(item)}
                    className={`relative cursor-pointer border px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-[#FF6B35] text-[#171329]'
                        : 'border-[#3D3263] bg-[#292044]/90 text-[#C8C0E4] hover:border-[#62519E] hover:text-[#F5F2FF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="directory-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-[#FF6B35]"
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                );
              })}
            </div>
          </RevealItem>
        </RevealGroup>

        {/* Master-Detail Floor Ledger */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Ledger Rows */}
          <div className="divide-y divide-[#3D3263] border-y border-[#3D3263] lg:col-span-7">
            {visibleZones.map((zone) => {
              const selected = activeZone.id === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedId(zone.id)}
                  onMouseEnter={() => setSelectedId(zone.id)}
                  className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-5 text-left transition-colors duration-200 md:px-5 md:py-6 ${
                    selected
                      ? 'bg-[#292044]/95'
                      : 'bg-transparent hover:bg-[#292044]/55'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="directory-active-bar"
                      transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                      className="absolute inset-y-0 left-0 w-[3px] bg-[#FF6B35]"
                    />
                  )}

                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span
                      className={`font-mono-tech text-xs transition-colors ${
                        selected ? 'text-[#FF6B35]' : 'text-[#9B91C2]'
                      }`}
                    >
                      {zone.index}
                    </span>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2FF] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-3xl">
                          {zone.name}
                        </h3>
                        {zone.signalTag && (
                          <span className="hidden border border-[#42D9E8]/45 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#42D9E8] sm:inline-block">
                            {zone.signalTag}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#C8C0E4]">
                        {zone.capacity}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-display text-2xl font-bold text-[#F5F2FF]">
                      {zone.hourlyRate}
                    </p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#9B91C2]">
                      {zone.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Sticky Editorial Preview Stage (muted electric purple & dark violet contrast) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#4D3F7A] bg-gradient-to-b from-[#35245A]/95 to-[#292044]/95 shadow-[0_24px_60px_-20px_rgba(14,10,32,0.75)] lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.985, y: 8 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, scale: 0.99, y: -6 }
                  }
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                >
                  <div className="group aspect-[16/10] overflow-hidden bg-[#171329]">
                    <img
                      src={activeZone.image}
                      alt={activeZone.imageAlt}
                      className={`h-full w-full object-cover brightness-[0.88] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                        activeZone.id === 'carrom'
                          ? 'object-[50%_72%]'
                          : 'object-center'
                      }`}
                    />
                  </div>

                  <div className="p-6 md:p-7">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]">
                      <span className="text-[#FF6B35]">
                        {activeZone.index} · {activeZone.category}
                      </span>
                      <span>{activeZone.rateNote}</span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-bold uppercase text-[#F5F2FF]">
                      {activeZone.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#DED8F6]">
                      {activeZone.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#4D3F7A]/70 pt-4 sm:grid-cols-2">
                      {activeZone.specs.map((spec) => (
                        <li
                          key={spec}
                          className="font-mono-tech text-[11px] text-[#DED8F6]"
                        >
                          — {spec}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6">
                      <MagneticButton
                        onClick={() => onReserveZone(activeZone.id)}
                        variant="primary"
                        className="w-full !justify-between"
                      >
                        <span>Reserve {activeZone.shortName}</span>
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
