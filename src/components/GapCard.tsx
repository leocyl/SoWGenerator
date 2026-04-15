"use client";

import { useState } from "react";
import type { IdentifiedGap, Platform } from "@/lib/types";

const PLATFORM_LABELS: Record<Platform, string> = {
  twitter: "X",
  threads: "Threads",
  lihkg: "LiHKG",
};

const PLATFORM_COLORS: Record<Platform, string> = {
  twitter: "#1d9bf0",
  threads: "#ffffff",
  lihkg: "#f5c518",
};

const CATEGORY_COLORS: Record<string, string> = {
  productivity: "#3b82f6",
  social: "#8b5cf6",
  health: "#10b981",
  finance: "#f59e0b",
  entertainment: "#ec4899",
  education: "#6366f1",
  lifestyle: "#14b8a6",
  utility: "#64748b",
};

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 rounded-full bg-[var(--color-bg)] overflow-hidden">
        <div
          className="h-full rounded-full score-bar transition-all duration-500"
          style={{ width: `${score * 10}%` }}
        />
      </div>
      <span className="text-sm font-bold tabular-nums" style={{
        color: score >= 7 ? '#10b981' : score >= 4 ? '#f59e0b' : '#ef4444'
      }}>
        {score}/10
      </span>
    </div>
  );
}

export default function GapCard({
  gap,
  index,
}: {
  gap: IdentifiedGap;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const categoryColor = CATEGORY_COLORS[gap.category] ?? "#64748b";

  return (
    <div
      className="animate-fade-in-up bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-5 hover:border-[var(--color-accent)]/30 transition-all"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="px-2 py-0.5 rounded text-xs font-medium"
              style={{
                backgroundColor: `${categoryColor}20`,
                color: categoryColor,
              }}
            >
              {gap.category}
            </span>
            {gap.platforms.map((p) => (
              <span
                key={p}
                className="px-2 py-0.5 rounded text-xs font-medium"
                style={{
                  backgroundColor: `${PLATFORM_COLORS[p]}15`,
                  color: PLATFORM_COLORS[p],
                  border: `1px solid ${PLATFORM_COLORS[p]}30`,
                }}
              >
                {PLATFORM_LABELS[p]}
              </span>
            ))}
          </div>
          <h3 className="text-lg font-semibold">{gap.title}</h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-[var(--color-text-muted)] mb-3 leading-relaxed">
        {gap.description}
      </p>

      {/* Score */}
      <div className="mb-4">
        <div className="text-xs text-[var(--color-text-muted)] mb-1">
          Opportunity Score
        </div>
        <ScoreBar score={gap.opportunityScore} />
      </div>

      {/* Pain Point */}
      <div className="bg-[var(--color-bg)] rounded-lg p-3 mb-3 border-l-2 border-[var(--color-warning)]">
        <div className="text-xs font-medium text-[var(--color-warning)] mb-1">
          Pain Point
        </div>
        <p className="text-sm text-[var(--color-text)]">{gap.painPoint}</p>
      </div>

      {/* Suggested App */}
      <div className="bg-[var(--color-bg)] rounded-lg p-3 mb-3 border-l-2 border-[var(--color-success)]">
        <div className="text-xs font-medium text-[var(--color-success)] mb-1">
          App Concept
        </div>
        <p className="text-sm text-[var(--color-text)]">{gap.suggestedApp}</p>
      </div>

      {/* Expandable Details */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-xs text-[var(--color-accent)] hover:underline mb-2"
      >
        {expanded ? "Show less" : "Show details"}
      </button>

      {expanded && (
        <div className="space-y-3 mt-2">
          <div className="bg-[var(--color-bg)] rounded-lg p-3">
            <div className="text-xs font-medium text-[var(--color-text-muted)] mb-1">
              Existing Solutions & Why They Fall Short
            </div>
            <p className="text-sm text-[var(--color-text)]">
              {gap.existingSolutions}
            </p>
          </div>
          <div className="bg-[var(--color-bg)] rounded-lg p-3">
            <div className="text-xs font-medium text-[var(--color-text-muted)] mb-1">
              Why This Gap Exists
            </div>
            <p className="text-sm text-[var(--color-text)]">
              {gap.whyGapExists}
            </p>
          </div>

          {/* Source Posts */}
          {gap.sourcePosts.length > 0 && (
            <div>
              <div className="text-xs font-medium text-[var(--color-text-muted)] mb-2">
                Source Posts
              </div>
              <div className="space-y-2">
                {gap.sourcePosts.map((post) => (
                  <a
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-[var(--color-bg)] rounded-lg p-3 hover:bg-[var(--color-surface-hover)] transition-colors"
                  >
                    <p className="text-sm text-[var(--color-text)] line-clamp-2">
                      {post.content}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-[var(--color-text-muted)]">
                      <span>@{post.author}</span>
                      <span>{post.likes} likes</span>
                      <span>{post.replies} replies</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
