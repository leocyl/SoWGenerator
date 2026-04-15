"use client";

import { useState, useCallback } from "react";
import type { Platform, IdentifiedGap } from "@/lib/types";
import Header from "@/components/Header";
import ScanControls from "@/components/ScanControls";
import GapCard from "@/components/GapCard";
import ScanningAnimation from "@/components/ScanningAnimation";

type SortOption = "score" | "category";

export default function Home() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([
    "lihkg",
  ]);
  const [topic, setTopic] = useState("");
  const [mode, setMode] = useState<"hot" | "recent">("hot");
  const [isScanning, setIsScanning] = useState(false);
  const [gaps, setGaps] = useState<IdentifiedGap[]>([]);
  const [postsScanned, setPostsScanned] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [hasScanned, setHasScanned] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("score");

  const togglePlatform = useCallback((platform: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  }, []);

  const handleScan = useCallback(async () => {
    setIsScanning(true);
    setError(null);
    setGaps([]);

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platforms: selectedPlatforms,
          topic: topic.trim() || undefined,
          mode,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Scan failed");
      }

      const data = await res.json();
      setGaps(data.gaps);
      setPostsScanned(data.postsScanned);
      setHasScanned(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsScanning(false);
    }
  }, [selectedPlatforms, topic, mode]);

  const sortedGaps = [...gaps].sort((a, b) => {
    if (sortBy === "score") return b.opportunityScore - a.opportunityScore;
    return a.category.localeCompare(b.category);
  });

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Scan Controls */}
        <ScanControls
          selectedPlatforms={selectedPlatforms}
          onTogglePlatform={togglePlatform}
          topic={topic}
          onTopicChange={setTopic}
          mode={mode}
          onModeChange={setMode}
          onScan={handleScan}
          isScanning={isScanning}
        />

        {/* Scanning State */}
        {isScanning && <ScanningAnimation />}

        {/* Error */}
        {error && (
          <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Results */}
        {!isScanning && hasScanned && (
          <div className="mt-8">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">
                  {gaps.length > 0
                    ? `${gaps.length} Gap${gaps.length > 1 ? "s" : ""} Found`
                    : "No Gaps Found"}
                </h2>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Scanned {postsScanned} posts across{" "}
                  {selectedPlatforms.length} platform
                  {selectedPlatforms.length > 1 ? "s" : ""}
                </p>
              </div>

              {gaps.length > 1 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[var(--color-text-muted)]">
                    Sort:
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-3 py-1.5 text-sm text-[var(--color-text)] focus:outline-none focus:border-[var(--color-accent)]"
                  >
                    <option value="score">Opportunity Score</option>
                    <option value="category">Category</option>
                  </select>
                </div>
              )}
            </div>

            {/* Gap Cards */}
            {gaps.length > 0 ? (
              <div className="grid gap-4">
                {sortedGaps.map((gap, i) => (
                  <GapCard key={gap.id} gap={gap} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-[var(--color-text-muted)]">
                <p className="text-lg mb-2">No gaps detected in this scan</p>
                <p className="text-sm">
                  Try scanning different platforms, using a different topic, or
                  switching between hot/recent posts.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {!isScanning && !hasScanned && (
          <div className="text-center py-16">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-[var(--color-accent)]/20" />
              <div className="absolute inset-3 rounded-full border border-[var(--color-accent)]/30" />
              <div className="absolute inset-6 rounded-full border border-[var(--color-accent)]/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]/60" />
              </div>
            </div>
            <h2 className="text-xl font-semibold mb-2 text-[var(--color-text)]">
              Ready to Scan
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] max-w-md mx-auto">
              Select platforms and click &quot;Scan for Gaps&quot; to discover
              unmet needs and app opportunities from social media conversations.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] mt-auto">
        <div className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-[var(--color-text-muted)]">
          GapRadar scans public social media posts and uses AI to identify
          potential app opportunities.
        </div>
      </footer>
    </div>
  );
}
