import Link from "next/link";
import {
  Crosshair,
  Calendar,
  FileText,
  LayoutGrid,
  Download,
  ArrowRight,
  Radar,
  MessageSquare,
  Target,
  Search,
  ChevronRight,
} from "lucide-react";

function GridPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.03]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#F8FAFC" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

function NoiseOverlay() {
  return (
    <div
      className="absolute inset-0 opacity-[0.015] pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <GridPattern />
      <NoiseOverlay />

      {/* Top metadata bar - editorial style */}
      <header className="relative z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center font-mono text-xs tracking-widest text-secondary uppercase">
          <span>01 / 06</span>
          <span className="hidden sm:block">Launch Radar -- Zero-Budget Launch Planner for Solo Devs</span>
          <span>2026 Edition</span>
        </div>
      </header>

      {/* Hero Section - Large editorial typography */}
      <section className="relative z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left column - Title */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-8">
                <Radar className="w-6 h-6 text-cta" />
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  Launch Radar
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] text-glow-white">
                LAUNCH.
                <br />
                RADAR.
                <span className="text-secondary mx-3">--</span>
                <br className="hidden md:block" />
                THE ANTI-SAAS
                <br />
                LAUNCH
                <br />
                PLANNER.
              </h1>
            </div>

            {/* Right column - Description + CTA */}
            <div className="lg:col-span-5 flex flex-col justify-end">
              <div className="space-y-6">
                <p className="text-lg text-secondary leading-relaxed max-w-md">
                  Find the best Reddit communities, forums, and directories
                  for your product. Generate tailored organic marketing plans.
                  Track outreach. Zero budget required.
                </p>
                <p className="text-sm text-muted font-mono">
                  Built for solo developers who ship, not spend.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Link
                    href="/app"
                    className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-white font-semibold px-8 py-4 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    Start Planning
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#features"
                    className="inline-flex items-center justify-center gap-2 border border-border-light hover:border-secondary text-secondary hover:text-foreground font-semibold px-8 py-4 transition-colors duration-200 cursor-pointer"
                  >
                    See How It Works
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar vertical text - editorial accent */}
          <div className="hidden xl:block absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 origin-left translate-x-3">
            <span className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase whitespace-nowrap">
              Solo Developers -- Organic Growth -- No Ad Spend -- Zero Bullshit
            </span>
          </div>
        </div>
      </section>

      {/* Feature Grid Section - Newspaper column layout */}
      <section id="features" className="relative z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {/* Feature 1: Product Profile Wizard */}
            <div className="bg-background p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-border-light flex items-center justify-center">
                  <Crosshair className="w-5 h-5 text-cta" />
                </div>
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  01 -- Product Profile
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                Product Profile Wizard
              </h3>
              <p className="text-secondary leading-relaxed mb-6">
                Enter your product name, description, target audience, and
                category. The engine generates a complete organic marketing plan
                tailored to your specific product.
              </p>
              <div className="border border-border p-4 font-mono text-sm text-muted">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-cta">ENTER</span> PRODUCT NAME_
                </div>
                <div className="h-px bg-border mt-3" />
                <div className="text-xs mt-3 text-muted">
                  Name, description, audience, category -- generate plan.
                </div>
              </div>
            </div>

            {/* Feature 2: Community Finder */}
            <div className="bg-background p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-border-light flex items-center justify-center">
                  <Search className="w-5 h-5 text-cta" />
                </div>
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  02 -- Community Finder
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                Community Finder
              </h3>
              <p className="text-secondary leading-relaxed mb-6">
                Surfaces relevant subreddits, forums, Hacker News, Product Hunt,
                and niche directories. Each matched to your product with a
                relevance score.
              </p>
              <div className="space-y-2 font-mono text-sm">
                {[
                  "r/SaaS",
                  "Indie Hackers",
                  "Product Hunt",
                  "Designer News",
                  "r/SideProject",
                ].map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-b border-border pb-2"
                  >
                    <span className="text-foreground">{name}</span>
                    <ChevronRight className="w-3 h-3 text-muted" />
                  </div>
                ))}
              </div>
            </div>

            {/* Feature 3: Post Template Generator */}
            <div className="bg-background p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-border-light flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-cta" />
                </div>
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  03 -- Post Templates
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                Post Template Generator
              </h3>
              <p className="text-secondary leading-relaxed mb-6">
                Non-spammy, value-first post drafts tailored to each community&apos;s
                culture and rules. No generic marketing copy.
              </p>
              <div className="border border-border p-4 text-sm">
                <div className="font-mono text-xs text-muted mb-2 uppercase tracking-wider">
                  Sample Post Preview
                </div>
                <p className="text-secondary text-xs leading-relaxed">
                  Title: &quot;I built [product] to solve [problem] -- here is what I
                  learned&quot;
                </p>
                <div className="h-px bg-border my-3" />
                <div className="flex gap-4 font-mono text-xs text-muted">
                  <span>
                    Platform: <span className="text-cta">Hacker News</span>
                  </span>
                  <span>Tone: Technical</span>
                </div>
              </div>
            </div>

            {/* Feature 4: 30-Day Calendar */}
            <div className="bg-background p-8 md:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-border-light flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-cta" />
                </div>
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  04 -- Launch Calendar
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight">
                30-Day Launch Calendar
              </h3>
              <p className="text-secondary leading-relaxed mb-6">
                Day-by-day organic marketing checklist with specific actions,
                channels, and timing. Five phases from research to sustained
                growth.
              </p>
              <div className="grid grid-cols-5 gap-1">
                {Array.from({ length: 30 }, (_, i) => (
                  <div
                    key={i}
                    className={`aspect-square flex items-center justify-center text-xs font-mono ${
                      i < 5
                        ? "bg-cta/10 text-cta"
                        : i < 10
                        ? "bg-cta/20 text-cta"
                        : i < 17
                        ? "bg-cta/30 text-foreground"
                        : i < 25
                        ? "bg-cta/15 text-cta"
                        : "bg-cta/10 text-secondary"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outreach Tracker + Export Section */}
      <section className="relative z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Outreach Tracker */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-border-light flex items-center justify-center">
                  <LayoutGrid className="w-5 h-5 text-cta" />
                </div>
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  05 -- Outreach Tracker
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight">
                Kanban-Style Outreach Board
              </h3>
              <p className="text-secondary leading-relaxed mb-8">
                Track which communities you have posted in, monitor responses,
                and attribute signups. Drag cards between columns as your
                outreach progresses.
              </p>
              {/* Kanban preview */}
              <div className="grid grid-cols-3 gap-2">
                {["Planned", "Posted", "Engaged"].map((col) => (
                  <div key={col} className="border border-border p-3">
                    <div className="font-mono text-xs text-muted uppercase tracking-wider mb-3">
                      {col}
                    </div>
                    <div className="space-y-2">
                      {[1, 2].map((n) => (
                        <div
                          key={n}
                          className="bg-surface-light p-2 border border-border text-xs text-secondary"
                        >
                          <div className="w-16 h-1.5 bg-border-light mb-1" />
                          <div className="w-10 h-1.5 bg-border" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Export */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 border border-border-light flex items-center justify-center">
                  <Download className="w-5 h-5 text-cta" />
                </div>
                <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                  06 -- Export Playbook
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-4 tracking-tight">
                Exportable Marketing Playbook
              </h3>
              <p className="text-secondary leading-relaxed mb-8">
                Download the full plan as Markdown or a print-ready HTML
                document. Everything in one file -- communities, templates,
                calendar, and progress.
              </p>
              <div className="border border-border p-6">
                <div className="font-mono text-xs text-muted uppercase tracking-wider mb-4">
                  Export Formats
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-cta" />
                      <span className="text-sm">Markdown (.md)</span>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      Full playbook
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4 text-cta" />
                      <span className="text-sm">HTML (print-ready)</span>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      Styled document
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 tracking-tight">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Describe Your Product",
                desc: "Enter your product details and target audience in the profile wizard.",
              },
              {
                step: "02",
                title: "Discover Communities",
                desc: "Get a ranked list of communities matched to your product and audience.",
              },
              {
                step: "03",
                title: "Generate Templates",
                desc: "Receive custom post drafts tailored to each community's culture.",
              },
              {
                step: "04",
                title: "Execute and Track",
                desc: "Follow the 30-day calendar and track outreach on the kanban board.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="font-mono text-5xl font-black text-border-light mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Target className="w-6 h-6 text-cta" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-glow-white">
            Stop paying for launch tools.
            <br />
            Start shipping to the right people.
          </h2>
          <p className="text-lg text-secondary max-w-lg mx-auto mb-10">
            Your product deserves more than a generic launch checklist.
            Get a plan built for where your users actually hang out.
          </p>
          <Link
            href="/app"
            className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-white font-semibold px-10 py-5 text-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Build Your Launch Plan
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-xs text-muted mt-4 font-mono">
            Free. No account required. Your data stays in your browser.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Radar className="w-4 h-4 text-muted" />
            <span className="font-mono text-xs text-muted">
              Launch Radar 2026. Printed in the cloud.
            </span>
          </div>
          <div className="font-mono text-xs text-muted">
            Typefaces: Inter. All rights reserved. Confident, quiet, expensive.
          </div>
        </div>
      </footer>
    </div>
  );
}
