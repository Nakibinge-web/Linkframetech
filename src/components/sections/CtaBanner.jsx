import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-bg-dark text-text-light mt-0 mb-0 border-t border-text-light/15">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full border-b border-text-light/15">
        {/* Left 7 Cols: Dark Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="lg:col-span-7 bg-bg-dark text-text-light px-5 sm:px-8 lg:px-14 xl:px-16 py-16 lg:py-24 flex flex-col justify-between"
        >
          <div>
            <SectionEyebrow label="Next Step" className="mb-5" />
            <h2 className="font-fraunces text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.04] mb-6">
              Your vision.
              <br />
              <span className="text-brand-orange">Our systems.</span>
              <br />
              <span className="text-text-muted">One outcome.</span>
            </h2>
            <p className="text-text-muted text-sm sm:text-base leading-[1.8] max-w-lg">
              From architecture to final frame — we build the software, systems, and visuals that move organizations forward.
            </p>
          </div>
          <p className="pt-10 text-xs tracking-[0.2em] uppercase text-text-muted">
            Software Engineering &nbsp;/&nbsp; IMS Solutions &nbsp;/&nbsp; VFX &amp; Media
          </p>
        </motion.div>

        {/* Right 5 Cols: Deep Blue (#004D66) CTA Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          className="lg:col-span-5 bg-brand-blue text-text-light px-5 sm:px-8 lg:px-14 py-16 lg:py-24 flex flex-col justify-center"
        >
          <span className="text-brand-orange text-xs font-semibold tracking-[0.22em] uppercase mb-4">
            Accepting New Projects
          </span>
          <h3 className="font-fraunces text-3xl sm:text-4xl font-bold mb-4">
            Ready to start?
          </h3>
          <p className="text-text-light/85 text-sm sm:text-base leading-[1.8] mb-8 max-w-sm">
            Whether it&apos;s a web platform, an information management system, or a full VFX pipeline — let&apos;s talk.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-brand-orange text-text-light text-sm font-medium px-7 py-3.5 hover:opacity-90 transition-opacity"
            >
              <span>Start a Project</span>
              <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/portfolio"
              className="text-xs font-medium tracking-[0.14em] uppercase text-text-light border-b border-text-light/40 pb-1 hover:border-brand-orange transition-colors"
            >
              See our work first →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
