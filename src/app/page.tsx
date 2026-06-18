"use client";

import { useState, useEffect, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatsStrip from "@/components/StatsStrip";
import ApplicationCard from "@/components/ApplicationCard";
import ApplicationForm from "@/components/ApplicationForm";
import EmptyState from "@/components/EmptyState";
import MatcherPanel from "@/components/MatcherPanel";
import { Application, Status, STATUS_ORDER, STATUS_LABEL } from "@/lib/types";
import { loadApplications, saveApplications } from "@/lib/storage";
import { Plus } from "lucide-react";

type FilterValue = "all" | Status;

export default function Home() {
  const [apps, setApps] = useState<Application[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Application | null>(null);
  const [filter, setFilter] = useState<FilterValue>("all");

  useEffect(() => {
    setApps(loadApplications());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveApplications(apps);
  }, [apps, hydrated]);

  function handleSave(app: Application) {
    setApps((prev) => {
      const exists = prev.some((a) => a.id === app.id);
      if (exists) return prev.map((a) => (a.id === app.id ? app : a));
      return [app, ...prev];
    });
    setFormOpen(false);
    setEditing(null);
  }

  function handleDelete(id: string) {
    setApps((prev) => prev.filter((a) => a.id !== id));
  }

  const sorted = useMemo(
    () =>
      [...apps].sort(
        (a, b) => new Date(b.appliedOn).getTime() - new Date(a.appliedOn).getTime()
      ),
    [apps]
  );

  const filtered = filter === "all" ? sorted : sorted.filter((a) => a.status === filter);

  return (
    <>
      <Header />
      <main className="flex-1 mx-auto max-w-6xl w-full px-5 sm:px-8 py-8 sm:py-10 space-y-10">
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Your pipeline
              </h1>
              <p className="text-sm text-paper-dim mt-1">
                Every application lives here — in your browser, on your device, nowhere else.
              </p>
            </div>
            <button
              onClick={() => { setEditing(null); setFormOpen(true); }}
              className="hidden sm:flex items-center gap-1.5 rounded-md bg-amber text-ink font-medium px-4 py-2 hover:bg-amber/90 transition-colors shrink-0"
            >
              <Plus className="h-4 w-4" /> Add application
            </button>
          </div>
          <StatsStrip apps={apps} />
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
            {(["all", ...STATUS_ORDER] as FilterValue[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs font-mono px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors ${
                  filter === f
                    ? "bg-amber text-ink border-amber"
                    : "border-ink-line text-paper-dim hover:text-paper hover:border-paper-dim"
                }`}
              >
                {f === "all" ? "All" : STATUS_LABEL[f]}
              </button>
            ))}
          </div>

          {hydrated && filtered.length === 0 && apps.length === 0 && (
            <EmptyState onAdd={() => { setEditing(null); setFormOpen(true); }} />
          )}
          {hydrated && filtered.length === 0 && apps.length > 0 && (
            <p className="text-sm text-paper-dim py-8 text-center">No applications with this status yet.</p>
          )}

          <div className="space-y-3">
            {filtered.map((app) => (
              <ApplicationCard
                key={app.id}
                app={app}
                onEdit={() => { setEditing(app); setFormOpen(true); }}
                onDelete={() => handleDelete(app.id)}
              />
            ))}
          </div>
        </section>

        <section>
          <MatcherPanel />
        </section>
      </main>

      {/* Mobile FAB */}
      <button
        onClick={() => { setEditing(null); setFormOpen(true); }}
        aria-label="Add application"
        className="sm:hidden fixed bottom-5 right-5 h-14 w-14 rounded-full bg-amber text-ink flex items-center justify-center shadow-lg active:scale-95 transition-transform"
      >
        <Plus className="h-6 w-6" />
      </button>

      {formOpen && (
        <ApplicationForm
          initial={editing}
          onSave={handleSave}
          onClose={() => { setFormOpen(false); setEditing(null); }}
        />
      )}

      <Footer />
    </>
  );
}
