import { ATMOSPHERE_IMAGES } from '../data/venue';
import { ParallaxMedia } from './ParallaxMedia';
import { RevealGroup, RevealItem } from './Reveal';

export function EditorialManifesto() {
  return (
    <section
      id="philosophy"
      className="relative z-10 border-t border-[#3D3263] py-24 md:py-36"
      style={{
        background:
          'linear-gradient(180deg, rgba(33, 27, 58, 0.94) 0%, rgba(23, 19, 41, 0.90) 100%)',
      }}
    >
      {/* Subtle section horizon sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealGroup className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5">
            <RevealItem>
              <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                <span className="h-px w-6 bg-[#FF6B35]" />
                <span>01 / THE PHILOSOPHY</span>
              </div>
            </RevealItem>

            <RevealItem>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.92] text-[#F5F2FF] sm:text-5xl md:text-6xl">
                NOT AN ARCADE.
                <br />
                A PROPER ROOM
                <br />
                <span className="text-[#FF6B35]">TO PLAY.</span>
              </h2>
            </RevealItem>

            <RevealItem>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#C8C0E4]">
                <p>
                  Most game spaces force a choice between blinding basements and
                  cramped corner tables. GAMERS DEN is built like a modern
                  social clubhouse—deep indigo architecture, warm directional
                  pendants, and acoustic calm between zones.
                </p>
                <p>
                  Whether Friday starts with five-stack ranked queues on 240Hz
                  displays, shifts into late-night frames of 12-foot snooker, or
                  gathers three generations around a powdered carrom board on
                  Sunday afternoon, every game gets room to breathe.
                </p>
              </div>
            </RevealItem>

            <RevealItem>
              <dl className="mt-10 grid grid-cols-3 border-t border-[#3D3263] pt-6">
                <div className="pr-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                    DISCIPLINES
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F5F2FF] sm:text-3xl">
                    06 ZONES
                  </dd>
                </div>
                <div className="border-l border-[#3D3263] px-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                    LIGHTING
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F5F2FF] sm:text-3xl">
                    LOW-GLARE
                  </dd>
                </div>
                <div className="border-l border-[#3D3263] pl-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                    CROWD
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F5F2FF] sm:text-3xl">
                    ALL AGES
                  </dd>
                </div>
              </dl>
            </RevealItem>
          </div>

          {/* Right Layered Parallax Photography Composition */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-end">
              <RevealItem className="sm:col-span-8">
                <figure className="group">
                  <div className="relative overflow-hidden border border-[#4D3F7A] bg-[#292044] shadow-[0_24px_60px_-20px_rgba(14,10,32,0.75)]">
                    <ParallaxMedia
                      src={ATMOSPHERE_IMAGES.manifestoLead}
                      alt="Friends relaxing on a sofa playing console games together"
                      className="aspect-[4/3]"
                      imgClassName="object-[50%_28%] brightness-[0.88] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      range={22}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171329]/75 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 border border-[#4D3F7A] bg-[#171329]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F5F2FF]">
                      COUCH CO-OP &amp; LOUNGE
                    </span>
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C8C0E4]">
                    <span>SOCIAL CO-OP &amp; LOUNGE SEATING</span>
                    <span className="text-[#9B91C2]">FLOOR NORTH</span>
                  </figcaption>
                </figure>
              </RevealItem>

              <RevealItem className="sm:col-span-4 sm:pb-6">
                <figure className="group">
                  <div className="relative overflow-hidden border border-[#4D3F7A] bg-[#292044] transition-colors duration-300 group-hover:border-[#FF6B35]/70">
                    <ParallaxMedia
                      src={ATMOSPHERE_IMAGES.manifestoDetail}
                      alt="Player holding a DualSense wireless controller in dark lounge lighting"
                      className="aspect-[3/4]"
                      imgClassName="object-[50%_38%] brightness-[0.88] contrast-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      range={16}
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C8C0E4]">
                    <span>DUALSENSE HARDWARE</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#42D9E8]" />
                  </figcaption>
                </figure>
              </RevealItem>
            </div>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
