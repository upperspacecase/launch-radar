"use client";

import { useState, useEffect } from "react";
import { Search, ExternalLink, Star, Users, Clock, Shield } from "lucide-react";
import { loadState } from "@/lib/store";
import { Community, CommunityPlatform } from "@/lib/types";
import { cn } from "@/lib/utils";

const PLATFORM_LABELS: Record<CommunityPlatform, string> = {
  reddit: "Reddit",
  hackernews: "Hacker News",
  producthunt: "Product Hunt",
  indiehackers: "Indie Hackers",
  devto: "Dev.to",
  forum: "Forum",
  directory: "Directory",
  discord: "Discord",
};

const PLATFORM_COLORS: Record<CommunityPlatform, string> = {
  reddit: "text-orange-400",
  hackernews: "text-amber-400",
  producthunt: "text-red-400",
  indiehackers: "text-blue-400",
  devto: "text-green-400",
  forum: "text-purple-400",
  directory: "text-cyan-400",
  discord: "text-indigo-400",
};

export default function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [filter, setFilter] = useState<CommunityPlatform | "all">("all");
  const [selected, setSelected] = useState<Community | null>(null);
  const [hasProduct, setHasProduct] = useState(false);

  useEffect(() => {
    const state = loadState();
    if (state.communities.length > 0) {
      setCommunities(state.communities);
      setHasProduct(true);
    }
  }, []);

  const filtered =
    filter === "all"
      ? communities
      : communities.filter((c) => c.platform === filter);

  const platforms = Array.from(new Set(communities.map((c) => c.platform)));

  if (!hasProduct) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-2">
          <Search className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">Community Finder</h1>
        </div>
        <p className="text-secondary text-sm mb-8">
          Complete your product profile first to discover matched communities.
        </p>
        <a
          href="/app"
          className="inline-flex items-center gap-2 bg-cta hover:bg-cta-hover text-white font-semibold px-6 py-3 transition-colors duration-200 cursor-pointer"
        >
          Set Up Product Profile
        </a>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <Search className="w-5 h-5 text-cta" />
        <h1 className="text-2xl font-bold tracking-tight">Community Finder</h1>
      </div>
      <p className="text-secondary text-sm mb-6">
        {communities.length} communities matched to your product, ranked by
        relevance.
      </p>

      {/* Platform filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 cursor-pointer",
            filter === "all"
              ? "border-cta text-cta bg-cta/10"
              : "border-border text-muted hover:text-secondary hover:border-border-light"
          )}
        >
          All ({communities.length})
        </button>
        {platforms.map((p) => (
          <button
            key={p}
            onClick={() => setFilter(p)}
            className={cn(
              "px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 cursor-pointer",
              filter === p
                ? "border-cta text-cta bg-cta/10"
                : "border-border text-muted hover:text-secondary hover:border-border-light"
            )}
          >
            {PLATFORM_LABELS[p]} (
            {communities.filter((c) => c.platform === p).length})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Community list */}
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((community) => (
            <button
              key={community.id}
              onClick={() => setSelected(community)}
              className={cn(
                "w-full text-left border p-4 transition-all duration-200 cursor-pointer",
                selected?.id === community.id
                  ? "border-cta bg-cta/5"
                  : "border-border hover:border-border-light bg-surface"
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={cn(
                        "text-xs font-mono uppercase tracking-wider",
                        PLATFORM_COLORS[community.platform]
                      )}
                    >
                      {PLATFORM_LABELS[community.platform]}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground truncate">
                    {community.name}
                  </h3>
                  <p className="text-xs text-secondary mt-1 line-clamp-2">
                    {community.description}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-cta" />
                    <span className="text-sm font-bold text-cta">
                      {community.relevanceScore}
                    </span>
                  </div>
                  <span className="text-xs text-muted">
                    {community.subscribers}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-1">
          {selected ? (
            <div className="border border-border bg-surface p-6 sticky top-32">
              <div
                className={cn(
                  "text-xs font-mono uppercase tracking-wider mb-2",
                  PLATFORM_COLORS[selected.platform]
                )}
              >
                {PLATFORM_LABELS[selected.platform]}
              </div>
              <h2 className="text-xl font-bold mb-1">{selected.name}</h2>
              <p className="text-sm text-secondary mb-6">
                {selected.description}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-mono text-muted uppercase tracking-wider">
                      Size
                    </div>
                    <div className="text-sm">{selected.subscribers}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-mono text-muted uppercase tracking-wider">
                      Relevance Score
                    </div>
                    <div className="text-sm">{selected.relevanceScore}/100</div>
                    <div className="w-full h-1.5 bg-border mt-1">
                      <div
                        className="h-full bg-cta transition-all duration-300"
                        style={{ width: `${selected.relevanceScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-mono text-muted uppercase tracking-wider">
                      Best Time to Post
                    </div>
                    <div className="text-sm">{selected.bestTimeToPost}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Shield className="w-4 h-4 text-muted mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-mono text-muted uppercase tracking-wider">
                      Community Rules
                    </div>
                    <ul className="text-sm space-y-1 mt-1">
                      {selected.rules.map((rule, i) => (
                        <li key={i} className="text-secondary">
                          - {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <div className="text-xs font-mono text-muted uppercase tracking-wider mb-1">
                    Best Post Type
                  </div>
                  <div className="text-sm text-cta">{selected.bestPostType}</div>
                </div>

                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full border border-border hover:border-cta text-sm py-2.5 transition-colors duration-200 cursor-pointer mt-4"
                >
                  Visit Community
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ) : (
            <div className="border border-border bg-surface p-6 text-center">
              <p className="text-sm text-muted">
                Select a community to see details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
