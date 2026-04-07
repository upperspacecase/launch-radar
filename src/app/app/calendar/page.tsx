"use client";

import { useState, useEffect } from "react";
import { Calendar, CheckCircle2, Circle, Filter } from "lucide-react";
import { loadState, updateState } from "@/lib/store";
import { CalendarDay, CalendarAction } from "@/lib/types";
import { cn } from "@/lib/utils";

const PHASE_COLORS: Record<string, string> = {
  Research: "text-purple-400 bg-purple-400/10 border-purple-400/30",
  "Soft Launch": "text-amber-400 bg-amber-400/10 border-amber-400/30",
  "Main Launch": "text-cta bg-cta/10 border-cta/30",
  "Sustained Growth": "text-green-400 bg-green-400/10 border-green-400/30",
  "Review & Iterate": "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
};

const ACTION_TYPE_LABELS: Record<CalendarAction["type"], string> = {
  post: "Post",
  engage: "Engage",
  research: "Research",
  "follow-up": "Follow-up",
  analyze: "Analyze",
};

const ACTION_TYPE_COLORS: Record<CalendarAction["type"], string> = {
  post: "bg-cta/20 text-cta",
  engage: "bg-green-400/20 text-green-400",
  research: "bg-purple-400/20 text-purple-400",
  "follow-up": "bg-amber-400/20 text-amber-400",
  analyze: "bg-cyan-400/20 text-cyan-400",
};

export default function CalendarPage() {
  const [calendar, setCalendar] = useState<CalendarDay[]>([]);
  const [selectedPhase, setSelectedPhase] = useState<string>("all");
  const [hasProduct, setHasProduct] = useState(false);

  useEffect(() => {
    const state = loadState();
    if (state.calendar.length > 0) {
      setCalendar(state.calendar);
      setHasProduct(true);
    }
  }, []);

  function toggleAction(dayIndex: number, actionId: string) {
    const updated = calendar.map((day, i) => {
      if (i !== dayIndex) return day;
      return {
        ...day,
        actions: day.actions.map((a) =>
          a.id === actionId ? { ...a, completed: !a.completed } : a
        ),
      };
    });
    setCalendar(updated);
    updateState({ calendar: updated });
  }

  const phases = Array.from(new Set(calendar.map((d) => d.phase)));
  const filtered =
    selectedPhase === "all"
      ? calendar
      : calendar.filter((d) => d.phase === selectedPhase);

  const totalActions = calendar.reduce((acc, d) => acc + d.actions.length, 0);
  const completedActions = calendar.reduce(
    (acc, d) => acc + d.actions.filter((a) => a.completed).length,
    0
  );
  const progress = totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0;

  if (!hasProduct) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-2">
          <Calendar className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">
            30-Day Launch Calendar
          </h1>
        </div>
        <p className="text-secondary text-sm mb-8">
          Complete your product profile first to generate your launch calendar.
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
      <div className="flex items-center justify-between mb-2 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">
            30-Day Launch Calendar
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm font-mono text-secondary">
            {completedActions}/{totalActions} actions
          </div>
          <div className="w-32 h-2 bg-border">
            <div
              className="h-full bg-cta transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-sm font-bold text-cta">{progress}%</div>
        </div>
      </div>
      <p className="text-secondary text-sm mb-6">
        Check off actions as you complete them. Five phases from research to
        growth.
      </p>

      {/* Phase filters */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <Filter className="w-4 h-4 text-muted" />
        <button
          onClick={() => setSelectedPhase("all")}
          className={cn(
            "px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 cursor-pointer",
            selectedPhase === "all"
              ? "border-cta text-cta bg-cta/10"
              : "border-border text-muted hover:text-secondary"
          )}
        >
          All Phases
        </button>
        {phases.map((phase) => {
          const colors = PHASE_COLORS[phase] || "text-secondary bg-surface border-border";
          return (
            <button
              key={phase}
              onClick={() => setSelectedPhase(phase)}
              className={cn(
                "px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 cursor-pointer",
                selectedPhase === phase ? colors : "border-border text-muted hover:text-secondary"
              )}
            >
              {phase}
            </button>
          );
        })}
      </div>

      {/* Calendar days */}
      <div className="space-y-4">
        {filtered.map((day, dayIndex) => {
          const actualIndex = calendar.indexOf(day);
          const dayComplete = day.actions.every((a) => a.completed);
          const phaseColors = PHASE_COLORS[day.phase] || "";

          return (
            <div
              key={day.day}
              className={cn(
                "border transition-all duration-200",
                dayComplete ? "border-green-900/30 bg-green-900/5" : "border-border bg-surface"
              )}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="font-mono text-2xl font-black text-border-light w-12">
                    {String(day.day).padStart(2, "0")}
                  </div>
                  <div>
                    <div className="font-bold text-sm">Day {day.day}</div>
                    <span
                      className={cn(
                        "text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border",
                        phaseColors
                      )}
                    >
                      {day.phase}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-muted font-mono">
                  {day.actions.filter((a) => a.completed).length}/
                  {day.actions.length}
                </div>
              </div>

              <div className="p-4 space-y-3">
                {day.actions.map((action) => (
                  <button
                    key={action.id}
                    onClick={() => toggleAction(actualIndex, action.id)}
                    className="w-full flex items-start gap-3 text-left group cursor-pointer"
                  >
                    {action.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-muted group-hover:text-secondary shrink-0 mt-0.5 transition-colors duration-200" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "text-sm",
                          action.completed
                            ? "line-through text-muted"
                            : "text-foreground"
                        )}
                      >
                        {action.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={cn(
                            "text-[10px] font-mono uppercase px-1.5 py-0.5",
                            ACTION_TYPE_COLORS[action.type]
                          )}
                        >
                          {ACTION_TYPE_LABELS[action.type]}
                        </span>
                        <span className="text-[10px] text-muted font-mono">
                          {action.channel}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
