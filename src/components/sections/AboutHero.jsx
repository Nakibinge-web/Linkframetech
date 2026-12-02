import React from 'react';
import { motion } from 'framer-motion';
import { EASE } from '../common/SectionEyebrow';

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1800&q=80';

export default function AboutHero() {
  return (
    <section className="relative min-h-[58vh] flex items-end overflow-hidden bg-bg-dark mb-0">
      {/* Partially visible photo with directional dark fade */}
      <div className="absolute inset-0">
        <img
          src={HERO_PHOTO}
          alt=""
          className="w-full h-full object-cover opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/70 to-bg-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/60" />
      </div>

      {/* Subtle architectural hairlines matching Portfolio hero */}
      <div className="absolute top-0 right-[30%] w-px h-full bg-text-light/[0.06] hidden lg:block pointer-events-none" />

      {/* Content */}
      <div className="max-w-[90rem] mx-auto relative z-10 px-5 sm:px-8 lg:px-14 pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="flex items-center gap-3 mb-7 sm:mb-8">
            <span className="w-4 h-[2px] bg-brand-orange" />
            <span className="text-text-muted text-xs font-medium tracking-[0.22em] uppercase">
              About Us
            </span>
            <span className="h-px w-20 sm:w-24 bg-text-light/10 hidden sm:inline-block" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-fraunces font-bold text-text-light leading-[1.02] tracking-tight text-4xl sm:text-5xl lg:text-[4.75rem]">
                Software, Systems
                <br />
                <span className="text-brand-orange">&amp; Visuals.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start">
              <p className="text-text-muted text-sm sm:text-base leading-[1.85] max-w-sm">
                A cross-discipline team of engineers, architects, and visual artists — building systems that move organizations forward.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Seamless bottom fade into page */}
      <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-bg-dark to-transparent pointer-events-none" />
    </section>
  );
}
