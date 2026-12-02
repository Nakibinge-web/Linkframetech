import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const reasons = [
  {
    num: '01',
    title: 'Cross-discipline expertise',
    body: 'Software, data systems, and visual media — one team, no vendor juggling, no context lost in translation.',
  },
  {
    num: '02',
    title: 'Built for Africa',
    body: 'We understand local markets, infrastructure realities, and the constraints that actually matter.',
  },
  {
    num: '03',
    title: 'Radical transparency',
    body: 'No black boxes. You see progress, give feedback, and stay in control at every stage.',
  },
  {
    num: '04',
    title: 'Long-term thinking',
    body: 'We build systems that scale with you — not quick fixes that break in six months.',
  },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-bg-dark text-text-light mt-0 mb-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left 5 Cols: Solid Brand Blue (#004D66) Manifesto */}
        <div className="lg:col-span-5 bg-brand-blue text-text-light px-5 sm:px-8 lg:px-14 xl:px-16 py-16 lg:py-24 flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <SectionEyebrow label="Why Linkframe" textClass="text-brand-grey" className="mb-5" />

            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.06] mb-6">
              Built to last.
              <br />
              <span className="text-brand-grey">Partnered to grow.</span>
            </h2>

            <p className="text-text-light/85 text-sm sm:text-base leading-[1.85] max-w-md">
              Most agencies hand you a product and disappear. We stay invested in your outcomes because your success is how we measure ours.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
            className="pt-8 mt-12 flex flex-wrap items-center justify-between gap-4"
          >
            <span className="text-[11px] tracking-[0.18em] uppercase text-text-light/80 font-medium">
              Accepting new projects
            </span>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-brand-orange text-text-light text-xs sm:text-sm font-medium px-6 py-3 hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>Start a Project</span>
              <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Right 7 Cols: Wide-Screen 2x2 Grid */}
        <div className="lg:col-span-7 bg-bg-dark text-text-light grid grid-cols-1 md:grid-cols-2 divide-y divide-text-light/10 md:divide-y-0">
          {reasons.map((r, idx) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className="px-5 py-10 sm:p-10 lg:p-14 xl:p-16 flex flex-col justify-between group"
            >
              <span className="font-fraunces text-3xl sm:text-4xl font-bold text-brand-orange block mb-6 leading-none">
                {r.num}
              </span>
              <div>
                <h3 className="font-fraunces text-xl sm:text-2xl font-bold text-text-light mb-3 group-hover:text-brand-orange transition-colors duration-200">
                  {r.title}
                </h3>
                <p className="text-text-muted text-sm sm:text-base leading-[1.85] max-w-md">
                  {r.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
