"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Crosshair, ArrowRight, RotateCcw } from "lucide-react";
import { ProductProfile, ProductCategory } from "@/lib/types";
import { loadState, updateState, clearState } from "@/lib/store";
import { findCommunities } from "@/lib/communities";
import { generateTemplates } from "@/lib/templates";
import { generateCalendar } from "@/lib/calendar";

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "developer-tools", label: "Developer Tools" },
  { value: "saas", label: "SaaS" },
  { value: "mobile-app", label: "Mobile App" },
  { value: "ai-ml", label: "AI / ML" },
  { value: "productivity", label: "Productivity" },
  { value: "design", label: "Design" },
  { value: "marketing", label: "Marketing" },
  { value: "fintech", label: "Fintech" },
  { value: "health", label: "Health & Wellness" },
  { value: "education", label: "Education" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "gaming", label: "Gaming" },
  { value: "social", label: "Social" },
  { value: "other", label: "Other" },
];

export default function ProfilePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [category, setCategory] = useState<ProductCategory>("saas");
  const [hasExisting, setHasExisting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const state = loadState();
    if (state.product) {
      setName(state.product.name);
      setDescription(state.product.description);
      setTargetAudience(state.product.targetAudience);
      setCategory(state.product.category);
      setHasExisting(true);
    }
  }, []);

  function handleGenerate() {
    if (!name.trim() || !description.trim() || !targetAudience.trim()) return;

    setIsGenerating(true);

    const product: ProductProfile = {
      id: Math.random().toString(36).substring(2, 10),
      name: name.trim(),
      description: description.trim(),
      targetAudience: targetAudience.trim(),
      category,
      createdAt: new Date().toISOString(),
    };

    const communities = findCommunities(category, description);
    const templates = generateTemplates(product, communities);
    const calendar = generateCalendar(product, communities);
    const outreach = communities.map((c) => ({
      id: Math.random().toString(36).substring(2, 10),
      communityName: c.name,
      platform: c.platform,
      status: "planned" as const,
      postUrl: "",
      postedAt: "",
      responses: 0,
      signups: 0,
      notes: "",
    }));

    updateState({
      product,
      communities,
      templates,
      calendar,
      outreach,
      currentStep: 1,
    });

    setTimeout(() => {
      setIsGenerating(false);
      setHasExisting(true);
      router.push("/app/communities");
    }, 800);
  }

  function handleReset() {
    clearState();
    setName("");
    setDescription("");
    setTargetAudience("");
    setCategory("saas");
    setHasExisting(false);
  }

  const isValid = name.trim() && description.trim() && targetAudience.trim();

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-2">
        <Crosshair className="w-5 h-5 text-cta" />
        <h1 className="text-2xl font-bold tracking-tight">Product Profile</h1>
      </div>
      <p className="text-secondary text-sm mb-8">
        Describe your product to generate a tailored launch plan with matched
        communities, post templates, and a 30-day calendar.
      </p>

      {hasExisting && (
        <div className="border border-cta/30 bg-cta/5 p-4 mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Plan already generated</p>
            <p className="text-xs text-secondary mt-1">
              You can update your profile and regenerate, or continue with your
              existing plan.
            </p>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-xs text-muted hover:text-foreground border border-border px-3 py-2 transition-colors duration-200 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      )}

      <div className="space-y-6">
        {/* Product Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-mono uppercase tracking-widest text-secondary mb-2"
          >
            Product Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., LaunchRadar"
            className="w-full bg-surface border border-border px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:border-cta transition-colors duration-200"
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-xs font-mono uppercase tracking-widest text-secondary mb-2"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What does your product do? What problem does it solve? Be specific -- this helps match you to the right communities."
            rows={4}
            className="w-full bg-surface border border-border px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:border-cta transition-colors duration-200 resize-none"
          />
        </div>

        {/* Target Audience */}
        <div>
          <label
            htmlFor="audience"
            className="block text-xs font-mono uppercase tracking-widest text-secondary mb-2"
          >
            Target Audience
          </label>
          <input
            id="audience"
            type="text"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            placeholder="e.g., Solo developers launching side projects, indie hackers, bootstrapped founders"
            className="w-full bg-surface border border-border px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:border-cta transition-colors duration-200"
          />
        </div>

        {/* Category */}
        <div>
          <label
            htmlFor="category"
            className="block text-xs font-mono uppercase tracking-widest text-secondary mb-2"
          >
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            className="w-full bg-surface border border-border px-4 py-3 text-foreground focus:outline-none focus:border-cta transition-colors duration-200 cursor-pointer appearance-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!isValid || isGenerating}
          className="flex items-center justify-center gap-2 w-full bg-cta hover:bg-cta-hover disabled:bg-muted disabled:cursor-not-allowed text-white font-semibold px-8 py-4 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating Plan...
            </>
          ) : (
            <>
              {hasExisting ? "Regenerate" : "Generate"} Launch Plan
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
