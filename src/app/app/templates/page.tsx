"use client";

import { useState, useEffect } from "react";
import { MessageSquare, Copy, Check, Edit3, Save, X } from "lucide-react";
import { loadState, updateState } from "@/lib/store";
import { PostTemplate } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<PostTemplate[]>([]);
  const [selected, setSelected] = useState<PostTemplate | null>(null);
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [hasProduct, setHasProduct] = useState(false);

  useEffect(() => {
    const state = loadState();
    if (state.templates.length > 0) {
      setTemplates(state.templates);
      setHasProduct(true);
    }
  }, []);

  function handleCopy() {
    if (!selected) return;
    const text = `${selected.title}\n\n${selected.body}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleEdit() {
    if (!selected) return;
    setEditTitle(selected.title);
    setEditBody(selected.body);
    setEditing(true);
  }

  function handleSave() {
    if (!selected) return;
    const updated = templates.map((t) =>
      t.id === selected.id
        ? { ...t, title: editTitle, body: editBody }
        : t
    );
    setTemplates(updated);
    setSelected({ ...selected, title: editTitle, body: editBody });
    updateState({ templates: updated });
    setEditing(false);
  }

  function handleStatusChange(id: string, status: PostTemplate["status"]) {
    const updated = templates.map((t) =>
      t.id === id ? { ...t, status } : t
    );
    setTemplates(updated);
    if (selected?.id === id) {
      setSelected({ ...selected, status });
    }
    updateState({ templates: updated });
  }

  if (!hasProduct) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-2">
          <MessageSquare className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">
            Post Templates
          </h1>
        </div>
        <p className="text-secondary text-sm mb-8">
          Complete your product profile first to generate post templates.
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
        <MessageSquare className="w-5 h-5 text-cta" />
        <h1 className="text-2xl font-bold tracking-tight">Post Templates</h1>
      </div>
      <p className="text-secondary text-sm mb-6">
        {templates.length} custom post drafts tailored to each community.
        Edit, refine, and copy when ready to post.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template list */}
        <div className="lg:col-span-1 space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto pr-1">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => {
                setSelected(template);
                setEditing(false);
              }}
              className={cn(
                "w-full text-left border p-3 transition-all duration-200 cursor-pointer",
                selected?.id === template.id
                  ? "border-cta bg-cta/5"
                  : "border-border hover:border-border-light bg-surface"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono text-muted uppercase tracking-wider truncate">
                  {template.communityName}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-mono uppercase px-1.5 py-0.5",
                    template.status === "draft" && "bg-border text-secondary",
                    template.status === "ready" && "bg-cta/20 text-cta",
                    template.status === "posted" && "bg-green-900/30 text-green-400"
                  )}
                >
                  {template.status}
                </span>
              </div>
              <p className="text-sm font-medium truncate">{template.title}</p>
              <p className="text-xs text-muted mt-1">{template.postType}</p>
            </button>
          ))}
        </div>

        {/* Template detail / editor */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="border border-border bg-surface">
              {/* Header */}
              <div className="border-b border-border p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-muted uppercase tracking-wider">
                    {selected.communityName} / {selected.postType}
                  </div>
                  <div className="text-xs text-secondary mt-1">
                    Tone: {selected.tone}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={selected.status}
                    onChange={(e) =>
                      handleStatusChange(
                        selected.id,
                        e.target.value as PostTemplate["status"]
                      )
                    }
                    className="text-xs bg-surface border border-border px-2 py-1 text-foreground cursor-pointer"
                  >
                    <option value="draft">Draft</option>
                    <option value="ready">Ready</option>
                    <option value="posted">Posted</option>
                  </select>
                  {!editing && (
                    <>
                      <button
                        onClick={handleEdit}
                        className="p-2 border border-border hover:border-border-light transition-colors duration-200 cursor-pointer"
                        title="Edit template"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={handleCopy}
                        className="p-2 border border-border hover:border-border-light transition-colors duration-200 cursor-pointer"
                        title="Copy to clipboard"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </>
                  )}
                  {editing && (
                    <>
                      <button
                        onClick={handleSave}
                        className="p-2 border border-cta text-cta hover:bg-cta/10 transition-colors duration-200 cursor-pointer"
                        title="Save changes"
                      >
                        <Save className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setEditing(false)}
                        className="p-2 border border-border hover:border-border-light transition-colors duration-200 cursor-pointer"
                        title="Cancel editing"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {editing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full bg-background border border-border px-3 py-2 text-foreground focus:outline-none focus:border-cta transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-2">
                        Body
                      </label>
                      <textarea
                        value={editBody}
                        onChange={(e) => setEditBody(e.target.value)}
                        rows={16}
                        className="w-full bg-background border border-border px-3 py-2 text-foreground focus:outline-none focus:border-cta transition-colors duration-200 resize-none font-mono text-sm"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-lg font-bold mb-4">{selected.title}</h2>
                    <div className="whitespace-pre-wrap text-sm text-secondary leading-relaxed font-mono">
                      {selected.body}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="border border-border bg-surface p-12 text-center">
              <p className="text-sm text-muted">
                Select a template from the list to preview and edit
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
