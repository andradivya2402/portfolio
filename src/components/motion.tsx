import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const viewportOnce = { once: true, amount: 0.2 } as const;

export function FadeIn({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Section heading block: mono label + large heading with cyan period. */
export function SectionHeading({
  label,
  title,
  className,
}: {
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <FadeIn className={className}>
      <p className="section-label mb-3">{label}</p>
      <h2 className="section-heading">
        {title}
        <span className="text-cyanx">.</span>
      </h2>
    </FadeIn>
  );
}
