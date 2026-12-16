import { techStack } from "@/lib/data";

export default function Marquee() {
  const row = [...techStack, ...techStack];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden py-6"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={`${t.name}-${i}`}
            className="whitespace-nowrap font-mono text-sm uppercase tracking-[0.15em] text-ink-faint"
          >
            {t.name}
          </span>
        ))}
      </div>
    </div>
  );
}
