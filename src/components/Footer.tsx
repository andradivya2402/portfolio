import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '@/data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stroke bg-ink-soft py-14">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-stroke bg-ink-card font-mono text-sm font-bold text-cyanx">
                {profile.initials}
              </span>
              <div>
                <p className="text-sm font-semibold text-txt-primary">{profile.name}</p>
                <p className="text-xs">{profile.title}</p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed">{profile.tagline}</p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-txt-primary">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm transition-colors hover:text-cyanx">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-txt-primary">
              Connect
            </p>
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-stroke bg-ink-card p-2.5 transition-all hover:-translate-y-0.5 hover:border-cyanx hover:text-cyanx"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-stroke bg-ink-card p-2.5 transition-all hover:-translate-y-0.5 hover:border-cyanx hover:text-cyanx"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="rounded-lg border border-stroke bg-ink-card p-2.5 transition-all hover:-translate-y-0.5 hover:border-cyanx hover:text-cyanx"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 divider pt-6 sm:flex-row">
          <p className="text-xs">
            © {year} {profile.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-ink-card px-4 py-2 text-xs font-medium transition-all hover:border-cyanx hover:text-cyanx"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
