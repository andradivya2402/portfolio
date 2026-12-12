import { Award, ExternalLink, ArrowUpRight } from 'lucide-react';
import { certifications, codingProfiles } from '@/data/content';
import { FadeIn, SectionHeading } from '@/components/motion';

export function CertificationsAndProfiles() {
  return (
    <section id="certifications" className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading label="Credentials" title="Certifications & Coding Profiles" className="mb-14" />

        {/* Certifications */}
        <FadeIn>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h3 className="mb-4 flex items-center gap-2.5 text-sm font-semibold uppercase tracking-wider text-txt-primary">
                <Award className="h-4 w-4 text-cyanx" />
                Certifications
              </h3>
              <ul className="space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.name} className="card card-hover p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyanx">
                      {cert.organization}
                    </p>
                    <h4 className="mt-2 font-semibold leading-snug text-txt-primary">
                      {cert.name}
                    </h4>
                    {cert.date && <p className="mt-1 text-sm">{cert.date}</p>}
                    {cert.certificateUrl ? (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyanx transition-colors hover:text-cyanx-dim"
                      >
                        View Certificate
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <p className="mt-4 text-sm leading-relaxed">
                        Completed coursework covering object-oriented programming, data structures
                        and problem solving in Java.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Coding profiles */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-txt-primary">
                Coding Profiles
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {codingProfiles.map((p) => (
                  <a
                    key={p.platform}
                    href={p.url ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.platform} profile`}
                    className="card card-hover group flex h-full flex-col p-6"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-stroke bg-ink-soft font-mono text-base font-bold text-cyanx">
                        {p.platform.charAt(0)}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyanx" />
                    </div>
                    <h4 className="font-semibold text-txt-primary">{p.platform}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed">{p.description}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
