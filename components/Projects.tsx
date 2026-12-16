"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import {
  profile,
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/lib/data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

type Filter = "All" | ProjectCategory;

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onMouseDown={(e) => e.stopPropagation()}
        className="glass max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-elevated/95 p-7 shadow-card md:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            {project.badge && (
              <span className="mb-3 inline-block rounded-full border border-violet-glow/40 px-2.5 py-1 font-mono text-[11px] text-violet-glow">
                {project.badge}
              </span>
            )}
            <h3
              id="project-title"
              className="font-display text-3xl font-semibold text-ink"
            >
              {project.name}
            </h3>
            <p className="mt-1.5 font-mono text-sm text-violet-glow/90">
              {project.tagline}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-ink-muted transition-colors hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-6 leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
          What it covers
        </p>
        <ul className="space-y-2.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-ink">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-gradient"
              />
              {h}
            </li>
          ))}
        </ul>

        <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.15em] text-ink-faint">
          Built with
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={project.repo ?? profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-signal-gradient px-5 py-2.5 font-mono text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            <Github size={16} />
            {project.repo ? "View source" : "See GitHub profile"}
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 font-mono text-sm text-ink transition-colors hover:border-violet-glow hover:text-violet-glow"
            >
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  const openProject = (p: Project) => {
    trigger.current = document.activeElement as HTMLElement;
    setSelected(p);
  };
  const closeProject = useCallback(() => {
    setSelected(null);
    trigger.current?.focus();
  }, []);

  const filters: Filter[] = ["All", ...projectCategories];

  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="container-shell">
        <Reveal>
          <p className="section-label mb-4">Selected work</p>
          <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Things I&apos;ve built
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Filter projects"
            className="mt-10 flex flex-wrap gap-2"
          >
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  filter === f
                    ? "border-violet-glow bg-violet/15 text-ink"
                    : "border-border text-ink-muted hover:border-border-strong hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={p.featured && filter === "All" ? "lg:col-span-2" : ""}
              >
                <SpotlightCard className="h-full">
                  <button
                    type="button"
                    onClick={() => openProject(p)}
                    aria-haspopup="dialog"
                    className="group flex h-full w-full flex-col justify-between p-7 text-left md:p-8"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        {p.badge ? (
                          <span className="rounded-full border border-violet-glow/40 px-2.5 py-1 font-mono text-[11px] text-violet-glow">
                            {p.badge}
                          </span>
                        ) : (
                          <span className="font-mono text-[11px] text-ink-faint">
                            {p.categories[0]}
                          </span>
                        )}
                        <ArrowUpRight
                          size={18}
                          className="text-ink-muted opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-glow group-hover:opacity-100"
                        />
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                        {p.name}
                      </h3>
                      <p className="mt-1.5 font-mono text-sm text-violet-glow/90">
                        {p.tagline}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                        {p.description}
                      </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {p.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeProject} />}
      </AnimatePresence>
    </section>
  );
}
