"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { certProviders, projects, techStack } from "@/lib/data";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    const start = performance.now();
    const duration = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return <span ref={ref}>{n}</span>;
}

const stats = [
  { value: projects.length, label: "Projects built" },
  { value: techStack.length, label: "Tools & technologies" },
  { value: certProviders.length, label: "Certification providers" },
  { value: 1, label: "Hackathon selection" },
];

export default function Stats() {
  return (
    <section aria-label="At a glance" className="border-y border-border bg-surface/60">
      <dl className="container-shell grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse text-center md:text-left">
            <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink-muted">
              {s.label}
            </dt>
            <dd className="font-display text-4xl font-semibold text-ink md:text-5xl">
              <Counter to={s.value} />
              <span className="gradient-text">+</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
