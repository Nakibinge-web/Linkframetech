import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';
import { projects, projectFilters } from '../../data/projectsData';

export default function PortfolioShowcase() {
  const [active, setActive] = useState('all');

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="relative bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        <SectionEyebrow
          label="Selected Work"
          textClass="text-brand-blue"
          className="mb-4"
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 sm:mb-14 border-b border-bg-dark/15">
          <div className="flex flex-wrap items-center gap-2">
            {projectFilters.map(({ label, value }) => {
              const isSelected = active === value;
              const count =
                value === 'all'
                  ? projects.length
                  : projects.filter((p) => p.category === value).length;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActive(value)}
                  className={`px-4 py-2 sm:px-5 sm:py-2.5 text-xs font-semibold tracking-[0.16em] uppercase border transition-colors ${
                    isSelected
                      ? 'bg-brand-orange border-brand-orange text-bg-dark'
                      : 'bg-text-light border-bg-dark/20 text-bg-dark/75 hover:border-brand-blue hover:text-brand-blue'
                  }`}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>

          <span className="text-xs font-medium tracking-[0.2em] uppercase text-bg-dark/60">
            Showing {filtered.length} of {projects.length} Case Studies
          </span>
        </div>

        {/* Exhibition Alternating Case Cards */}
        <div className="space-y-12">
          {filtered.map((p, idx) => {
            const imgRight = idx % 2 === 1;
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, ease: EASE }}
                className="bg-text-light border border-bg-dark/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
              >
                {/* Clean Image Column */}
                <Link
                  to={`/portfolio/${p.slug}`}
                  className={`lg:col-span-6 relative aspect-[16/10] lg:aspect-auto min-h-[290px] overflow-hidden bg-bg-dark group block ${
                    imgRight ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-text-light bg-bg-dark/90">
                    {p.badge}
                  </span>
                  <span className="absolute top-4 right-4 px-2.5 py-1 text-[11px] font-semibold bg-text-light text-bg-dark tabular-nums">
                    {p.num}
                  </span>
                </Link>

                {/* Crisp Editorial Preview Column */}
                <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-blue">
                        {p.client} · {p.location}
                      </span>
                      <span className="text-xs font-semibold text-brand-orange">
                        Built {p.year}
                      </span>
                    </div>

                    <h2 className="font-fraunces text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                      <Link
                        to={`/portfolio/${p.slug}`}
                        className="hover:text-brand-blue transition-colors"
                      >
                        {p.title}
                      </Link>
                    </h2>

                    <p className="text-bg-dark/80 text-base leading-[1.8]">
                      {p.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-bg-dark/15 flex items-center justify-start">
                    <Link
                      to={`/portfolio/${p.slug}`}
                      className="group inline-flex items-center gap-3 bg-brand-blue text-text-light px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-brand-orange hover:text-bg-dark"
                    >
                      <span>View Case Study</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
