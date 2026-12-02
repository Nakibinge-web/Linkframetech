import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE } from '../common/SectionEyebrow';
import TechLogo from '../common/TechLogo';

export default function ProjectDetailHero({ project }) {
  return (
    <section className="relative min-h-[68vh] sm:min-h-[76vh] flex items-end overflow-hidden bg-bg-dark text-text-light mb-0">
      {/* Partially visible showcase backdrop with directional dark fade */}
      <div className="absolute inset-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 to-bg-dark/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/65" />
      </div>

      <div className="max-w-[90rem] mx-auto relative z-10 px-5 sm:px-8 lg:px-14 pt-32 sm:pt-36 pb-14 lg:pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-text-muted hover:text-brand-orange transition-colors mb-7 sm:mb-8"
          >
            <span>←</span>
            <span>Back to Portfolio</span>
          </Link>

          <SectionEyebrow
            label={`${project.num} · ${project.badge}`}
            className="mb-5"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
            <div className="lg:col-span-7">
              <h1 className="font-fraunces text-4xl sm:text-5xl lg:text-[4.5rem] font-bold leading-[1.02] tracking-tight">
                {project.title}
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-text-light/85 text-sm sm:text-base lg:text-lg leading-[1.8] border-l-2 border-brand-orange pl-5">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 pt-7 border-t border-text-light/15 text-xs">
            <div>
              <span className="text-text-muted uppercase tracking-[0.18em] block mb-1">
                Client
              </span>
              <span className="text-text-light font-semibold">
                {project.client}
              </span>
            </div>
            <div>
              <span className="text-text-muted uppercase tracking-[0.18em] block mb-1">
                Year Built
              </span>
              <span className="text-text-light font-semibold">
                {project.year}
              </span>
            </div>
            <div>
              <span className="text-text-muted uppercase tracking-[0.18em] block mb-1">
                Status
              </span>
              <span className="text-brand-orange font-semibold">
                {project.status}
              </span>
            </div>
            <div>
              <span className="text-text-muted uppercase tracking-[0.18em] block mb-1.5">
                Core Stack
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 text-text-light font-semibold"
                  >
                    <TechLogo name={tag} size="w-4 h-4" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
