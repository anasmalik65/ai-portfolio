import { education, experience } from "@/lib/data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="container-shell grid gap-16 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Reveal>
            <p className="section-label mb-4">Experience</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Where I&apos;ve been building
            </h2>
          </Reveal>

          <ol className="relative mt-12 space-y-8 border-l border-border pl-8">
            {experience.map((item, i) => (
              <li key={item.role} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-signal-gradient shadow-glow"
                />
                <Reveal delay={i * 0.08}>
                  <SpotlightCard className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-ink-faint">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-violet-glow/90">
                      {item.context}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <Reveal>
            <p className="section-label mb-4">Education</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Foundations
            </h2>
          </Reveal>
          <div className="mt-12 space-y-6">
            {education.map((item) => (
              <Reveal key={item.degree} delay={0.1}>
                <SpotlightCard className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.degree}
                    </h3>
                    <span className="font-mono text-xs text-ink-faint">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-sm text-violet-glow/90">
                    {item.field}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {item.institution}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
