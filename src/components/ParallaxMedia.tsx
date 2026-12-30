import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ParallaxMediaProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  range?: number;
}

export function ParallaxMedia({
  src,
  alt,
  className = '',
  imgClassName = '',
  range = 28,
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={prefersReducedMotion ? undefined : { y }}
        className={`h-[114%] w-full -translate-y-[6%] object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}
