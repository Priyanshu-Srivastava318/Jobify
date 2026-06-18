"use client";

import { useState, useEffect } from "react";
import { Application, Status, STATUS_ORDER, STATUS_LABEL } from "@/lib/types";
import { X } from "lucide-react";

interface Props {
  initial?: Application | null;
  onSave: (app: Application) => void;
  onClose: () => void;
}

const EMPTY: Omit<Application, "id" | "updatedAt"> = {
  company: "",
  role: "",
  link: "",
  resumeVersion: "",
  status: "applied",
  appliedOn: new Date().toISOString().slice(0, 10),
  notes: "",
};

export default function ApplicationForm({ initial, onSave, onClose }: Props) {
  const [form, setForm] = useState(initial ?? EMPTY);

  useEffect(() => {
    setForm(initial ?? EMPTY);
  }, [initial]);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;

    const app: Application = {
      id: initial?.id ?? `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      ...form,
      updatedAt: new Date().toISOString(),
    };
    onSave(app);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4">
      <div className="w-full sm:max-w-lg bg-ink-raised border border-ink-line rounded-t-2xl sm:rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink-line sticky top-0 bg-ink-raised">
          <h2 className="font-display font-bold text-lg">
            {initial ? "Edit application" : "Add application"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-paper-dim hover:text-paper transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Company">
              <input
                required
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                placeholder="Acme Corp"
                className={inputClass}
              />
            </Field>
            <Field label="Role">
              <input
                required
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
                placeholder="Frontend Engineer"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Job posting link (optional)">
            <input
              type="url"
              value={form.link}
              onChange={(e) => update("link", e.target.value)}
              placeholder="https://..."
              className={inputClass}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Resume version used">
              <input
                value={form.resumeVersion}
                onChange={(e) => update("resumeVersion", e.target.value)}
                placeholder="Resume_v2_Frontend.pdf"
                className={inputClass}
              />
            </Field>
            <Field label="Applied on">
              <input
                type="date"
                value={form.appliedOn}
                onChange={(e) => update("appliedOn", e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Status">
            <select
              value={form.status}
              onChange={(e) => update("status", e.target.value as Status)}
              className={inputClass}
            >
              {STATUS_ORDER.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Notes (optional)">
            <textarea
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              rows={3}
              placeholder="Recruiter name, interview feedback, follow-up dates..."
              className={`${inputClass} resize-none`}
            />
          </Field>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-md bg-amber text-ink font-medium py-2.5 hover:bg-amber/90 transition-colors"
            >
              {initial ? "Save changes" : "Add application"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-ink-line px-4 py-2.5 text-paper-dim hover:text-paper hover:border-paper-dim transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-md bg-ink border border-ink-line px-3 py-2 text-sm text-paper placeholder:text-paper-dim/60 focus:outline-none focus:ring-2 focus:ring-amber/40 focus:border-amber/60 transition-colors";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-xs text-paper-dim mb-1.5">{label}</span>
      {children}
    </label>
  );
}
