import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from './Logo';
import { exploreLinks as explore, serviceLinks as services, socials } from '../../data/siteData';
import { EASE, VIEWPORT } from './SectionEyebrow';

const FOOTER_BG =
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1800&q=80';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-bg-dark text-text-light mt-0 mb-0">
      {/* Full-bleed atmospheric background photo with flat dark scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img src={FOOTER_BG} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-bg-dark/85" />
      </div>

      <div className="max-w-[90rem] mx-auto relative z-10 px-5 sm:px-8 lg:px-14 pt-16 lg:pt-20 pb-10">
        {/* Upper Tier: Brand + Explore + Services + 2x2 Follow Us */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14"
        >
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 mb-4 group">
              <Logo className="w-10 h-10 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-fraunces font-bold text-text-light text-2xl tracking-tight">
                Linkframe<span className="text-brand-orange">.</span>
              </span>
            </Link>
            <p className="text-brand-orange text-[11px] font-semibold tracking-[0.22em] uppercase mb-2">
              Software · IMS · VFX &amp; Media
            </p>
            <p className="font-fraunces italic text-text-light/85 text-base leading-relaxed max-w-xs mb-6">
              Integrating systems, software, and visual creativity.
            </p>
            <div className="w-24 h-px bg-text-light/20" />
          </div>

          {/* Balanced Explore Column */}
          <div className="lg:col-span-3">
            <h4 className="text-brand-orange text-[11px] font-semibold tracking-[0.22em] uppercase mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {explore.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="group inline-flex items-center gap-2 text-sm text-text-light/80 hover:text-brand-orange transition-colors duration-150"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-brand-orange transition-all duration-200 overflow-hidden" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Balanced Services Column */}
          <div className="lg:col-span-3">
            <h4 className="text-brand-orange text-[11px] font-semibold tracking-[0.22em] uppercase mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map(({ label, path }) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="group inline-flex items-center gap-2 text-sm text-text-light/80 hover:text-brand-orange transition-colors duration-150"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-brand-orange transition-all duration-200 overflow-hidden" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 2x2 Follow Us Grid */}
          <div className="lg:col-span-2">
            <h4 className="text-brand-orange text-[11px] font-semibold tracking-[0.22em] uppercase mb-5">
              Follow Us
            </h4>
            <div className="grid grid-cols-2 gap-2.5 w-fit">
              {socials.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-11 h-11 border border-text-light/25 text-text-light/85 flex items-center justify-center hover:border-brand-orange hover:bg-brand-orange hover:text-text-light transition-colors duration-150"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Animated Horizontal Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="h-px w-full bg-text-light/15 origin-left mb-12"
        />

        {/* Lower Tier: Full-Width Balanced Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-12 pb-14"
        >
          <div>
            <p className="text-brand-orange text-[11px] font-semibold tracking-[0.2em] uppercase mb-2.5">
              Location
            </p>
            <p className="text-sm text-text-light/85 leading-relaxed">
              Based in Africa — building beyond it.
            </p>
          </div>

          <div>
            <p className="text-brand-orange text-[11px] font-semibold tracking-[0.2em] uppercase mb-2.5">
              Availability
            </p>
            <p className="text-sm text-text-light/85 leading-relaxed">
              Accepting new projects · Response within 24h
            </p>
          </div>

          <div>
            <p className="text-brand-orange text-[11px] font-semibold tracking-[0.2em] uppercase mb-2.5">
              Contact
            </p>
            <a
              href="mailto:linkframe.tech@outlook.com"
              className="block text-sm text-text-light/85 hover:text-brand-orange transition-colors mb-1"
            >
              linkframe.tech@outlook.com
            </a>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-text-muted hover:text-brand-orange transition-colors"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </motion.div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 border-t border-text-light/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {year} Linkframe Technologies. All rights reserved.</p>
          <p>Built with precision &amp; purpose.</p>
        </div>
      </div>
    </footer>
  );
}
