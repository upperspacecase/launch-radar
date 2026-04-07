"use client";

import { useState, useEffect, useCallback } from "react";
import { LayoutGrid, GripVertical, MessageCircle, UserPlus, ExternalLink, Pencil, Save, X } from "lucide-react";
import { loadState, updateState } from "@/lib/store";
import { OutreachItem, OutreachStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const COLUMNS: { status: OutreachStatus; label: string; color: string }[] = [
  { status: "planned", label: "Planned", color: "border-t-secondary" },
  { status: "drafted", label: "Drafted", color: "border-t-amber-400" },
  { status: "posted", label: "Posted", color: "border-t-cta" },
  { status: "engaged", label: "Engaged", color: "border-t-green-400" },
  { status: "completed", label: "Completed", color: "border-t-cyan-400" },
];

export default function OutreachPage() {
  const [items, setItems] = useState<OutreachItem[]>([]);
  const [hasProduct, setHasProduct] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ postUrl: "", responses: 0, signups: 0, notes: "" });
  const [dragItem, setDragItem] = useState<string | null>(null);

  useEffect(() => {
    const state = loadState();
    if (state.outreach.length > 0) {
      setItems(state.outreach);
      setHasProduct(true);
    }
  }, []);

  const saveItems = useCallback((updated: OutreachItem[]) => {
    setItems(updated);
    updateState({ outreach: updated });
  }, []);

  function moveItem(id: string, newStatus: OutreachStatus) {
    const updated = items.map((item) =>
      item.id === id
        ? {
            ...item,
            status: newStatus,
            postedAt: newStatus === "posted" && !item.postedAt
              ? new Date().toISOString()
              : item.postedAt,
          }
        : item
    );
    saveItems(updated);
  }

  function handleEditStart(item: OutreachItem) {
    setEditingId(item.id);
    setEditForm({
      postUrl: item.postUrl,
      responses: item.responses,
      signups: item.signups,
      notes: item.notes,
    });
  }

  function handleEditSave(id: string) {
    const updated = items.map((item) =>
      item.id === id ? { ...item, ...editForm } : item
    );
    saveItems(updated);
    setEditingId(null);
  }

  function handleDragStart(id: string) {
    setDragItem(id);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
  }

  function handleDrop(status: OutreachStatus) {
    if (dragItem) {
      moveItem(dragItem, status);
      setDragItem(null);
    }
  }

  const totalResponses = items.reduce((acc, i) => acc + i.responses, 0);
  const totalSignups = items.reduce((acc, i) => acc + i.signups, 0);
  const postedCount = items.filter((i) => ["posted", "engaged", "completed"].includes(i.status)).length;

  if (!hasProduct) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-2">
          <LayoutGrid className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">Outreach Tracker</h1>
        </div>
        <p className="text-secondary text-sm mb-8">
          Complete your product profile first to set up outreach tracking.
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
          <LayoutGrid className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">Outreach Tracker</h1>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm">
          <div className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-muted" />
            <span className="text-secondary">{postedCount} posted</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageCircle className="w-3.5 h-3.5 text-muted" />
            <span className="text-secondary">{totalResponses} responses</span>
          </div>
          <div className="flex items-center gap-2">
            <UserPlus className="w-3.5 h-3.5 text-muted" />
            <span className="text-cta">{totalSignups} signups</span>
          </div>
        </div>
      </div>
      <p className="text-secondary text-sm mb-6">
        Drag cards between columns to update status. Click edit to add details.
      </p>

      {/* Kanban board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {COLUMNS.map((col) => {
          const colItems = items.filter((i) => i.status === col.status);
          return (
            <div
              key={col.status}
              className={cn("border border-border bg-surface min-h-[300px]", `border-t-2 ${col.color}`)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(col.status)}
            >
              <div className="p-3 border-b border-border flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-secondary">
                  {col.label}
                </span>
                <span className="text-xs text-muted font-mono">{colItems.length}</span>
              </div>
              <div className="p-2 space-y-2">
                {colItems.map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => handleDragStart(item.id)}
                    className={cn(
                      "kanban-card border border-border bg-background p-3 transition-all duration-200 hover:border-border-light",
                      dragItem === item.id && "opacity-50"
                    )}
                  >
                    {editingId === item.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editForm.postUrl}
                          onChange={(e) => setEditForm({ ...editForm, postUrl: e.target.value })}
                          placeholder="Post URL"
                          className="w-full bg-surface border border-border px-2 py-1 text-xs text-foreground focus:outline-none focus:border-cta"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-muted">Responses</label>
                            <input
                              type="number"
                              value={editForm.responses}
                              onChange={(e) => setEditForm({ ...editForm, responses: parseInt(e.target.value) || 0 })}
                              className="w-full bg-surface border border-border px-2 py-1 text-xs text-foreground focus:outline-none focus:border-cta"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-muted">Signups</label>
                            <input
                              type="number"
                              value={editForm.signups}
                              onChange={(e) => setEditForm({ ...editForm, signups: parseInt(e.target.value) || 0 })}
                              className="w-full bg-surface border border-border px-2 py-1 text-xs text-foreground focus:outline-none focus:border-cta"
                            />
                          </div>
                        </div>
                        <textarea
                          value={editForm.notes}
                          onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                          placeholder="Notes..."
                          rows={2}
                          className="w-full bg-surface border border-border px-2 py-1 text-xs text-foreground focus:outline-none focus:border-cta resize-none"
                        />
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEditSave(item.id)}
                            className="flex-1 flex items-center justify-center gap-1 text-xs bg-cta/20 text-cta py-1 cursor-pointer hover:bg-cta/30 transition-colors duration-200"
                          >
                            <Save className="w-3 h-3" /> Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="flex-1 flex items-center justify-center gap-1 text-xs bg-border text-secondary py-1 cursor-pointer hover:bg-border-light transition-colors duration-200"
                          >
                            <X className="w-3 h-3" /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <GripVertical className="w-3 h-3 text-muted" />
                            <span className="text-xs font-medium truncate">
                              {item.communityName}
                            </span>
                          </div>
                          <button
                            onClick={() => handleEditStart(item)}
                            className="p-0.5 text-muted hover:text-foreground transition-colors duration-200 cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-[10px] font-mono text-muted uppercase mt-1">
                          {item.platform}
                        </div>
                        {(item.responses > 0 || item.signups > 0) && (
                          <div className="flex gap-3 mt-2 text-[10px] font-mono">
                            {item.responses > 0 && (
                              <span className="text-secondary">
                                {item.responses} resp
                              </span>
                            )}
                            {item.signups > 0 && (
                              <span className="text-cta">
                                {item.signups} signups
                              </span>
                            )}
                          </div>
                        )}
                        {item.notes && (
                          <p className="text-[10px] text-muted mt-1 line-clamp-2">
                            {item.notes}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
