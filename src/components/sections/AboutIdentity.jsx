import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const PART_1 = "We don't just ";
const PART_2 = 'write code.';
const PART_3 = 'We architect scale.';
const TOTAL_CHARS = PART_1.length + PART_2.length + PART_3.length;

export default function AboutIdentity() {
  const headlineRef = useRef(null);
  const inView = useInView(headlineRef, { once: false, amount: 0.25 });
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!inView) return;

    let delay = isDeleting ? 26 : 55;
    if (!isDeleting && charCount === TOTAL_CHARS) {
      delay = 2400;
    } else if (isDeleting && charCount === 0) {
      delay = 450;
    } else if (!isDeleting && charCount === PART_1.length + PART_2.length) {
      delay = 240;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charCount >= TOTAL_CHARS) {
          setIsDeleting(true);
        } else {
          setCharCount((c) => c + 1);
        }
      } else {
        if (charCount <= 0) {
          setIsDeleting(false);
        } else {
          setCharCount((c) => c - 1);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, inView]);

  const part1 = PART_1.slice(0, Math.min(charCount, PART_1.length));
  const part2 =
    charCount > PART_1.length
      ? PART_2.slice(0, Math.min(charCount - PART_1.length, PART_2.length))
      : '';
  const showBreak = charCount > PART_1.length + PART_2.length;
  const part3 = showBreak
    ? PART_3.slice(0, charCount - PART_1.length - PART_2.length)
    : '';

  return (
    <section className="relative bg-brand-blue text-text-light py-16 sm:py-24 lg:py-36 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left 5 Cols: Bold Editorial Manifesto */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, ease: EASE }}
            className="lg:col-span-5"
          >
            <SectionEyebrow
              label="Our Identity"
              textClass="text-brand-grey"
              className="mb-6"
            />
            <h2
              ref={headlineRef}
              className="relative font-fraunces font-bold text-4xl sm:text-5xl xl:text-[4.25rem] leading-[1.02] tracking-tight mb-7"
            >
              <span className="invisible select-none block" aria-hidden="true">
                We don&apos;t just{' '}
                <span>write code.</span>
                <br />
                We architect scale.
              </span>
              <span className="absolute inset-0 block">
                {part1}
                {part2 && <span className="text-brand-orange">{part2}</span>}
                {showBreak && <br />}
                {part3}
                <span className="inline-block w-[3px] h-[0.8em] bg-brand-orange align-baseline ml-1 animate-pulse" />
              </span>
            </h2>
            <p className="text-brand-grey text-base sm:text-lg leading-[1.85] max-w-md mb-10">
              One team. Three disciplines. Built for organizations ready to grow.
            </p>
            <div className="pt-6 border-t border-text-light/20">
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-grey/85">
                Based in Africa — building beyond it.
              </span>
            </div>
          </motion.div>

          {/* Right 7 Cols: Large Architectural Mission & Vision Slabs */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {/* Mission Slab */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
              className="bg-brand-grey text-bg-dark p-7 sm:p-10 lg:p-12 min-h-[260px] sm:min-h-[340px] lg:min-h-[430px] border-t-4 border-t-brand-orange flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-blue">
                    01 · Mission
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-bg-dark/50">
                    Purpose
                  </span>
                </div>
                <h3 className="font-fraunces text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.1] mb-4 sm:mb-5">
                  What we&apos;re here to do
                </h3>
              </div>
              <p className="text-bg-dark/80 text-sm sm:text-base lg:text-lg leading-[1.8]">
                Deliver integrated digital solutions that help organizations operate smarter, look better, and grow faster.
              </p>
            </motion.div>

            {/* Vision Slab */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="bg-bg-dark text-text-light p-7 sm:p-10 lg:p-12 min-h-[260px] sm:min-h-[340px] lg:min-h-[430px] border-t-4 border-t-brand-orange flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-orange">
                    02 · Vision
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-text-muted/60">
                    Horizon
                  </span>
                </div>
                <h3 className="font-fraunces text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.1] mb-4 sm:mb-5">
                  Where we&apos;re headed
                </h3>
              </div>
              <p className="text-text-muted text-sm sm:text-base lg:text-lg leading-[1.8]">
                To be the most trusted technology partner for growing organizations across Africa and beyond.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
