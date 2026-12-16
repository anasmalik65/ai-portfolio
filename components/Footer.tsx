import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-shell flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <nav aria-label="Footer" className="flex items-center gap-6 font-mono text-xs text-ink-muted">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
            LinkedIn
          </a>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
            Back to top <ArrowUp size={13} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
