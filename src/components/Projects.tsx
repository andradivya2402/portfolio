import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects, type Project } from '@/data/content';
import { ProjectVisual } from '@/components/ProjectVisual';
import { ProjectModal } from '@/components/ProjectModal';
import { FadeIn, SectionHeading } from '@/components/motion';

function ProjectCard({ project, onDetails }: { project: Project; onDetails: (p: Project) => void }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="card card-hover group flex h-full flex-col overflow-hidden"
    >
      <ProjectVisual project={project} />

      <div className="flex flex-1 flex-col p-7">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyanx">
          {project.subtitle}
        </p>
        <h3 className="mb-3 text-xl font-bold text-txt-primary">{project.name}</h3>
        <p className="mb-5 text-sm leading-[1.75]">{project.description}</p>

        <ul className="mb-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between divider pt-4">
          <span className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-cyanx"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-cyanx"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </span>
          <button
            type="button"
            onClick={() => onDetails(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyanx transition-colors hover:text-cyanx-dim"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="bg-ink-soft py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading label="Projects" title="Selected work" className="mb-14" />

        <div className="grid gap-6 md:grid-cols-2">
          {/* First three prominent: TrustVault, MeshWeaver, ReviveOS full-width */}
          <FadeIn>
            <ProjectCard project={projects[0]} onDetails={setSelected} />
          </FadeIn>
          <FadeIn delay={90}>
            <ProjectCard project={projects[1]} onDetails={setSelected} />
          </FadeIn>
          <FadeIn delay={60} className="md:col-span-2">
            <ProjectCard project={projects[2]} onDetails={setSelected} />
          </FadeIn>
          <FadeIn delay={100}>
            <ProjectCard project={projects[3]} onDetails={setSelected} />
          </FadeIn>
          <FadeIn delay={140}>
            <ProjectCard project={projects[4]} onDetails={setSelected} />
          </FadeIn>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
