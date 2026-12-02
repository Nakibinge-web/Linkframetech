import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';
import TechLogo from '../common/TechLogo';
import { projects as allProjects } from '../../data/projectsData';

const projects = allProjects.slice(0, 3);

export default function ProjectsSection() {
  return (
    <section className="relative overflow-hidden bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28 border-t border-bg-dark/15">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8"
        >
          <div>
            <SectionEyebrow label="Our Work" className="mb-3" />
            <h2 className="font-fraunces text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-bg-dark leading-[1.05]">
              Projects we&apos;re proud of
            </h2>
          </div>

          <p className="text-bg-dark/65 text-xs sm:text-sm leading-relaxed max-w-sm lg:text-right font-mono">
            // Selected work across software, information systems, and visual media.
          </p>
        </motion.div>

        {/* Animated 1px Rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="h-px w-full bg-bg-dark/15 origin-left mb-12"
        />

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              className="bg-text-light border border-bg-dark/15 flex flex-col justify-between group"
            >
              <div>
                {/* Top Photo with Sharp Corner Badges */}
                <div className="relative aspect-[16/10] overflow-hidden bg-bg-dark">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-bg-dark text-text-light text-[10px] font-semibold tracking-[0.16em] uppercase px-3 py-1">
                    {p.badge}
                  </span>
                  <span className="absolute top-3.5 right-3.5 bg-text-light text-bg-dark text-[11px] font-bold px-2.5 py-1 border border-bg-dark/15">
                    {p.num}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-7 sm:p-8">
                  <h3 className="font-fraunces text-xl sm:text-2xl font-bold uppercase tracking-tight text-bg-dark mb-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-bg-dark/70 text-sm leading-[1.75] mb-6">
                    {p.summary}
                  </p>

                  {/* Square-Bulleted Metadata & Real Stack Logos */}
                  <ul className="space-y-2.5 text-xs text-bg-dark/80 font-medium">
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-brand-orange shrink-0" />
                      <span>
                        {p.client} ({p.year})
                      </span>
                    </li>
                    {p.tags.slice(0, 3).map((tag) => (
                      <li key={tag} className="flex items-center gap-2.5">
                        <TechLogo name={tag} size="w-4 h-4" />
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Full-Width Bottom Brand-Blue CTA Bar */}
              <div className="px-7 sm:px-8 pb-7 sm:pb-8">
                <Link
                  to={`/portfolio/${p.slug}`}
                  className="group/btn flex items-center justify-between w-full bg-brand-blue text-text-light text-xs font-semibold tracking-[0.16em] uppercase px-5 py-3.5 transition-colors duration-150 hover:bg-brand-orange"
                >
                  <span>View Case Study</span>
                  <span className="transition-transform duration-150 group-hover/btn:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Clean Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="pt-10 mt-12 border-t border-bg-dark/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <span className="text-xs tracking-[0.18em] uppercase text-bg-dark/65 font-medium">
            More projects in progress — check back soon.
          </span>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 text-brand-blue text-xs font-semibold tracking-[0.16em] uppercase hover:text-brand-orange transition-colors"
          >
            <span>See full portfolio</span>
            <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
