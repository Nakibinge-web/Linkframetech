import React from 'react';
import { Link } from 'react-router-dom';
import SequentialTypewriter from '../common/TypewriterText';

const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1800&q=80';

export default function Hero() {
  const finalContent = (
    <div className="text-center px-1">
      <h2 className="font-fraunces text-[clamp(2.1rem,6.2vw,5.5rem)] font-bold text-text-light mb-4 leading-[0.95] break-words">
        Linkframe <span className="text-brand-orange">Technologies</span>
      </h2>
      <p className="text-[clamp(0.95rem,2.2vw,1.65rem)] text-text-muted font-light leading-relaxed max-w-2xl mx-auto">
        Integrating Systems, Software and Visual Creativity
      </p>
    </div>
  );

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-bg-dark mb-0">
      {/* Background image with flat dark scrim */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG_IMAGE}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-bg-dark/75" />
      </div>

      {/* Content */}
      <div className="max-w-[90rem] mx-auto relative z-10 flex flex-col flex-1 px-5 sm:px-8 lg:px-14 pt-28 sm:pt-32 pb-12 sm:pb-16 w-full">
        <div className="flex-1 flex flex-col justify-center border-y border-text-light/15 py-10 sm:py-12 my-4">
          <div className="hero-title font-fraunces font-bold text-text-light leading-[0.95] tracking-tight min-h-[210px] sm:min-h-[260px] flex items-center justify-center text-center">
            <SequentialTypewriter
              words={['Engineering.', 'Systems.', 'Visuals.']}
              finalContent={finalContent}
              className="w-full"
              speed={100}
              pauseBetweenWords={1200}
              pauseBeforeClear={800}
              pauseBeforeRestart={3000}
              loop={true}
            />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-text-muted text-xs tracking-[0.2em] uppercase text-center sm:text-left leading-relaxed">
            Software Engineering &nbsp;/&nbsp; IMS Solutions &nbsp;/&nbsp; VFX &amp; Media
          </p>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-3 border border-brand-orange text-text-light px-7 py-3 text-sm font-medium transition-colors duration-200 hover:bg-brand-orange whitespace-nowrap"
          >
            <span>View Our Work</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
