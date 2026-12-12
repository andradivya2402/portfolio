import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/content';

const ease = [0.22, 1, 0.36, 1] as const;

function CodeGeometry() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease }}
      className="relative mx-auto aspect-square w-full max-w-[26rem]"
      aria-hidden
    >
      {/* Dashed orbit ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-dashed border-stroke"
      />
      {/* Inner filled circle */}
      <div className="absolute inset-10 rounded-full border border-stroke bg-ink-soft" />

      {/* Central code card */}
      <div className="absolute left-1/2 top-1/2 w-56 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-stroke bg-ink-card p-4 shadow-card">
        <div className="mb-3 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-stroke" />
          <span className="h-2 w-2 rounded-full bg-stroke" />
          <span className="h-2 w-2 rounded-full bg-cyanx/70" />
        </div>
        <pre className="font-mono text-[10px] leading-relaxed">
          <code>
            <span className="text-blux">const</span> <span className="text-txt-primary">dev</span>{' '}
            <span className="text-txt-secondary">=</span> <span className="text-blux">{'{'}</span>
            {'\n  '}
            <span className="text-cyanx">name</span>
            <span className="text-txt-secondary">:</span>{' '}
            <span className="text-txt-primary">'Divya Andra'</span>
            <span className="text-txt-secondary">,</span>
            {'\n  '}
            <span className="text-cyanx">stack</span>
            <span className="text-txt-secondary">:</span>{' '}
            <span className="text-txt-primary">'full-stack + AI'</span>
            <span className="text-txt-secondary">,</span>
            {'\n  '}
            <span className="text-cyanx">focus</span>
            <span className="text-txt-secondary">:</span>{' '}
            <span className="text-txt-primary">'real problems'</span>
            <span className="text-txt-secondary">,</span>
            {'\n'}
            <span className="text-blux">{'}'}</span>
            <span className="text-txt-secondary">;</span>
          </code>
        </pre>
      </div>

      {/* Floating satellite chips */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[6%] top-[16%] rounded-lg border border-stroke bg-ink-card px-3 py-2 font-mono text-[11px] text-cyanx shadow-card"
      >
        Java
      </motion.div>
      <motion.div
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute right-[4%] top-[30%] rounded-lg border border-stroke bg-ink-card px-3 py-2 font-mono text-[11px] text-txt-primary shadow-card"
      >
        Python
      </motion.div>
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-[18%] left-[10%] rounded-lg border border-stroke bg-ink-card px-3 py-2 font-mono text-[11px] text-txt-primary shadow-card"
      >
        React
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-[26%] right-[8%] rounded-lg border border-cyanx/40 bg-ink-card px-3 py-2 font-mono text-[11px] text-cyanx shadow-cyan-glow"
      >
        AI / ML
      </motion.div>

      {/* Accent corners */}
      <span className="absolute left-0 top-8 h-5 w-5 border-l-2 border-t-2 border-cyanx/50" />
      <span className="absolute bottom-8 right-0 h-5 w-5 border-b-2 border-r-2 border-cyanx/50" />
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Subtle animated background details */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(#303C49 1px, transparent 1px), linear-gradient(90deg, #303C49 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 75% 60% at 50% 30%, black 30%, transparent 75%)',
          }}
        />
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-cyanx/[0.06] blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blux/[0.05] blur-[130px]" />
      </div>

      <div className="container-site relative grid min-h-[calc(100vh-2rem)] items-center gap-14 pb-20 pt-36 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pt-28">
        {/* LEFT */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="section-label mb-5"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="text-5xl font-bold leading-[1.02] tracking-tight text-txt-primary sm:text-6xl lg:text-7xl"
          >
            DIVYA
            <br />
            ANDRA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="mt-5 text-lg font-medium text-cyanx sm:text-xl"
          >
            Software Developer <span className="text-txt-secondary">&amp;</span> Full Stack
            Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
            className="mt-5 max-w-xl leading-[1.8]"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease }}
            className="mt-3 max-w-xl text-sm leading-[1.8] text-txt-secondary/80"
          >
            {profile.heroInterests}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="btn-primary">
              Explore Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={profile.resumeUrl} className="btn-outline">
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <span aria-hidden className="hidden h-6 w-px bg-stroke sm:block" />
            <div className="flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-stroke p-2.5 text-txt-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-cyanx hover:text-cyanx"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-stroke p-2.5 text-txt-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-cyanx hover:text-cyanx"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:block">
          <CodeGeometry />
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-txt-secondary/60 transition-colors hover:text-cyanx md:block"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="block"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
