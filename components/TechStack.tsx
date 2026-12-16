import { techStack } from "@/lib/data";
import Reveal from "./Reveal";

const categories = ["ML/AI", "Language", "Backend", "Frontend", "Data", "Infra"];

export default function TechStack() {
  return (
    <section id="stack" className="relative py-28 md:py-36">
      <div className="container-shell">
        <Reveal>
          <p className="section-label mb-4">Stack</p>
          <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            The tools I reach for
          </h2>
        </Reveal>

        <div className="mt-14 space-y-10">
          {categories.map((category, i) => {
            const items = techStack.filter((t) => t.category === category);
            if (items.length === 0) return null;
            return (
              <Reveal key={category} delay={i * 0.05}>
                <div className="grid gap-4 border-t border-border pt-6 md:grid-cols-[160px_1fr]">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {items.map((item) => (
                      <span
                        key={item.name}
                        className="group relative rounded-lg border border-border bg-elevated/50 px-3.5 py-2 font-mono text-sm text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-glow/60 hover:shadow-glow"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
