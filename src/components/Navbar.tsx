import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Download, Github, Linkedin, Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/data/content';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-cyanx"
      style={{ scaleX }}
    />
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', ...navLinks.map((l) => l.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => s !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-4 z-50 transition-all duration-300 ${
        scrolled ? 'px-4' : 'px-4 sm:px-6'
      }`}
    >
      <motion.nav
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Main navigation"
        className={`mx-auto flex h-14 max-w-4xl items-center justify-between rounded-xl border px-4 transition-colors duration-300 sm:px-5 ${
          scrolled
            ? 'border-stroke bg-ink-soft/95 shadow-card backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-stroke bg-ink-card font-mono text-sm font-bold text-cyanx transition-colors duration-300 group-hover:border-cyanx">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-wide text-txt-primary sm:block">
            {profile.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative rounded-md px-3 py-1.5 text-[13px] transition-colors ${
                  active === link.href
                    ? 'text-cyanx'
                    : 'text-txt-secondary hover:text-txt-primary'
                }`}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-md border border-cyanx/30 bg-cyanx/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden rounded-md p-2 text-txt-secondary transition-colors hover:text-cyanx sm:block"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hidden rounded-md p-2 text-txt-secondary transition-colors hover:text-cyanx sm:block"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a href={profile.resumeUrl} className="btn-primary ml-1 hidden !px-4 !py-2 text-xs sm:inline-flex">
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-txt-primary transition-colors hover:bg-ink-card lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      <div
        className={`fixed inset-0 top-[4.5rem] z-40 bg-ink/98 transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  active === link.href
                    ? 'bg-cyanx/10 text-cyanx'
                    : 'text-txt-secondary hover:bg-ink-card hover:text-txt-primary'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 pt-4">
          <a href={profile.resumeUrl} className="btn-primary w-full" onClick={() => setOpen(false)}>
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
