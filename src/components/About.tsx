import { GraduationCap } from 'lucide-react';
import { education } from '@/data/content';
import { FadeIn, SectionHeading } from '@/components/motion';

const interests = [
  'Software Development',
  'Full Stack Development',
  'Artificial Intelligence',
  'Problem Solving',
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading label="About" title="A developer focused on practical outcomes" className="mb-14" />

        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <FadeIn>
              <p className="text-xl leading-[1.7] text-txt-primary sm:text-2xl">
                I&apos;m a final-year Electronics and Communication Engineering student who found
                my calling in software — building things that work, solve real problems and hold
                up under real-world use.
              </p>
              <p className="mt-6 leading-[1.85]">
                Through independent and academic projects, I&apos;ve carried ideas end to end: a
                secure document platform, a peer-to-peer task broker, machine learning prediction
                systems. I care about the problem behind the code as much as the code itself, and
                I&apos;m always pushing to learn new technologies and sharper ways of solving
                problems.
              </p>
            </FadeIn>

            <FadeIn delay={120}>
              <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-txt-secondary">
                Focus Areas
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {interests.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-stroke bg-ink-card px-4 py-2 text-sm font-medium text-txt-primary transition-colors duration-300 hover:border-cyanx/60 hover:text-cyanx"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* Compact education card */}
          <FadeIn delay={150}>
            <aside className="card sticky top-24 p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyanx/10 text-cyanx">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyanx">
                  Education
                </p>
              </div>
              <h3 className="text-lg font-semibold leading-snug text-txt-primary">
                {education.degree}
              </h3>
              <p className="mt-2 text-sm leading-relaxed">{education.institution}</p>
              <dl className="mt-7 grid grid-cols-2 gap-4 divider pt-6">
                <div>
                  <dt className="text-xs">Graduation</dt>
                  <dd className="mt-1 text-xl font-bold text-txt-primary">
                    {education.graduationYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs">CGPA</dt>
                  <dd className="mt-1 text-xl font-bold text-cyanx">{education.cgpa}</dd>
                </div>
              </dl>
            </aside>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
