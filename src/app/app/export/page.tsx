"use client";

import { useState, useEffect } from "react";
import { Download, FileText, FileCode, Eye, EyeOff } from "lucide-react";
import { loadState } from "@/lib/store";
import { downloadMarkdown, downloadHTML, generateMarkdown } from "@/lib/export";
import { AppState } from "@/lib/types";

export default function ExportPage() {
  const [state, setState] = useState<AppState | null>(null);
  const [preview, setPreview] = useState(false);
  const [previewContent, setPreviewContent] = useState("");
  const [hasProduct, setHasProduct] = useState(false);

  useEffect(() => {
    const loaded = loadState();
    if (loaded.product) {
      setState(loaded);
      setHasProduct(true);
    }
  }, []);

  function handlePreview() {
    if (!state) return;
    if (!preview) {
      setPreviewContent(generateMarkdown(state));
    }
    setPreview(!preview);
  }

  if (!hasProduct || !state) {
    return (
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-2">
          <Download className="w-5 h-5 text-cta" />
          <h1 className="text-2xl font-bold tracking-tight">
            Export Playbook
          </h1>
        </div>
        <p className="text-secondary text-sm mb-8">
          Complete your product profile first to generate an exportable
          playbook.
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

  const totalActions = state.calendar.reduce(
    (acc, d) => acc + d.actions.length,
    0
  );
  const completedActions = state.calendar.reduce(
    (acc, d) => acc + d.actions.filter((a) => a.completed).length,
    0
  );

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 mb-2">
        <Download className="w-5 h-5 text-cta" />
        <h1 className="text-2xl font-bold tracking-tight">Export Playbook</h1>
      </div>
      <p className="text-secondary text-sm mb-8">
        Download your complete launch playbook with all communities, templates,
        calendar, and outreach progress.
      </p>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Communities", value: state.communities.length },
          { label: "Templates", value: state.templates.length },
          { label: "Calendar Days", value: state.calendar.length },
          {
            label: "Actions Done",
            value: `${completedActions}/${totalActions}`,
          },
        ].map((stat) => (
          <div key={stat.label} className="border border-border bg-surface p-4">
            <div className="text-xs font-mono text-muted uppercase tracking-wider">
              {stat.label}
            </div>
            <div className="text-2xl font-bold mt-1">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Export options */}
      <div className="space-y-4 mb-8">
        <button
          onClick={() => downloadMarkdown(state)}
          className="w-full flex items-center justify-between border border-border bg-surface p-5 hover:border-border-light transition-colors duration-200 cursor-pointer group"
        >
          <div className="flex items-center gap-4">
            <FileCode className="w-6 h-6 text-cta" />
            <div className="text-left">
              <div className="font-bold">Markdown (.md)</div>
              <div className="text-xs text-secondary mt-0.5">
                Full playbook in Markdown format. Great for Notion, GitHub, or
                any text editor.
              </div>
            </div>
          </div>
          <Download className="w-4 h-4 text-muted group-hover:text-foreground transition-colors duration-200" />
        </button>

        <button
          onClick={() => downloadHTML(state)}
          className="w-full flex items-center justify-between border border-border bg-surface p-5 hover:border-border-light transition-colors duration-200 cursor-pointer group"
        >
          <div className="flex items-center gap-4">
            <FileText className="w-6 h-6 text-cta" />
            <div className="text-left">
              <div className="font-bold">HTML (print-ready)</div>
              <div className="text-xs text-secondary mt-0.5">
                Styled document you can open in a browser and print to PDF.
                Clean typography and layout.
              </div>
            </div>
          </div>
          <Download className="w-4 h-4 text-muted group-hover:text-foreground transition-colors duration-200" />
        </button>
      </div>

      {/* Preview toggle */}
      <button
        onClick={handlePreview}
        className="flex items-center gap-2 text-sm text-secondary hover:text-foreground transition-colors duration-200 cursor-pointer mb-4"
      >
        {preview ? (
          <EyeOff className="w-4 h-4" />
        ) : (
          <Eye className="w-4 h-4" />
        )}
        {preview ? "Hide Preview" : "Preview Markdown"}
      </button>

      {preview && (
        <div className="border border-border bg-surface p-6 max-h-[600px] overflow-y-auto">
          <pre className="text-xs font-mono text-secondary whitespace-pre-wrap leading-relaxed">
            {previewContent}
          </pre>
        </div>
      )}
    </div>
  );
}
