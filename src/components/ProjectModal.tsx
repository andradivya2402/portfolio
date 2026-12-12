import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { Project } from '@/data/content';
import { ProjectVisual } from '@/components/ProjectVisual';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} details`}
      onClick={onClose}
    >
      <div
        className="card max-h-[85vh] w-full max-w-2xl overflow-y-auto p-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stroke bg-ink-card/95 px-7 py-5 backdrop-blur-md">
          <div>
            <h3 className="text-xl font-bold text-txt-primary">{project.name}</h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyanx">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg p-2 text-txt-secondary transition-colors hover:bg-ink-soft hover:text-txt-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-7">
          <div className="overflow-hidden rounded-lg border border-stroke">
            <ProjectVisual project={project} />
          </div>

          <p className="mb-8 mt-7 leading-[1.8]">{project.description}</p>

          <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-txt-secondary">
            Key Features
          </h4>
          <ul className="mb-8 space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyanx" />
                {f}
              </li>
            ))}
          </ul>

          <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-txt-secondary">
            Technologies
          </h4>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>

          {(project.githubUrl || project.demoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3 divider pt-6">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !py-2.5"
                >
                  View GitHub
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2.5"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
