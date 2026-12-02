import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';
import TechLogo from '../common/TechLogo';
import { teamFilters, teamMembers } from '../../data/teamData';

function SkillBadgeRow({ skills, chipBg = 'bg-brand-grey' }) {
  return (
    <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 lg:gap-3 pt-6 sm:pt-7 border-t border-bg-dark/15">
      {skills.map((skill) => (
        <div
          key={skill}
          className={`flex flex-col items-center justify-center text-center px-1.5 py-2.5 sm:px-3 sm:py-3 gap-1.5 min-w-0 ${chipBg} border border-bg-dark/10 text-bg-dark`}
        >
          <TechLogo name={skill} size="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[10px] sm:text-[11px] font-semibold leading-[1.25] tracking-tight sm:tracking-normal break-words w-full">
            {skill}
          </span>
        </div>
      ))}
    </div>
  );
}

function FilterBar({ active, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {teamFilters.map((f) => {
        const isActive = active === f.value;
        return (
          <button
            key={f.value}
            type="button"
            onClick={() => onChange(f.value)}
            className={`relative px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer border ${
              isActive
                ? 'border-brand-orange text-bg-dark'
                : 'border-bg-dark/20 text-bg-dark/75 hover:border-brand-blue hover:text-brand-blue'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="teamFilterPill"
                transition={{ duration: 0.25, ease: EASE }}
                className="absolute inset-0 bg-brand-orange"
              />
            )}
            <span className="relative z-10">{f.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function TeamDirectory() {
  const [filter, setFilter] = useState('all');

  const visibleMembers =
    filter === 'all'
      ? teamMembers
      : teamMembers.filter((m) => m.category === filter);

  const leads = visibleMembers.filter((m) => m.level === 'lead');
  const specialists = visibleMembers.filter((m) => m.level === 'specialist');

  return (
    <section className="bg-brand-grey text-bg-dark py-16 sm:py-20 lg:py-28">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Section Header + Animated Discipline Filter */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-bg-dark/15 mb-16"
        >
          <div>
            <SectionEyebrow
              label="Leadership & Craft"
              textClass="text-brand-blue"
              className="mb-4"
            />
            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-bg-dark">
              Structured around{' '}
              <span className="text-brand-orange">accountability.</span>
            </h2>
          </div>

          <FilterBar active={filter} onChange={setFilter} />
        </motion.div>

        {/* Part 1: Discipline Leads — Asymmetric Feature Split (from 05) */}
        <AnimatePresence mode="popLayout">
          {leads.length > 0 && (
            <motion.div
              key={`leads-section-${filter}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-24"
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex items-center justify-between border-b border-bg-dark/15 pb-4 mb-10"
              >
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-blue">
                  01 · Discipline Leads
                </span>
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-bg-dark/50 tabular-nums">
                  0{leads.length} {leads.length === 1 ? 'Lead' : 'Leads'}
                </span>
              </motion.div>

              <div className="space-y-10">
                {leads.map((lead, idx) => (
                  <motion.article
                    key={lead.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="group bg-text-light border border-bg-dark/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
                  >
                    <div
                      className={`lg:col-span-5 bg-bg-dark aspect-[4/5] sm:aspect-square lg:aspect-auto lg:min-h-[420px] overflow-hidden ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <motion.img
                        src={lead.image}
                        alt={lead.name}
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="w-full h-full object-cover object-[50%_20%]"
                      />
                    </div>

                    <div className="lg:col-span-7 p-5 sm:p-10 lg:p-14 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-6">
                          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-orange">
                            {lead.disciplineLabel} · {lead.id}
                          </span>
                          <span className="font-fraunces text-2xl font-bold text-bg-dark/25 tabular-nums">
                            {lead.num}
                          </span>
                        </div>

                        <h3 className="font-fraunces text-3xl sm:text-4xl font-bold text-bg-dark leading-tight mb-2">
                          {lead.name}
                        </h3>
                        <p className="text-sm font-semibold tracking-[0.12em] uppercase text-brand-blue mb-7">
                          {lead.role}
                        </p>

                        <p className="text-base text-bg-dark/80 leading-[1.85] mb-5">
                          {lead.bio}
                        </p>
                        <p className="text-sm sm:text-base text-bg-dark/70 leading-[1.85] mb-9">
                          {lead.focus}
                        </p>
                      </div>

                      <SkillBadgeRow skills={lead.skills} chipBg="bg-brand-grey" />
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          )}

          {/* Part 2: Specialists — 3-Zone Editorial Roster Rows (from 01) */}
          {specialists.length > 0 && (
            <motion.div
              key={`spec-section-${filter}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mb-14"
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex items-center justify-between border-b border-bg-dark/20 pb-4"
              >
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-blue">
                  02 · Execution Specialists
                </span>
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-bg-dark/50 tabular-nums">
                  0{specialists.length}{' '}
                  {specialists.length === 1 ? 'Specialist' : 'Specialists'}
                </span>
              </motion.div>

              <div className="divide-y divide-bg-dark/15">
                {specialists.map((member, idx) => (
                  <motion.article
                    key={member.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="group py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
                  >
                    {/* Zone 1: Identity & Role */}
                    <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-bg-dark/15">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-brand-orange font-fraunces text-xl font-bold tabular-nums">
                          {member.num}
                        </span>
                        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-blue">
                          {member.disciplineLabel} · {member.id}
                        </span>
                      </div>
                      <h3 className="font-fraunces text-2xl sm:text-3xl font-bold text-bg-dark leading-tight mb-2">
                        {member.name}
                      </h3>
                      <p className="text-sm font-semibold text-bg-dark/80 mb-5">
                        {member.role}
                      </p>
                      <p className="text-sm sm:text-base text-bg-dark/75 leading-[1.85]">
                        {member.bio}
                      </p>
                    </div>

                    {/* Zone 2: Ownership & Capabilities */}
                    <div className="lg:col-span-5">
                      <span className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-bg-dark/55 mb-4">
                        Ownership &amp; Core Stack
                      </span>
                      <p className="text-sm sm:text-base text-bg-dark/85 leading-[1.85] mb-7">
                        {member.focus}
                      </p>
                      <ul className="space-y-3 mb-7">
                        {member.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm text-bg-dark/85 leading-[1.6]"
                          >
                            <span className="w-1.5 h-1.5 bg-brand-orange mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <SkillBadgeRow skills={member.skills} chipBg="bg-text-light" />
                    </div>

                    {/* Zone 3: Clean Portrait */}
                    <div className="lg:col-span-3">
                      <div className="relative aspect-[4/5] sm:aspect-square bg-bg-dark overflow-hidden border border-bg-dark/15">
                        <motion.img
                          src={member.image}
                          alt={member.name}
                          whileHover={{ scale: 1.03 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="w-full h-full object-cover object-[50%_20%]"
                        />
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-bg-dark/90 text-text-light text-[10px] font-semibold tracking-[0.18em] uppercase">
                          Specialist
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Collaboration Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE }}
          className="pt-10 border-t border-bg-dark/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-orange block mb-2">
              Collaborate With Us
            </span>
            <p className="text-sm sm:text-base text-bg-dark/80 leading-[1.7]">
              Every system is scoped directly with the engineers and designers building it.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-brand-orange text-bg-dark px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 hover:bg-brand-blue hover:text-text-light shrink-0 self-start sm:self-auto"
          >
            <span>Start a Conversation</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
