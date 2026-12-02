import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EASE, VIEWPORT } from '../common/SectionEyebrow';

export default function ProjectDetailDossier({ project }) {
  const roles = project.userRoles || [];
  const workflowPhoto = project.gallery?.[1] || project.image;
  const hostingPhoto = project.gallery?.[0] || project.image;

  const deploymentSpecs = [
    {
      label: 'Hosting Environment',
      where: project.status,
      detail: project.deployment.environment,
    },
    {
      label: 'Live Footprint',
      where: project.location,
      detail: project.deployment.where,
    },
    {
      label: 'Network & Devices',
      where: 'Access Model',
      detail: project.deployment.access,
    },
    {
      label: 'Client & Delivery',
      where: `${project.year} · ${project.duration}`,
      detail: `Engineered and maintained for ${project.client}.`,
    },
  ];

  return (
    <section className="relative bg-text-light text-bg-dark py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14 divide-y divide-bg-dark/15 border-y border-bg-dark/15">
        {/* ROW 01 · WHO USES IT & DAILY WORKFLOWS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE }}
          className="py-12 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-3">
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-fraunces text-2xl font-bold text-brand-orange">
                01
              </span>
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-bg-dark/50">
                Daily Use
              </span>
            </div>
            <h2 className="font-fraunces text-2xl sm:text-3xl font-bold mb-5 leading-snug">
              Who Uses It &amp; Workflows
            </h2>
            <p className="text-bg-dark/75 text-sm sm:text-base leading-[1.85] mb-8">
              {project.use}
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-brand-blue text-text-light px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 hover:bg-brand-orange"
            >
              <span>Discuss a Similar System</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-bg-dark/15 lg:pl-12 lg:pr-4">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-bg-dark/45 block mb-8">
              Active User Groups &amp; Where They Operate
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
              {roles.map((r) => (
                <div key={r.num} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2.5 shrink-0" />
                  <div>
                    <div className="text-base font-semibold text-bg-dark mb-1.5 leading-snug">
                      {r.role}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-blue leading-relaxed mb-3.5">
                      {r.where}
                    </div>
                    <p className="text-sm text-bg-dark/80 leading-[1.85]">
                      {r.how}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="aspect-[4/3] overflow-hidden bg-bg-dark">
              <img
                src={workflowPhoto}
                alt={`${project.title} operational workflows`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* ROW 02 · HOSTING, RUNTIME & WHERE IT RUNS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE }}
          className="py-12 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-3">
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-fraunces text-2xl font-bold text-brand-orange">
                02
              </span>
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-bg-dark/50">
                Hosting &amp; Reach
              </span>
            </div>
            <h2 className="font-fraunces text-2xl sm:text-3xl font-bold mb-5 leading-snug">
              Where It Runs &amp; Infrastructure
            </h2>
            <p className="text-bg-dark/75 text-sm sm:text-base leading-[1.85]">
              Engineered for {project.client} in {project.location} over a {project.duration} build cycle.
            </p>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-bg-dark/15 lg:pl-12 lg:pr-4">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-bg-dark/45 block mb-8">
              Environment, Access &amp; Timeline
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
              {deploymentSpecs.map((spec) => (
                <div key={spec.label} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2.5 shrink-0" />
                  <div>
                    <div className="text-base font-semibold text-bg-dark mb-1.5 leading-snug">
                      {spec.label}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-blue leading-relaxed mb-3.5">
                      {spec.where}
                    </div>
                    <p className="text-sm text-bg-dark/80 leading-[1.85]">
                      {spec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="aspect-[4/3] overflow-hidden bg-bg-dark">
              <img
                src={hostingPhoto}
                alt={`${project.title} deployment`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
