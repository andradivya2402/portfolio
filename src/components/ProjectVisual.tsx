import type { Project } from '@/data/content';

/** Minimal line-art visuals used as project thumbnails on dark cards. */
export function ProjectVisual({ project }: { project: Project }) {
  const inner = (() => {
    switch (project.visual) {
      case 'shield':
        return (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.1" className="h-14 w-14 stroke-txt-secondary">
            <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" strokeLinejoin="round" className="stroke-cyanx" />
            <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" className="stroke-cyanx" />
          </svg>
        );
      case 'network':
        return (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.1" className="h-14 w-14 stroke-txt-secondary">
            <circle cx="12" cy="5" r="2" className="stroke-cyanx" />
            <circle cx="5" cy="18" r="2" />
            <circle cx="19" cy="18" r="2" />
            <circle cx="12" cy="13" r="2" className="stroke-cyanx" />
            <path d="M12 7v4M10.2 14.5L6.5 16.8M13.8 14.5l3.7 2.3" strokeLinecap="round" />
          </svg>
        );
      case 'chart':
        return (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.1" className="h-14 w-14 stroke-txt-secondary">
            <path d="M4 20h16M7 16v-5m5 5V7m5 9v-8" strokeLinecap="round" />
            <path d="M4 8l5-3 4 2 6-4" strokeLinecap="round" strokeLinejoin="round" className="stroke-cyanx" />
          </svg>
        );
      case 'bus':
        return (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.1" className="h-14 w-14 stroke-txt-secondary">
            <rect x="4" y="4" width="16" height="12" rx="2" className="stroke-cyanx" />
            <path d="M4 10h16M8 20l-1 2m9-2l1 2M8 16v2m8-2v2" strokeLinecap="round" />
          </svg>
        );
      case 'card':
        return (
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.1" className="h-14 w-14 stroke-txt-secondary">
            <rect x="3" y="5" width="18" height="14" rx="2" className="stroke-cyanx" />
            <path d="M3 10h18M7 15h4" strokeLinecap="round" />
          </svg>
        );
    }
  })();

  return (
    <div
      role="img"
      aria-label={`${project.name} visual`}
      className="relative flex h-40 items-center justify-center overflow-hidden bg-ink-soft"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(#303C49 1px, transparent 1px), linear-gradient(90deg, #303C49 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative transition-transform duration-500 group-hover:scale-110">
        {inner}
      </div>
      <span
        aria-hidden
        className="absolute bottom-2 right-4 font-mono text-6xl font-bold text-txt-primary/5"
      >
        {project.name.charAt(0)}
      </span>
    </div>
  );
}
