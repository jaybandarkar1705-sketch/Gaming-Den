import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onReserveClick: (zoneId?: string) => void;
}

const NAV_LINKS = [
  { id: 'philosophy', label: 'The Floor', href: '#philosophy' },
  { id: 'digital-arena', label: 'PC & PS5', href: '#digital-arena' },
  { id: 'cue-table-hall', label: 'Cue & Table', href: '#cue-table-hall' },
  { id: 'directory', label: 'Zones & Rates', href: '#directory' },
  { id: 'reserve', label: 'Visit', href: '#reserve' },
];

export function Navbar({ onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['top', ...NAV_LINKS.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -48% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#3D3263] bg-[#171329]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#171329]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 text-[#F5F2FF] focus:outline-none"
          aria-label="Gamers Den home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center border border-[#4D3F7A] bg-[#211B3A] font-display text-sm font-bold tracking-wider text-[#FF6B35] transition-colors duration-200 group-hover:border-[#FF6B35]">
            GD
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-[#42D9E8]" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl font-extrabold uppercase leading-none tracking-[0.06em]">
              GAMERS DEN
            </span>
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#9B91C2] transition-colors group-hover:text-[#C8C0E4]">
              ARENA &amp; TABLE HOUSE
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = scrolled && activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-[#F5F2FF]'
                    : 'text-[#C8C0E4] hover:text-[#F5F2FF]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF6B35]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <MagneticButton
              onClick={() => onReserveClick()}
              variant="primary"
              className="!px-5 !py-2.5"
            >
              Book a Table
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#3D3263] bg-[#211B3A] text-[#F5F2FF] transition-colors hover:border-[#FF6B35] lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked top reading hairline */}
      {!prefersReducedMotion && scrolled && (
        <motion.div
          style={{ scaleX }}
          className="h-[1px] w-full origin-left bg-gradient-to-r from-[#FF6B35] via-[#FF8354] to-[#42D9E8]/85"
        />
      )}

      {/* Mobile / Tablet Drawer */}
      {menuOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="border-t border-[#3D3263] bg-[#171329]/98 px-6 py-6 lg:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#292044] pb-3 font-display text-2xl font-bold uppercase tracking-wide text-[#F5F2FF]"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-[10px] text-[#FF6B35]">
                  0{idx + 1}
                </span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onReserveClick();
              }}
              className="mt-2 w-full cursor-pointer bg-[#FF6B35] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171329] transition-colors hover:bg-[#FF8354]"
            >
              Book a Table
            </button>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
