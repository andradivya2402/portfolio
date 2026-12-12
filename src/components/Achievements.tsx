import { Award, GraduationCap, Hammer } from 'lucide-react';
import { FadeIn, SectionHeading } from '@/components/motion';

const achievements = [
  {
    icon: GraduationCap,
    title: 'Academic Performance',
    detail: 'CGPA 8.9 in B.Tech Electronics and Communication Engineering, graduating 2027.',
  },
  {
    icon: Hammer,
    title: 'Technical Buildathon',
    detail: 'Built ReviveOS, an AI-powered revenue recovery platform, as part of a buildathon.',
  },
  {
    icon: Award,
    title: 'NCC',
    detail: 'Participation in the National Cadet Corps during my studies.',
  },
];

export function Achievements() {
  return (
    <section className="bg-ink-soft py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading label="Achievements" title="Highlights" className="mb-12" />

        <div className="grid gap-5 sm:grid-cols-3">
          {achievements.map((a, i) => (
            <FadeIn key={a.title} delay={i * 90}>
              <div className="card card-hover flex h-full gap-4 p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyanx/10 text-cyanx">
                  <a.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="mb-1 font-semibold text-txt-primary">{a.title}</h3>
                  <p className="text-sm leading-relaxed">{a.detail}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
