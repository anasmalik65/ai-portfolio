import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="section-label mb-4">404</p>
      <h1 className="font-display text-4xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 max-w-sm text-ink-muted">
        That route doesn&apos;t exist. Head back to the portfolio.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-signal-gradient px-6 py-3 font-mono text-sm font-medium text-void"
      >
        Back home
      </Link>
    </main>
  );
}
