import { Calendar } from 'lucide-react';
import { internships } from '@/data/content';
import { FadeIn, SectionHeading } from '@/components/motion';

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading label="Experience" title="Internship timeline" className="mb-14" />

        <div className="relative">
          <div aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-stroke" />

          <ol className="space-y-12">
            {internships.map((job, i) => (
              <li key={job.company} className="relative pl-10">
                <span
                  aria-hidden
                  className={`absolute left-0 top-2 h-4 w-4 rounded-full border-2 ${
                    i === 0
                      ? 'border-cyanx bg-ink shadow-cyan-glow'
                      : 'border-stroke bg-ink-soft'
                  }`}
                />
                <FadeIn delay={i * 100}>
                  <article className="card card-hover p-7">
                    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                      <h3 className="text-xl font-semibold text-txt-primary">
                        {job.role}
                        <span className="text-txt-secondary/60"> · </span>
                        <span className="text-cyanx">{job.company}</span>
                      </h3>
                      {job.duration && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                          <Calendar className="h-3.5 w-3.5" />
                          {job.duration}
                        </span>
                      )}
                    </div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-txt-secondary/70">
                      {job.domain}
                    </p>
                    <p className="max-w-3xl leading-[1.8]">{job.description}</p>
                  </article>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
