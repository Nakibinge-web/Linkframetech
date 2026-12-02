import React from 'react';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE } from '../common/SectionEyebrow';

const CODE_PHOTO =
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1600&q=80';

export default function ServicesHero() {
  return (
    <section className="relative min-h-[62vh] sm:min-h-[68vh] flex items-end overflow-hidden bg-bg-dark text-text-light mb-0">
      {/* Background Code Image with Left-to-Right Dark Fade */}
      <div className="absolute inset-0">
        <img
          src={CODE_PHOTO}
          alt=""
          className="w-full h-full object-cover object-[75%_center] opacity-[0.38]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/85 to-bg-dark/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/55" />
      </div>

      <div className="max-w-[90rem] mx-auto relative z-10 px-5 sm:px-8 lg:px-14 pt-32 sm:pt-36 pb-16 sm:pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-3xl"
        >
          <SectionEyebrow label="Our Services" className="mb-6" />

          <h1 className="font-fraunces font-bold leading-[1.0] tracking-tight text-4xl sm:text-5xl lg:text-[4.75rem] mb-6">
            We don&apos;t just
            <br />
            <span className="text-brand-orange">build software.</span>
            <br />
            <span className="text-text-muted">We engineer experiences.</span>
          </h1>

          <p className="text-text-muted text-base sm:text-lg leading-[1.75] max-w-xl">
            Intelligent systems and visual media built to transform how organizations work.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
