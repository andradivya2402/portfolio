import { Brain, Code2, Database, LayoutTemplate, Server, Wrench } from 'lucide-react';
import { skillCategories } from '@/data/content';
import { FadeIn, SectionHeading } from '@/components/motion';

const iconMap = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  brain: Brain,
  wrench: Wrench,
} as const;

export function Skills() {
  return (
    <section id="skills" className="bg-ink-soft py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading label="Skills" title="Technologies I work with" className="mb-14" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon];
            return (
              <FadeIn key={category.name} delay={(i % 3) * 90}>
                <div className="card card-hover group h-full p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-txt-primary">
                      {category.name}
                    </h3>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyanx/10 text-cyanx transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2" aria-label={`${category.name} skills`}>
                    {category.skills.map((skill) => (
                      <li key={skill} className="chip">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
