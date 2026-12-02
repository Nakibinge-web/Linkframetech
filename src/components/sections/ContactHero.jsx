import React from 'react';
import { motion } from 'framer-motion';
import { EASE } from '../common/SectionEyebrow';

const CONTACT_PHOTO =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80';

export default function ContactHero() {
  return (
    <section className="relative min-h-[56vh] flex items-end overflow-hidden bg-bg-dark mb-0">
      {/* Subtle architectural workspace backdrop with directional dark fade */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: EASE }}
        className="absolute inset-0"
      >
        <img
          src={CONTACT_PHOTO}
          alt=""
          className="w-full h-full object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-bg-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/60" />
      </motion.div>

      <div className="absolute top-0 right-[30%] w-px h-full bg-text-light/[0.06] hidden lg:block pointer-events-none" />

      <div className="max-w-[90rem] mx-auto relative z-10 px-5 sm:px-8 lg:px-14 pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="flex items-center gap-3 mb-7 sm:mb-8"
        >
          <span className="w-4 h-[2px] bg-brand-orange" />
          <span className="text-text-muted text-xs font-medium tracking-[0.22em] uppercase">
            Contact
          </span>
          <span className="h-px w-20 sm:w-24 bg-text-light/10 hidden sm:inline-block" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h1 className="font-fraunces font-bold text-text-light leading-[1.02] tracking-tight text-4xl sm:text-5xl lg:text-[4.75rem]">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
                className="block"
              >
                Let&apos;s start a
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
                className="block text-brand-orange"
              >
                conversation.
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <p className="text-text-muted text-sm sm:text-base leading-[1.85] max-w-sm">
              Tell us what you are building — software, an internal information system, or visual media. We respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-bg-dark to-transparent pointer-events-none" />
    </section>
  );
}
