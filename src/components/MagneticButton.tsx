import { ReactNode, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.22);
    y.set(offsetY * 0.22);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#FF6B35] text-[#171329] hover:bg-[#FF8354] shadow-[0_10px_30px_-8px_rgba(255,107,53,0.5)]'
      : variant === 'outline'
        ? 'border border-[#FF6B35]/80 bg-[#211B3A]/80 text-[#FF6B35] hover:bg-[#FF6B35] hover:text-[#171329]'
        : 'border border-[#4D3F7A] bg-[#292044]/85 text-[#F5F2FF] hover:border-[#FF6B35] hover:text-[#FF6B35]';

  const baseClasses = `group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${variantClasses} ${className}`;

  const innerContent = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {href ? (
        <a href={href} aria-label={ariaLabel} className={baseClasses}>
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
