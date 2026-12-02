import React from 'react';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

export default function ProjectDetailSolution({ project }) {
  const pairs = project.problemSolutions || [];

  return (
    <section className="relative overflow-hidden">
      {/* Upper Band: Brand Blue What We Built & Outcome */}
      <div className="bg-brand-blue text-text-light py-16 sm:py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE }}
          className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        >
          <div className="lg:col-span-7">
            <SectionEyebrow
              label="What We Built"
              textClass="text-brand-grey"
              className="mb-5"
            />
            <h2 className="font-fraunces text-3xl sm:text-4xl font-bold leading-tight mb-8">
              Engineered around real bottlenecks.
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 text-sm sm:text-base text-brand-grey leading-[1.75]">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-brand-orange mt-2.5 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-text-light/20 lg:pl-14 lg:py-2">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-orange block mb-3">
              Measured Outcome
            </span>
            <p className="font-fraunces text-2xl sm:text-3xl font-bold leading-snug text-text-light">
              {project.outcome}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Lower Band: Warm Grey Problem -> Solution Rows (Cardless) */}
      <div className="bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-32">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14 divide-y divide-bg-dark/15 border-y border-bg-dark/15">
          {pairs.map((p, idx) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
              className="py-12 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-orange block mb-3.5">
                  {p.num} · Problem Faced
                </span>
                <p className="font-fraunces text-xl sm:text-2xl font-bold text-bg-dark leading-[1.45]">
                  {p.problem}
                </p>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-bg-dark/15 lg:pl-14">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-blue block mb-3.5">
                  Solution — {p.solutionTitle}
                </span>
                <p className="text-sm sm:text-base text-bg-dark/80 leading-[1.9] max-w-2xl">
                  {p.solutionDetail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
