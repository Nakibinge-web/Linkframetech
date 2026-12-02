import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionEyebrow, { EASE, VIEWPORT } from '../common/SectionEyebrow';

const teamMembers = [
  {
    num: '01',
    badge: 'SOFTWARE ENGINEERING',
    name: 'Alex Okonkwo',
    role: 'Lead Software Engineer',
    bio: 'Full-stack engineer architecting scalable web platforms and internal software for growing enterprises.',
    highlights: [
      'React, Node.js & Full-Stack Architecture',
      'Laravel APIs & Backend Integrations',
      'PostgreSQL & Cloud Infrastructure',
    ],
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&h=1100&fit=crop&crop=faces&q=80',
  },
  {
    num: '02',
    badge: 'IMS SOLUTIONS',
    name: 'Chisom Eze',
    role: 'IMS Architect',
    bio: 'Database specialist designing information management systems that unify records and cut manual overhead.',
    highlights: [
      'MySQL & Enterprise Data Modeling',
      'School, Inventory & Operations Systems',
      'Automated Workflows & Data Migration',
    ],
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&h=1100&fit=crop&crop=faces&q=80',
  },
  {
    num: '03',
    badge: 'VFX & MEDIA',
    name: 'Tunde Adeyemi',
    role: 'VFX Lead',
    bio: 'Motion designer and visual artist directing brand films, compositing pipelines, and campaign visuals.',
    highlights: [
      'After Effects & Motion Graphics',
      'Brand Films & Launch Campaigns',
      'Color Grading & Post-Production',
    ],
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&h=1100&fit=crop&crop=faces&q=80',
  },
  {
    num: '04',
    badge: 'FRONTEND SYSTEMS',
    name: 'Ngozi Obi',
    role: 'Frontend Developer',
    bio: 'UI-focused developer bridging thoughtful design systems with fast, accessible production interfaces.',
    highlights: [
      'React & TypeScript Web Interfaces',
      'Tailwind CSS Design Systems',
      'Figma to Production Engineering',
    ],
    image:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=900&h=1100&fit=crop&crop=faces&q=80',
  },
];

export default function AboutTeam() {
  return (
    <section className="relative bg-brand-blue text-text-light py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <div>
            <SectionEyebrow
              label="The Team"
              textClass="text-brand-grey"
              className="mb-4"
            />
            <h2 className="font-fraunces text-3xl sm:text-5xl font-bold leading-[1.05] tracking-tight text-text-light">
              The people{' '}
              <span className="text-brand-orange">behind the work.</span>
            </h2>
          </div>

          <div className="flex flex-col lg:items-end gap-5">
            <p className="text-brand-grey text-sm sm:text-base leading-[1.8] max-w-sm lg:text-right">
              A cross-discipline crew of engineers, architects, and visual artists — each a specialist, all aligned.
            </p>
            <Link
              to="/team"
              className="group inline-flex items-center gap-3 bg-brand-orange text-bg-dark px-7 py-3.5 text-sm font-semibold transition-colors duration-200 hover:bg-text-light"
            >
              <span>Meet the Full Team</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </motion.div>

        {/* 2x2 Reference Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamMembers.map((member, idx) => (
            <motion.article
              key={member.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: EASE }}
              className="bg-text-light text-bg-dark border border-bg-dark/15 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative overflow-hidden bg-bg-dark aspect-[4/5] sm:aspect-[4/3]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-text-light bg-bg-dark/90">
                    {member.badge}
                  </span>
                  <span className="absolute top-4 right-4 px-2.5 py-1 text-[11px] font-semibold bg-text-light text-bg-dark tabular-nums">
                    {member.num}
                  </span>
                </div>

                <div className="p-6 sm:p-9">
                  <h3 className="font-fraunces text-2xl font-bold uppercase tracking-tight text-bg-dark mb-1">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-blue mb-4">
                    {member.role}
                  </p>
                  <p className="text-bg-dark/75 text-sm leading-[1.8] mb-6">
                    {member.bio}
                  </p>

                  <ul className="space-y-2.5">
                    {member.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-xs sm:text-sm text-bg-dark/85"
                      >
                        <span className="w-1.5 h-1.5 bg-brand-orange mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
