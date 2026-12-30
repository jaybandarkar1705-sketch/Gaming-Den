import { ArrowUp } from 'lucide-react';
import { GAMING_ZONES, VENUE_INFO } from '../data/venue';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#3D3263] bg-[#171329]/95 pb-10 pt-16 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#3D3263] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-extrabold uppercase tracking-[0.04em] text-[#F5F2FF]">
              {VENUE_INFO.brand}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C8C0E4]">
              {VENUE_INFO.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9B91C2]">
              ON THE FLOOR
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-[#C8C0E4]">
              {GAMING_ZONES.map((zone) => (
                <li key={zone.id}>
                  <a
                    href={
                      zone.category === 'Digital'
                        ? '#digital-arena'
                        : '#cue-table-hall'
                    }
                    className="transition-colors hover:text-[#FF6B35]"
                  >
                    {zone.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9B91C2]">
              CLUBHOUSE HOURS
            </p>
            <div className="mt-4 space-y-1.5 text-sm text-[#C8C0E4]">
              <p className="text-[#F5F2FF]">{VENUE_INFO.hoursWeekday}</p>
              <p>{VENUE_INFO.hoursWeekend}</p>
              <p className="pt-2 font-mono-tech text-xs text-[#9B91C2]">
                {VENUE_INFO.addressLine1}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9B91C2] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GAMERS DEN CLUBHOUSE</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#C8C0E4] transition-colors hover:text-[#FF6B35]"
          >
            <span>BACK TO ARENA ENTRY</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
