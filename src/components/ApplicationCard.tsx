"use client";

import { Application, STATUS_LABEL } from "@/lib/types";
import PipelineTrack from "./PipelineTrack";
import { ExternalLink, Pencil, Trash2, FileText } from "lucide-react";

interface Props {
  app: Application;
  onEdit: () => void;
  onDelete: () => void;
}

const STATUS_BADGE: Record<string, string> = {
  applied: "text-sky bg-sky-soft",
  screening: "text-amber bg-amber-soft",
  interview: "text-amber bg-amber-soft",
  offer: "text-sage bg-sage-soft",
  rejected: "text-rust bg-rust-soft",
};

function formatDate(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function ApplicationCard({ app, onEdit, onDelete }: Props) {
  return (
    <div className="group bg-ink-raised border border-ink-line rounded-lg px-4 py-4 sm:px-5 sm:py-4 hover:border-paper-dim/40 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-bold text-base truncate">{app.company}</h3>
            <span
              className={`text-[10px] font-mono uppercase tracking-wide px-2 py-0.5 rounded-full ${STATUS_BADGE[app.status]}`}
            >
              {STATUS_LABEL[app.status]}
            </span>
          </div>
          <p className="text-sm text-paper-dim truncate mt-0.5">{app.role}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-paper-dim font-mono flex-wrap">
            <span>{formatDate(app.appliedOn)}</span>
            {app.resumeVersion && (
              <span className="flex items-center gap-1">
                <FileText className="h-3 w-3" /> {app.resumeVersion}
              </span>
            )}
            {app.link && (
              <a
                href={app.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sky hover:text-amber transition-colors"
              >
                <ExternalLink className="h-3 w-3" /> posting
              </a>
            )}
          </div>
          {app.notes && (
            <p className="text-xs text-paper-dim/80 mt-2 line-clamp-2">{app.notes}</p>
          )}
        </div>

        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <PipelineTrack status={app.status} />
          <div className="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <button
              onClick={onEdit}
              aria-label="Edit"
              className="p-1.5 rounded-md hover:bg-ink-line text-paper-dim hover:text-paper transition-colors"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              onClick={onDelete}
              aria-label="Delete"
              className="p-1.5 rounded-md hover:bg-rust-soft text-paper-dim hover:text-rust transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
