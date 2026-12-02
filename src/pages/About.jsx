import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AboutHero from '../components/sections/AboutHero';
import AboutIdentity from '../components/sections/AboutIdentity';
import ServicesSection from '../components/sections/Services';
import AboutTeam from '../components/sections/AboutTeam';
import WhyUs from '../components/sections/WhyUs';
import SectionEyebrow, { EASE, VIEWPORT } from '../components/common/SectionEyebrow';

const values = [
  {
    index: '01',
    title: 'Systems First',
    sub: 'Architecture before execution.',
    description: 'We architect before we build. Every solution is designed for scale, resilience, and long-term operability — not just the next sprint.',
    tag: 'Engineering',
  },
  {
    index: '02',
    title: 'Precision Over Speed',
    sub: 'Every frame. Every function.',
    description: 'We move deliberately. Whether rendering a VFX sequence or deploying infrastructure, quality is non-negotiable — every frame, every function.',
    tag: 'VFX / IMS',
  },
  {
    index: '03',
    title: 'Context-Aware',
    sub: 'Built for real environments.',
    description: 'We build for real environments — not ideal ones. Our solutions are grounded in the infrastructure, constraints, and ambitions of the markets we serve.',
    tag: 'Systems',
  },
  {
    index: '04',
    title: 'Craft at Every Layer',
    sub: 'Schema to final composite.',
    description: 'From database schema to final composite — we treat every layer of the stack as a creative and technical decision worth getting right.',
    tag: 'Production',
  },
];

export default function About() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <>
      <AboutHero />

      <AboutIdentity />

      {/* What We Do — matched directly to Home ServicesSection */}
      <ServicesSection />

      {/* The Team — people behind the disciplines */}
      <AboutTeam />

      {/* How We Build — matched to Home Process (Grey Editorial) */}
      <section className="relative overflow-x-clip bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, ease: EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20"
          >
            <div className="lg:col-span-7">
              <SectionEyebrow label="How We Build" textClass="text-brand-blue" />
              <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.06] text-bg-dark">
                The principles behind
                <br />
                <span className="text-brand-blue">every decision.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right">
              <p className="text-bg-dark/75 text-sm sm:text-base leading-[1.8] max-w-md lg:ml-auto">
                A working methodology — refined across software systems, immersive media, and production pipelines.
              </p>
            </div>
          </motion.div>

          <div ref={timelineRef} className="relative max-w-5xl mx-auto">
            <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-bg-dark/15">
              <motion.div
                style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
                className="w-full h-full bg-brand-orange"
              />
            </div>

            <div className="space-y-10 lg:space-y-14">
              {values.map((v, idx) => {
                const isLeft = idx % 2 === 0;
                const isEvenStep = idx % 2 === 1;

                return (
                  <div
                    key={v.index}
                    className={`relative flex items-center ${
                      isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="w-full lg:w-[45%]"
                    >
                      <div
                        className={`bg-text-light text-bg-dark border border-bg-dark/15 border-t-2 ${
                          isEvenStep ? 'border-t-brand-blue' : 'border-t-brand-orange'
                        } p-7 sm:p-9`}
                      >
                        <div className="flex items-baseline justify-between gap-4 mb-4">
                          <span className="font-fraunces text-3xl sm:text-4xl font-bold text-brand-orange leading-none">
                            {v.index}
                          </span>
                          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-blue">
                            {v.tag}
                          </span>
                        </div>
                        <h3 className="font-fraunces text-xl sm:text-2xl font-bold mb-1">
                          {v.title}
                        </h3>
                        <p className="text-brand-blue text-xs font-medium tracking-wide mb-3">
                          {v.sub}
                        </p>
                        <p className="text-bg-dark/75 text-sm leading-[1.85]">
                          {v.description}
                        </p>
                      </div>
                    </motion.div>

                    <div className="hidden lg:flex w-[10%] items-center justify-center relative z-10 shrink-0">
                      <span
                        className={`w-3 h-3 ring-4 ring-brand-grey ${
                          isEvenStep ? 'bg-brand-blue' : 'bg-brand-orange'
                        }`}
                      />
                    </div>

                    <div className="hidden lg:block w-[45%]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-text-light/15">
        <WhyUs />
      </div>
    </>
  );
}
