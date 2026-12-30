import { GAMING_ZONES } from '../data/venue';
import { GamingZoneCard } from './GamingZoneCard';
import { RevealGroup, RevealItem } from './Reveal';

interface CueAndTableHallProps {
  onReserveZone: (zoneId: string) => void;
}

export function CueAndTableHall({ onReserveZone }: CueAndTableHallProps) {
  const snooker = GAMING_ZONES[2];
  const pool = GAMING_ZONES[3];
  const tableTennis = GAMING_ZONES[4];
  const carrom = GAMING_ZONES[5];

  return (
    <section
      id="cue-table-hall"
      className="relative z-10 border-t border-[#3D3263] py-24 md:py-36"
      style={{
        background:
          'linear-gradient(180deg, rgba(23, 19, 41, 0.92) 0%, rgba(33, 27, 58, 0.88) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header */}
        <RevealGroup className="flex flex-col justify-between gap-6 border-b border-[#3D3263] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <RevealItem>
              <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                <span className="h-px w-6 bg-[#FF6B35]" />
                <span>03 / CUE &amp; TABLE HALL</span>
              </div>
            </RevealItem>
            <RevealItem>
              <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[#F5F2FF] sm:text-5xl md:text-6xl">
                TOURNAMENT FELT, FAST RALLIES &amp; WOODEN BOARDS.
              </h2>
            </RevealItem>
          </div>
          <RevealItem className="max-w-md">
            <p className="text-sm leading-relaxed text-[#C8C0E4] md:text-base">
              Half the floor is dedicated to physical craft—full-size slate
              tables, anti-glare table tennis courts, and heavyweight hardwood
              carrom boards.
            </p>
          </RevealItem>
        </RevealGroup>

        {/* Staggered Asymmetric Row 1: 7-col Snooker + 5-col Pool */}
        <RevealGroup className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          <RevealItem className="lg:col-span-7">
            <GamingZoneCard
              zone={snooker}
              aspectClass="aspect-[16/11]"
              onReserveZone={onReserveZone}
            />
          </RevealItem>

          <RevealItem className="lg:col-span-5 lg:pt-14">
            <GamingZoneCard
              zone={pool}
              aspectClass="aspect-[4/3]"
              onReserveZone={onReserveZone}
            />
          </RevealItem>
        </RevealGroup>

        {/* Staggered Asymmetric Row 2: 7-col Table Tennis + 5-col Carrom */}
        <RevealGroup className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-10">
          <RevealItem className="lg:col-span-7 lg:pt-10">
            <GamingZoneCard
              zone={tableTennis}
              aspectClass="aspect-[16/10]"
              onReserveZone={onReserveZone}
            />
          </RevealItem>

          <RevealItem className="lg:col-span-5">
            <GamingZoneCard
              zone={carrom}
              aspectClass="aspect-[4/5]"
              imagePosition="object-[50%_72%]"
              onReserveZone={onReserveZone}
            />
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
