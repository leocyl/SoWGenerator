"use client";

import type { Platform } from "@/lib/types";

const PLATFORMS: { id: Platform; label: string; color: string }[] = [
  { id: "twitter", label: "X / Twitter", color: "#1d9bf0" },
  { id: "threads", label: "Threads", color: "#ffffff" },
  { id: "lihkg", label: "LiHKG", color: "#f5c518" },
];

interface ScanControlsProps {
  selectedPlatforms: Platform[];
  onTogglePlatform: (platform: Platform) => void;
  topic: string;
  onTopicChange: (topic: string) => void;
  mode: "hot" | "recent";
  onModeChange: (mode: "hot" | "recent") => void;
  onScan: () => void;
  isScanning: boolean;
}

export default function ScanControls({
  selectedPlatforms,
  onTogglePlatform,
  topic,
  onTopicChange,
  mode,
  onModeChange,
  onScan,
  isScanning,
}: ScanControlsProps) {
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
      {/* Platform Selection */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">
          Platforms
        </label>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((platform) => {
            const isSelected = selectedPlatforms.includes(platform.id);
            return (
              <button
                key={platform.id}
                onClick={() => onTogglePlatform(platform.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isSelected
                    ? "border-2 text-white"
                    : "border-2 border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-gray-500"
                }`}
                style={
                  isSelected
                    ? {
                        borderColor: platform.color,
                        backgroundColor: `${platform.color}20`,
                      }
                    : undefined
                }
              >
                {platform.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Input */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-[var(--color-text-muted)] mb-2">
          Topic (optional)
        </label>
        <input
          type="text"
          value={topic}
          onChange={(e) => onTopicChange(e.target.value)}
          placeholder="e.g. fitness, cooking, productivity, travel..."
          className="w-full px-4 py-2.5 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text)] placeholder-gray-600 focus:outline-none focus:border-[var(--color-accent)] transition-colors"
        />
      </div>

      {/* Mode Toggle + Scan Button */}
      <div className="flex items-center gap-4">
        <div className="flex rounded-lg border border-[var(--color-border)] overflow-hidden">
          <button
            onClick={() => onModeChange("hot")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              mode === "hot"
                ? "bg-[var(--color-accent)] text-white"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-hover)]"
            }`}
          >
            Hot Posts
          </button>
          <button
            onClick={() => onModeChange("recent")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              mode === "recent"
                ? "bg-[var(--color-accent)] text-white"
                : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-hover)]"
            }`}
          >
            Recent Posts
          </button>
        </div>

        <button
          onClick={onScan}
          disabled={isScanning || selectedPlatforms.length === 0}
          className="flex-1 sm:flex-none px-8 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-semibold text-sm hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {isScanning ? (
            <>
              <div className="relative w-5 h-5">
                <div className="absolute inset-0 rounded-full border-2 border-white/30" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-radar" />
              </div>
              Scanning...
            </>
          ) : (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Scan for Gaps
            </>
          )}
        </button>
      </div>
    </div>
  );
}
