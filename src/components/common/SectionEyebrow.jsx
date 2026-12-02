import React from 'react';
import { motion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT = { once: true, amount: 0.1 };

export default function SectionEyebrow({
  label,
  textClass = 'text-brand-orange',
  barClass = 'bg-brand-orange',
  className = 'mb-4',
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.45, ease: EASE }}
        className={`w-6 h-0.5 origin-left inline-block ${barClass}`}
      />
      <span className={`text-xs font-semibold tracking-[0.22em] uppercase ${textClass}`}>
        {label}
      </span>
    </div>
  );
}
