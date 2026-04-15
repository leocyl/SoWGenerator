"use client";

export default function Header() {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-3">
        {/* Logo */}
        <div className="relative w-10 h-10 flex-shrink-0">
          <div className="absolute inset-0 rounded-full border-2 border-[var(--color-accent)] opacity-30" />
          <div className="absolute inset-1 rounded-full border border-[var(--color-accent)] opacity-60" />
          <div className="absolute inset-2 rounded-full bg-[var(--color-accent)] opacity-20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
          </div>
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-[var(--color-accent)]">Gap</span>Radar
          </h1>
          <p className="text-xs text-[var(--color-text-muted)]">
            Scan social media for unmet app opportunities
          </p>
        </div>
      </div>
    </header>
  );
}
