"use client";

export default function ScanningAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Radar animation */}
      <div className="relative w-32 h-32 mb-6">
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[var(--color-accent)]/20 animate-pulse-ring" />
        {/* Middle ring */}
        <div className="absolute inset-4 rounded-full border border-[var(--color-accent)]/30 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
        {/* Inner ring */}
        <div className="absolute inset-8 rounded-full border border-[var(--color-accent)]/40 animate-pulse-ring" style={{ animationDelay: "1s" }} />
        {/* Sweep line */}
        <div className="absolute inset-0 animate-radar" style={{ transformOrigin: "center center" }}>
          <div
            className="w-1/2 h-0.5 absolute top-1/2 left-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: "linear-gradient(90deg, var(--color-accent), transparent)",
            }}
          />
        </div>
        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]" />
        </div>
      </div>

      <p className="text-[var(--color-text-muted)] text-sm animate-pulse">
        Scanning social media for unmet needs...
      </p>
      <p className="text-[var(--color-text-muted)]/60 text-xs mt-1">
        Fetching posts and analyzing with AI
      </p>
    </div>
  );
}
