import React from 'react';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';
import TechLogo from '../common/TechLogo';

export default function ProjectDetailStack({ project }) {
  const layers = project.stackBreakdown || [];

  return (
    <section className="bg-bg-dark text-text-light py-16 sm:py-20 lg:py-28">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <SectionEyebrow label="Engineering & Production" className="mb-4" />
            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.04]">
              Technology stack &amp;{' '}
              <span className="text-brand-orange">system layers.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-text-muted text-sm sm:text-base leading-[1.8] max-w-md lg:ml-auto lg:text-right">
              Every tool, framework, and runtime layer selected for performance, security, and long-term maintainability.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-text-light/15 divide-y md:divide-y-0 md:divide-x divide-text-light/15">
          {layers.map((group, idx) => (
            <motion.div
              key={group.layer}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
              className="py-10 md:py-12 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <div className="flex items-baseline justify-between mb-7">
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-orange">
                  0{idx + 1} · {group.layer}
                </span>
                <span className="text-xs text-text-muted">
                  {group.items.length} tools
                </span>
              </div>

              <ul className="space-y-5 text-base sm:text-lg text-text-light">
                {group.items.map((tech) => (
                  <li key={tech} className="flex items-center gap-4">
                    <TechLogo name={tech} />
                    <span className="font-medium">{tech}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
