import React from 'react';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const EARTH_BG =
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80';

const layers = [
  {
    num: '01',
    subtitle: 'Foundation Layer',
    title: 'Software & Systems Development',
    summary:
      'Custom websites, mobile apps, enterprise systems, server configurations, and networking infrastructure.',
    detail:
      'We develop custom websites, mobile applications, enterprise systems, and handle complete IT infrastructure including server configurations, networking services, WiFi installations, hotspot setups, and security camera systems.',
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1000&q=80',
  },
  {
    num: '02',
    subtitle: 'Intelligence Layer',
    title: 'Information Management & Infrastructure',
    summary:
      'Database systems, cloud hosting, network security, and intelligent data processing solutions.',
    detail:
      'We design and implement comprehensive data management systems, cloud hosting solutions, network security protocols, and intelligent processing pipelines — built to optimize databases and scale seamlessly.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80',
  },
  {
    num: '03',
    subtitle: 'Experience Layer',
    title: 'Visual Effects & Content Creation',
    summary:
      'Motion graphics, video production, static design, VFX, video editing, and content strategy.',
    detail:
      'We create compelling visual content including motion graphics, static designs, professional video shooting and editing, visual effects, and comprehensive content creation strategies from concept to delivery.',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1000&q=80',
  },
];

export default function ServicesPhilosophy() {
  return (
    <section className="relative bg-bg-dark text-text-light py-16 sm:py-20 lg:py-28 overflow-hidden">
      {/* Cosmic Earth Background Image with Flat Dark Scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={EARTH_BG}
          alt=""
          className="w-full h-full object-cover opacity-[0.55]"
        />
        <div className="absolute inset-0 bg-bg-dark/70" />
      </div>

      <div className="max-w-[90rem] mx-auto relative z-10 px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="max-w-2xl mb-14"
        >
          <SectionEyebrow label="Our Philosophy" className="mb-4" />
          <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.05] mb-5">
            Three disciplines.{' '}
            <span className="text-brand-orange">One execution layer.</span>
          </h2>
          <p className="text-text-muted text-base leading-[1.8]">
            We don&apos;t compartmentalize creativity. Every project benefits from the full spectrum of our engineering, systems, and visual teams.
          </p>
        </motion.div>

        <div className="border-t border-text-light/20 divide-y divide-text-light/20">
          {layers.map((layer, idx) => (
            <motion.div
              key={layer.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-4">
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-orange block mb-2">
                  {layer.num} · {layer.subtitle}
                </span>
                <h3 className="font-fraunces text-2xl sm:text-3xl font-bold">
                  {layer.title}
                </h3>
              </div>

              <div className="lg:col-span-5">
                <p className="text-text-light/90 text-sm sm:text-base leading-[1.8] mb-3">
                  {layer.summary}
                </p>
                <p className="text-text-muted text-xs sm:text-sm leading-[1.8]">
                  {layer.detail}
                </p>
              </div>

              <div className="lg:col-span-3 aspect-[16/10] overflow-hidden border border-text-light/20">
                <img
                  src={layer.image}
                  alt={layer.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
