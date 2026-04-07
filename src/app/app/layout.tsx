"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Radar,
  Crosshair,
  Search,
  MessageSquare,
  Calendar,
  LayoutGrid,
  Download,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app", label: "Profile", icon: Crosshair },
  { href: "/app/communities", label: "Communities", icon: Search },
  { href: "/app/templates", label: "Templates", icon: MessageSquare },
  { href: "/app/calendar", label: "Calendar", icon: Calendar },
  { href: "/app/outreach", label: "Outreach", icon: LayoutGrid },
  { href: "/app/export", label: "Export", icon: Download },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted hover:text-foreground transition-colors duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-mono hidden sm:block">Back</span>
            </Link>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Radar className="w-5 h-5 text-cta" />
              <span className="font-bold text-sm tracking-tight">Launch Radar</span>
            </div>
          </div>
          <div className="font-mono text-xs text-muted hidden md:block">
            Your data stays in your browser
          </div>
        </div>
      </header>

      {/* Navigation tabs */}
      <nav className="border-b border-border overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/app"
                ? pathname === "/app"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-200 cursor-pointer whitespace-nowrap",
                  isActive
                    ? "border-cta text-foreground"
                    : "border-transparent text-muted hover:text-secondary hover:border-border-light"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
