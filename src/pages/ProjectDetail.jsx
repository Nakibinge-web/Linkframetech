import React from 'react';
import { Link, useParams } from 'react-router-dom';
import SectionEyebrow from '../components/common/SectionEyebrow';
import ProjectDetailHero from '../components/sections/ProjectDetailHero';
import ProjectDetailDossier from '../components/sections/ProjectDetailDossier';
import ProjectDetailSolution from '../components/sections/ProjectDetailSolution';
import ProjectDetailStack from '../components/sections/ProjectDetailStack';
import { projects } from '../data/projectsData';

export default function ProjectDetail() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <section className="min-h-[75vh] bg-bg-dark text-text-light flex items-center justify-center px-4 pt-32 pb-20">
        <div className="text-center max-w-md">
          <SectionEyebrow
            label="Not Found"
            className="mb-4 justify-center"
          />
          <h1 className="font-fraunces text-4xl font-bold mb-4">
            Case study not found.
          </h1>
          <p className="text-text-muted text-base mb-8">
            The project you requested could not be found. Browse all Linkframe case studies below.
          </p>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-3 bg-brand-orange text-bg-dark px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-text-light"
          >
            <span>← Back to Portfolio</span>
          </Link>
        </div>
      </section>
    );
  }

  const prevProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <ProjectDetailHero project={project} />

      <ProjectDetailDossier project={project} />

      <ProjectDetailSolution project={project} />

      <ProjectDetailStack project={project} />

      {/* 5. Case Study Pagination Strip */}
      <section className="bg-brand-grey text-bg-dark border-t border-bg-dark/15 py-12">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-8 sm:gap-6">
          <Link
            to={`/portfolio/${prevProject.slug}`}
            className="group flex flex-col gap-1"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-bg-dark/60">
              ← Previous Case Study
            </span>
            <span className="font-fraunces text-xl font-bold group-hover:text-brand-blue transition-colors">
              {prevProject.title}
            </span>
          </Link>

          <Link
            to={`/portfolio/${nextProject.slug}`}
            className="group flex flex-col sm:items-end gap-1"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-orange">
              Next Case Study →
            </span>
            <span className="font-fraunces text-xl font-bold group-hover:text-brand-blue transition-colors">
              {nextProject.title}
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
