import { Award, FlaskConical, Trophy } from "lucide-react";
import { achievements } from "@/lib/data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

const icons = { trophy: Trophy, award: Award, flask: FlaskConical } as const;

export default function Achievements() {
  return (
    <section id="recognition" className="relative py-28 md:py-36">
      <div className="container-shell">
        <Reveal>
          <p className="section-label mb-4">Recognition</p>
          <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Milestones along the way
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon as keyof typeof icons];
            return (
              <Reveal key={a.title} delay={i * 0.08}>
                <SpotlightCard className="h-full p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-violet-glow">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-violet-glow/90">
                    {a.meta}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {a.description}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
