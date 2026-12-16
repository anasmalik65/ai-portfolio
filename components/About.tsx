import { about } from "@/lib/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container-shell">
        <Reveal>
          <p className="section-label mb-4">About</p>
        </Reveal>

        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.05}>
            <p className="text-balance font-display text-2xl font-medium leading-snug text-ink sm:text-3xl md:text-4xl">
              {about.paragraph}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="glass-card p-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
                Focus areas
              </p>
              <ul className="flex flex-wrap gap-2">
                {about.interests.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-ink-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
