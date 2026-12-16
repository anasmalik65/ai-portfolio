"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Download, Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

type Status = "idle" | "sending" | "sent" | "error";

const links = [
  { label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, icon: Github },
  { label: "LinkedIn", value: profile.linkedin.replace("https://www.", ""), href: profile.linkedin, icon: Linkedin },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "", company: "" });
      } else if (res.status === 501) {
        setStatus("idle");
        mailtoFallback();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("idle");
      mailtoFallback();
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-elevated/60 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-violet-glow";
  const labelClass =
    "mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-ink-muted";

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="container-shell">
        <Reveal>
          <p className="section-label mb-4">Contact</p>
          <h2 className="max-w-xl text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Let&apos;s build something intelligent together.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal delay={0.05} className="space-y-4">
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-violet-glow">
                  <Mail size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-semibold text-ink">Email</p>
                  <p className="truncate font-mono text-xs text-ink-muted">{profile.email}</p>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink-muted transition-colors hover:border-violet-glow hover:text-violet-glow"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>
            </SpotlightCard>

            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="block">
                <SpotlightCard className="p-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-violet-glow">
                      <l.icon size={18} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-ink">{l.label}</p>
                      <p className="font-mono text-xs text-ink-muted">{l.value}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </a>
            ))}

            <a href={profile.resumeUrl} download className="block">
              <SpotlightCard className="p-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-cyan">
                    <Download size={18} />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-ink">Resume</p>
                    <p className="font-mono text-xs text-ink-muted">Download PDF</p>
                  </div>
                </div>
              </SpotlightCard>
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={handleSubmit} className="glass-card space-y-4 p-7" noValidate={false}>
              {/* honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" tabIndex={-1} autoComplete="off" value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
              <div>
                <label htmlFor="name" className={labelClass}>Name</label>
                <input id="name" required maxLength={100} value={form.name} autoComplete="name"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input id="email" type="email" required maxLength={200} value={form.email} autoComplete="email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass} placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea id="message" required rows={4} maxLength={4000} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none`} placeholder="What are you building?" />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-signal-gradient px-6 py-3 font-mono text-sm font-medium text-void transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send message"}
                <Send size={15} />
              </button>
              <p role="status" aria-live="polite" className="min-h-5 text-center font-mono text-xs">
                {status === "sent" && <span className="text-cyan">Message sent. Thank you!</span>}
                {status === "error" && (
                  <span className="text-red-400">Something went wrong. Please email me directly.</span>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
