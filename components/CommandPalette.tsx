"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Search } from "lucide-react";
import { navLinks, profile } from "@/lib/data";

type Item = { id: string; label: string; group: string; run: () => void };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => setOpen(false), []);

  const items: Item[] = useMemo(() => {
    const go = (hash: string) => () => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    };
    const ext = (url: string) => () => {
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return [
      ...navLinks.map((l) => ({
        id: `go-${l.href}`,
        label: `Go to ${l.label}`,
        group: "Navigate",
        run: go(l.href),
      })),
      { id: "gh", label: "Open GitHub", group: "Links", run: ext(profile.github) },
      { id: "li", label: "Open LinkedIn", group: "Links", run: ext(profile.linkedin) },
      {
        id: "resume",
        label: "Download resume",
        group: "Links",
        run: () => window.open(profile.resumeUrl, "_blank"),
      },
      {
        id: "mail",
        label: "Send an email",
        group: "Actions",
        run: () => {
          window.location.href = `mailto:${profile.email}`;
        },
      },
      {
        id: "copy",
        label: "Copy email address",
        group: "Actions",
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        },
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.label.toLowerCase().includes(q)) : items;
  }, [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[index];
      if (item) {
        item.run();
        if (item.id !== "copy") close();
      }
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              onMouseDown={(e) => e.stopPropagation()}
              onKeyDown={onKeyDown}
              className="glass w-full max-w-lg overflow-hidden rounded-2xl bg-elevated/90 shadow-card"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search size={16} className="text-ink-muted" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a section or run an action…"
                  aria-label="Search commands"
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
                />
                <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
                  Esc
                </kbd>
              </div>
              <ul role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <li className="px-3 py-6 text-center text-sm text-ink-muted">
                    No matches. Try &quot;GitHub&quot; or &quot;Work&quot;.
                  </li>
                )}
                {filtered.map((item, i) => (
                  <li key={item.id} role="presentation">
                    {(i === 0 || filtered[i - 1].group !== item.group) && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                        {item.group}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === index}
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => {
                        item.run();
                        if (item.id !== "copy") close();
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        i === index ? "bg-white/[0.06] text-ink" : "text-ink-muted"
                      }`}
                    >
                      <span>
                        {item.id === "copy" && copied ? "Copied to clipboard" : item.label}
                      </span>
                      {i === index && (
                        <CornerDownLeft size={13} className="text-ink-faint" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
