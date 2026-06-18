import { Application } from "@/lib/types";

export default function StatsStrip({ apps }: { apps: Application[] }) {
  const total = apps.length;
  const interviewing = apps.filter((a) => a.status === "interview").length;
  const offers = apps.filter((a) => a.status === "offer").length;
  const rejected = apps.filter((a) => a.status === "rejected").length;
  const responseRate =
    total === 0
      ? 0
      : Math.round(
          (apps.filter((a) => a.status !== "applied").length / total) * 100
        );

  const stats = [
    { label: "total applied", value: total, accent: "text-paper" },
    { label: "in interview", value: interviewing, accent: "text-amber" },
    { label: "offers", value: offers, accent: "text-sage" },
    { label: "rejected", value: rejected, accent: "text-rust" },
    { label: "response rate", value: `${responseRate}%`, accent: "text-sky" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-ink-line border border-ink-line rounded-lg overflow-hidden">
      {stats.map((s) => (
        <div key={s.label} className="bg-ink-raised px-4 py-4 sm:py-5">
          <p className={`font-mono text-2xl sm:text-3xl font-bold ${s.accent}`}>
            {s.value}
          </p>
          <p className="text-[11px] sm:text-xs text-paper-dim mt-1 tracking-wide">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
