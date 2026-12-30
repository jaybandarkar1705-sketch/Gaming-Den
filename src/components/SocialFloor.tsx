import { ArrowRight } from 'lucide-react';
import { ATMOSPHERE_IMAGES } from '../data/venue';
import { ParallaxMedia } from './ParallaxMedia';
import { RevealGroup, RevealItem } from './Reveal';

interface SocialFloorProps {
  onReserveClick: (zoneId?: string) => void;
}

const SOCIAL_PROGRAMS = [
  {
    code: '01',
    title: 'Crew Nights',
    detail:
      'Start with ranked matches in the PC bay, move to 8-ball pool after midnight, and finish with doubles table tennis without leaving the floor.',
    tag: 'LATE HOURS · UNTIL 2 AM WEEKENDS',
  },
  {
    code: '02',
    title: 'Family Weekends',
    detail:
      'Daylight hours built for multi-generational gatherings—carrom booths, casual PS5 couch co-op, and beginner-friendly pool tables in calm light.',
    tag: 'DAYLIGHT HOURS · ALL AGES WELCOME',
  },
  {
    code: '03',
    title: 'Private Squads & Milestones',
    detail:
      'Reserve consecutive PS5 suites, a block of PC stations, or a combined cue-and-console wing for birthdays, team nights, and friendly brackets.',
    tag: 'CUSTOM FLOOR BLOCKS · GROUP RATES',
  },
];

export function SocialFloor({ onReserveClick }: SocialFloorProps) {
  return (
    <section
      id="social-floor"
      className="relative z-10 border-t border-[#4D3F7A] py-24 md:py-36"
      style={{
        background:
          'linear-gradient(135deg, rgba(41, 32, 68, 0.94) 0%, rgba(53, 36, 90, 0.88) 52%, rgba(33, 27, 58, 0.94) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/35 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealGroup>
          {/* Full-width Parallax Editorial Lifestyle Banner */}
          <RevealItem>
            <div className="group relative overflow-hidden border border-[#4D3F7A] bg-[#171329] shadow-[0_24px_60px_-20px_rgba(14,10,32,0.75)]">
              <ParallaxMedia
                src={ATMOSPHERE_IMAGES.socialBanner}
                alt="Friends and family gathered together in the gaming lounge"
                className="aspect-[16/10] md:aspect-[21/9]"
                imgClassName="object-[50%_26%] brightness-[0.76] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                range={26}
              />

              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(23,19,41,0.94) 0%, rgba(33,27,58,0.72) 48%, rgba(23,19,41,0.16) 100%)',
                }}
              />

              <div className="relative z-10 flex max-w-xl flex-col justify-end p-6 sm:absolute sm:inset-y-0 sm:left-0 md:justify-center md:p-12">
                <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                  <span className="h-px w-6 bg-[#FF6B35]" />
                  <span>04 / SOCIAL ATMOSPHERE</span>
                </div>
                <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[#F5F2FF] sm:text-5xl md:text-6xl">
                  BUILT FOR CREWS, FAMILIES &amp; LATE NIGHTS.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#DED8F6] md:text-base">
                  A gaming space shouldn’t isolate players behind closed doors.
                  Our floor blends quiet competition bays with open rooms where
                  everyone plays at their own pace.
                </p>
              </div>
            </div>
          </RevealItem>

          {/* Animated Index Rows with Hover Light Beam */}
          <div className="mt-14 border-t border-[#4D3F7A]">
            {SOCIAL_PROGRAMS.map((item) => (
              <RevealItem key={item.code}>
                <div className="group relative grid grid-cols-1 gap-4 overflow-hidden border-b border-[#3D3263] py-7 transition-colors duration-300 hover:bg-[#35245A]/65 md:grid-cols-12 md:items-center md:gap-8 md:px-5">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[2px] scale-y-0 bg-[#FF6B35] transition-transform duration-300 ease-out group-hover:scale-y-100"
                  />

                  <div className="flex items-baseline gap-5 md:col-span-4">
                    <span className="font-mono-tech text-xs text-[#9B91C2] transition-colors group-hover:text-[#FF6B35]">
                      {item.code}
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2FF] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#C8C0E4] md:col-span-5">
                    {item.detail}
                  </p>

                  <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                      {item.tag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onReserveClick()}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FF6B35] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-label={`Inquire about ${item.title}`}
                    >
                      <span>Plan</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </RevealItem>
            ))}
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
