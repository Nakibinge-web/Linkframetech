import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const services = [
  {
    id: 'software',
    number: '01',
    title: 'Software Engineering',
    description:
      'Custom web applications, REST APIs, and internal systems engineered for your exact workflow — not adapted from templates.',
    tags: ['Web Apps', 'REST APIs', 'System Architecture', 'Integrations'],
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
  },
  {
    id: 'ims',
    number: '02',
    title: 'IMS Solutions',
    description:
      'Information management systems for schools, NGOs, and enterprises — reducing manual overhead and surfacing the insights that matter.',
    tags: ['School Systems', 'Inventory', 'Dashboards', 'Data Migration'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
  },
  {
    id: 'vfx',
    number: '03',
    title: 'VFX & Media',
    description:
      'Motion graphics, brand films, and visual effects crafted to communicate your story with cinematic precision and style.',
    tags: ['Motion Graphics', 'Visual Effects', 'Brand Films', 'Video Editing'],
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80',
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12"
        >
          <div>
            <SectionEyebrow label="What We Do" textClass="text-brand-blue" />
            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.06] text-bg-dark">
              One integrated system{' '}
              <span className="text-brand-blue block sm:inline">
                Three disciplines.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 bg-brand-blue text-text-light text-xs sm:text-sm font-medium px-6 py-3.5 transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
              >
                <span>Explore All Services</span>
                <span className="transition-transform duration-150 group-hover:translate-x-1">→</span>
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-brand-orange text-text-light text-xs sm:text-sm font-medium px-6 py-3.5 transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
              >
                Start a Project
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Horizontal Service Rows */}
        <div>
          {services.map((s, idx) => (
            <div key={s.id} className="relative">
              {/* Animated 1px Top Rule */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
                className="h-px w-full bg-bg-dark/15 origin-left"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-10 lg:py-14 items-center group">
                {/* Left: Index + Title + Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
                  className="lg:col-span-4"
                >
                  <span className="block text-brand-orange text-xs font-semibold tracking-[0.18em] mb-2">
                    {s.number}
                  </span>
                  <h3 className="font-fraunces text-2xl sm:text-3xl font-bold text-bg-dark mb-3 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-bg-dark/70 text-sm leading-[1.75] max-w-sm">
                    {s.description}
                  </p>
                </motion.div>

                {/* Middle: Vertical rule + Staggered Bullet list + Explore link */}
                <div className="lg:col-span-4 relative lg:pl-10">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                    className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-bg-dark/15 origin-top"
                  />

                  <ul className="space-y-2.5 mb-5">
                    {s.tags.map((tag, tagIdx) => (
                      <motion.li
                        key={tag}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: 0.12 + tagIdx * 0.05, ease: EASE }}
                        className="flex items-center gap-3 text-sm text-bg-dark/80 font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-bg-dark/70 shrink-0" />
                        <span>{tag}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    className="group/link inline-flex items-center gap-1.5 text-brand-blue text-xs font-semibold tracking-wide hover:text-brand-orange transition-colors duration-150"
                  >
                    <span>Explore</span>
                    <span className="transition-transform duration-150 group-hover/link:translate-x-1">→</span>
                  </Link>
                </div>

                {/* Right: Animated Rectangular Photo */}
                <div className="lg:col-span-4">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.55, delay: 0.12, ease: EASE }}
                    className="aspect-[16/10] w-full overflow-hidden bg-bg-dark/10"
                  >
                    <motion.img
                      src={s.image}
                      alt={s.title}
                      initial={{ scale: 1.06 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          ))}

          {/* Closing 1px Rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="h-px w-full bg-bg-dark/15 origin-left"
          />
        </div>

        {/* Bottom Thesis Line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <span className="text-brand-orange text-xs font-semibold tracking-[0.2em] uppercase">
            Integrated by design
          </span>
          <p className="text-bg-dark/70 text-xs sm:text-sm">
            Each discipline feeds the next — software powers the systems, systems inform the visuals.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
