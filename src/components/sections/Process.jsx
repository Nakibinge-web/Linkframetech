import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const steps = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'We learn your goals, constraints, and context before writing a single line of code. No assumptions — just deep listening.',
  },
  {
    step: '02',
    title: 'Design & Plan',
    description:
      'Architecture, wireframes, and a clear roadmap — agreed before we build. You see the full picture before a single component is written.',
  },
  {
    step: '03',
    title: 'Build & Iterate',
    description:
      'Agile delivery with regular check-ins so you always know where things stand. Feedback loops are built into every sprint.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description:
      'We deploy, monitor, and stay available long after go-live. Your success is the metric we track — not just delivery.',
  },
];

export default function Process() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <section className="relative overflow-x-clip bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28 border-t border-bg-dark/15">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20"
        >
          <div className="lg:col-span-7">
            <SectionEyebrow label="How We Work" textClass="text-brand-blue" />
            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.06] text-bg-dark">
              A process built
              <br />
              <span className="text-brand-blue">for clarity.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-bg-dark/75 text-sm sm:text-base leading-[1.8] max-w-md lg:ml-auto">
              Four intentional phases — from first conversation to long-term support. Every step is transparent, every decision is yours.
            </p>
          </div>
        </motion.div>

        {/* Centered Alternating Timeline */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-bg-dark/15">
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-brand-orange"
            />
          </div>

          <div className="space-y-10 lg:space-y-14">
            {steps.map((s, idx) => {
              const isLeft = idx % 2 === 0;
              const isEvenStep = idx % 2 === 1;

              return (
                <div
                  key={s.step}
                  className={`relative flex items-center ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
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
                          {s.step}
                        </span>
                        <span
                          className={`w-6 h-0.5 ${
                            isEvenStep ? 'bg-brand-blue' : 'bg-brand-orange'
                          }`}
                        />
                      </div>
                      <h3 className="font-fraunces text-xl sm:text-2xl font-bold mb-2.5">
                        {s.title}
                      </h3>
                      <p className="text-bg-dark/75 text-sm leading-[1.85]">
                        {s.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Center Marker */}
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
  );
}
