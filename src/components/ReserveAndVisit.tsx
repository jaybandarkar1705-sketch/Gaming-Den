import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { GAMING_ZONES, VENUE_INFO } from '../data/venue';
import { MagneticButton } from './MagneticButton';
import { RevealGroup, RevealItem } from './Reveal';

interface ReserveAndVisitProps {
  selectedZoneId: string;
  onZoneChange: (zoneId: string) => void;
}

const TIME_SLOTS = [
  '12:00 PM',
  '2:30 PM',
  '5:00 PM',
  '7:30 PM',
  '9:30 PM',
  '11:00 PM',
];

export function ReserveAndVisit({
  selectedZoneId,
  onZoneChange,
}: ReserveAndVisitProps) {
  const [date, setDate] = useState('2026-12-31');
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [guests, setGuests] = useState('4');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const hover = useMotionValue(0);
  const smoothHover = useSpring(hover, { stiffness: 180, damping: 24 });
  const glowBg = useMotionTemplate`radial-gradient(460px circle at ${spotX}% ${spotY}%, rgba(255, 107, 53, 0.14), rgba(66, 217, 232, 0.06) 45%, transparent 72%)`;

  useEffect(() => {
    setSubmitted(false);
  }, [selectedZoneId]);

  const activeZone =
    GAMING_ZONES.find((z) => z.id === selectedZoneId) ?? GAMING_ZONES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="reserve"
      className="relative z-10 border-t border-[#4D3F7A] py-24 md:py-36"
      style={{
        background:
          'radial-gradient(ellipse 90% 70% at 18% 24%, rgba(53, 36, 90, 0.96) 0%, rgba(41, 32, 68, 0.95) 55%, rgba(33, 27, 58, 0.96) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF6B35]/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <RevealGroup className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Location, Hours & Brand Info */}
          <div className="lg:col-span-5">
            <RevealItem>
              <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF6B35]">
                <span className="h-px w-6 bg-[#FF6B35]" />
                <span>06 / VISIT &amp; RESERVE</span>
              </div>
            </RevealItem>

            <RevealItem>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.92] text-[#F5F2FF] sm:text-6xl">
                PULL UP A CHAIR.
              </h2>
            </RevealItem>

            <RevealItem>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#DED8F6]">
                Walk-ins are always welcome across the floor. For prime evening
                hours, squad blocks, or private PS5 suites, lock in your table
                ahead of time.
              </p>
            </RevealItem>

            <RevealItem>
              <div className="mt-10 space-y-6 border-t border-[#4D3F7A]/70 pt-8 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                      LOCATION
                    </p>
                    <p className="mt-1 font-medium text-[#F5F2FF]">
                      {VENUE_INFO.addressLine1}
                    </p>
                    <p className="text-[#C8C0E4]">{VENUE_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                      HOURS
                    </p>
                    <p className="mt-1 text-[#F5F2FF]">{VENUE_INFO.hoursWeekday}</p>
                    <p className="text-[#C8C0E4]">{VENUE_INFO.hoursWeekend}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                      DESK &amp; GROUP INQUIRIES
                    </p>
                    <p className="mt-1 text-[#F5F2FF]">{VENUE_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B35]" />
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9B91C2]">
                      EMAIL
                    </p>
                    <p className="mt-1 text-[#F5F2FF]">{VENUE_INFO.email}</p>
                  </div>
                </div>
              </div>
            </RevealItem>
          </div>

          {/* Right: Midnight-Purple Booking Request Panel contrasting against Highlight Electric Purple */}
          <div className="lg:col-span-7">
            <RevealItem>
              <div
                ref={panelRef}
                onPointerMove={(e) => {
                  if (prefersReducedMotion || e.pointerType !== 'mouse' || !panelRef.current)
                    return;
                  const rect = panelRef.current.getBoundingClientRect();
                  spotX.set(((e.clientX - rect.left) / rect.width) * 100);
                  spotY.set(((e.clientY - rect.top) / rect.height) * 100);
                }}
                onPointerEnter={(e) => {
                  if (!prefersReducedMotion && e.pointerType === 'mouse') hover.set(1);
                }}
                onPointerLeave={() => hover.set(0)}
                className="relative overflow-hidden border border-[#5B4B90] bg-[#171329]/95 p-6 shadow-[0_24px_60px_-20px_rgba(14,10,32,0.8)] sm:p-8 md:p-10"
              >
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: glowBg, opacity: smoothHover }}
                    className="pointer-events-none absolute inset-0 z-0"
                  />
                )}

                <div className="relative z-10">
                  {submitted ? (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="py-6"
                    >
                      <div className="inline-flex h-10 w-10 items-center justify-center border border-[#FF6B35] bg-[#FF6B35]/15 text-[#FF6B35]">
                        <Check className="h-5 w-5" />
                      </div>
                      <p className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#42D9E8]">
                        REQUEST PREPARED
                      </p>
                      <h3 className="mt-2 font-display text-4xl font-bold uppercase text-[#F5F2FF]">
                        WE HAVE YOUR TABLE DETAILS READY.
                      </h3>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#C8C0E4]">
                        Thanks, <span className="text-[#F5F2FF]">{name}</span>. Your
                        session summary for{' '}
                        <span className="text-[#F5F2FF]">{activeZone.name}</span> on{' '}
                        <span className="text-[#F5F2FF]">{date}</span> at{' '}
                        <span className="text-[#F5F2FF]">{timeSlot}</span> ({guests}{' '}
                        guests) is logged below—call our desk at{' '}
                        <span className="text-[#F5F2FF]">{VENUE_INFO.phone}</span> if
                        you need instant confirmation for tonight.
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#3D3263] py-5 font-mono-tech text-xs sm:grid-cols-4">
                        <div>
                          <p className="text-[10px] text-[#9B91C2]">ZONE</p>
                          <p className="mt-1 text-[#F5F2FF]">{activeZone.shortName}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#9B91C2]">DATE</p>
                          <p className="mt-1 text-[#F5F2FF]">{date}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#9B91C2]">SLOT</p>
                          <p className="mt-1 text-[#F5F2FF]">{timeSlot}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-[#9B91C2]">PARTY</p>
                          <p className="mt-1 text-[#F5F2FF]">{guests} Guests</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-7 cursor-pointer border border-[#4D3F7A] px-5 py-3 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#F5F2FF] transition-colors hover:border-[#FF6B35] hover:text-[#FF6B35]"
                      >
                        Modify Request
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="flex items-baseline justify-between border-b border-[#3D3263] pb-4">
                        <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2FF] sm:text-3xl">
                          Request a Session
                        </h3>
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FF6B35]">
                          {activeZone.hourlyRate}
                        </span>
                      </div>

                      {/* Zone selector pills */}
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]">
                          Select Activity
                        </label>
                        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {GAMING_ZONES.map((zone) => {
                            const isSelected = zone.id === activeZone.id;
                            return (
                              <button
                                key={zone.id}
                                type="button"
                                onClick={() => onZoneChange(zone.id)}
                                className={`cursor-pointer border px-3 py-2.5 text-left text-xs font-medium transition-all duration-200 ${
                                  isSelected
                                    ? 'border-[#FF6B35] bg-[#FF6B35] text-[#171329]'
                                    : 'border-[#3D3263] bg-[#211B3A] text-[#DED8F6] hover:border-[#62519E]'
                                }`}
                              >
                                {zone.shortName}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Date & Party Size */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="reserve-date"
                            className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]"
                          >
                            Date
                          </label>
                          <input
                            id="reserve-date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                            className="mt-2 w-full border border-[#3D3263] bg-[#211B3A] px-3.5 py-2.5 text-sm text-[#F5F2FF] transition-colors focus:border-[#FF6B35] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="reserve-guests"
                            className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]"
                          >
                            Players / Group Size
                          </label>
                          <select
                            id="reserve-guests"
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                            className="mt-2 w-full border border-[#3D3263] bg-[#211B3A] px-3.5 py-2.5 text-sm text-[#F5F2FF] transition-colors focus:border-[#FF6B35] focus:outline-none"
                          >
                            <option value="1">1 Player (Solo)</option>
                            <option value="2">2 Players</option>
                            <option value="4">3–4 Players</option>
                            <option value="6">5–6 Players (Squad / Suite)</option>
                            <option value="8+">8+ Guests (Group Block)</option>
                          </select>
                        </div>
                      </div>

                      {/* Time Slots */}
                      <div>
                        <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]">
                          Preferred Arrival Window
                        </span>
                        <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                          {TIME_SLOTS.map((slot) => {
                            const activeSlot = slot === timeSlot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setTimeSlot(slot)}
                                className={`cursor-pointer border py-2 font-mono-tech text-[11px] transition-colors ${
                                  activeSlot
                                    ? 'border-[#FF6B35] bg-[#292044] text-[#FF6B35]'
                                    : 'border-[#3D3263] bg-[#211B3A] text-[#C8C0E4] hover:text-[#F5F2FF]'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Contact */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="reserve-name"
                            className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]"
                          >
                            Your Name
                          </label>
                          <input
                            id="reserve-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Full name"
                            required
                            className="mt-2 w-full border border-[#3D3263] bg-[#211B3A] px-3.5 py-2.5 text-sm text-[#F5F2FF] placeholder:text-[#9B91C2] transition-colors focus:border-[#FF6B35] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="reserve-phone"
                            className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C8C0E4]"
                          >
                            Phone Number
                          </label>
                          <input
                            id="reserve-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            required
                            className="mt-2 w-full border border-[#3D3263] bg-[#211B3A] px-3.5 py-2.5 text-sm text-[#F5F2FF] placeholder:text-[#9B91C2] transition-colors focus:border-[#FF6B35] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col justify-between gap-4 border-t border-[#3D3263] pt-6 sm:flex-row sm:items-center">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9B91C2]">
                          NO PREPAYMENT REQUIRED · PAY AT THE DESK
                        </p>
                        <MagneticButton type="submit" variant="primary">
                          Hold My {activeZone.shortName}
                        </MagneticButton>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </RevealItem>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
