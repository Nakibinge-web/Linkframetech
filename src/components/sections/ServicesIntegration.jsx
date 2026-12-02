import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const benefits = [
  {
    num: '01',
    tag: 'Ecosystem',
    title: 'Complete Digital Solutions',
    desc: 'From custom web development and mobile apps to network infrastructure and security camera installations — we handle your entire digital ecosystem.',
  },
  {
    num: '02',
    tag: 'Systems',
    title: 'Integrated Infrastructure',
    desc: 'Server configurations, hosting solutions, WiFi setups, and networking services engineered to work seamlessly with your custom applications.',
  },
  {
    num: '03',
    tag: 'Creative',
    title: 'Professional Media Production',
    desc: 'Video shooting, editing, motion graphics, and VFX services built to complement your technical platforms and brand systems.',
  },
];

const pipeline = [
  {
    step: '01',
    title: 'Requirements & Infrastructure Planning',
    desc: 'Analyzing your needs across software, networking, hosting, and media production.',
  },
  {
    step: '02',
    title: 'Integrated System Design',
    desc: 'Planning server configurations, database architecture, network layout, and content together.',
  },
  {
    step: '03',
    title: 'Parallel Implementation',
    desc: 'Simultaneous build across applications, infrastructure setup, camera systems, and visual media.',
  },
  {
    step: '04',
    title: 'Complete Solution Delivery',
    desc: 'Unified handover with live hosting, resilient networking, applications, and launch media.',
  },
];

export default function ServicesIntegration() {
  return (
    <section className="relative bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14"
        >
          <div className="lg:col-span-7">
            <SectionEyebrow
              label="Integrated Approach"
              textClass="text-brand-blue"
              className="mb-4"
            />
            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.05]">
              Integrated by design,
              <br />
              <span className="text-brand-orange">executed as one.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
            <p className="text-bg-dark/75 text-sm sm:text-base leading-[1.8] max-w-md lg:text-right">
              Our three-layer approach isn&apos;t just organizational — it&apos;s strategic. Each discipline strengthens the next.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-brand-blue text-text-light px-7 py-3.5 text-sm font-medium transition-colors duration-200 hover:bg-brand-orange"
            >
              <span>Start Your Integrated Project</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </motion.div>

        {/* 3 Integration Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {benefits.map((b, idx) => (
            <motion.div
              key={b.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className={`bg-text-light border border-bg-dark/15 border-t-4 ${
                idx === 1 ? 'border-t-brand-blue' : 'border-t-brand-orange'
              } p-8 sm:p-9 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-fraunces text-3xl font-bold text-brand-orange">
                    {b.num}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-blue">
                    {b.tag}
                  </span>
                </div>
                <h3 className="font-fraunces text-2xl font-bold mb-3">
                  {b.title}
                </h3>
                <p className="text-bg-dark/75 text-sm leading-[1.85]">
                  {b.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Delivery Strip with generous mobile spacing */}
        <div className="pt-12 border-t border-bg-dark/15">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-blue mb-8">
            Delivery Sequence
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
            {pipeline.map((p, idx) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
                className="border-l-2 border-brand-orange pl-5 py-1"
              >
                <span className="text-xs font-semibold text-brand-orange block mb-2">
                  {p.step}
                </span>
                <h4 className="font-fraunces text-lg sm:text-xl font-bold mb-2 leading-snug">
                  {p.title}
                </h4>
                <p className="text-xs sm:text-sm text-bg-dark/75 leading-[1.8]">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
