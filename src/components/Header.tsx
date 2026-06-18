import { Compass } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-ink-line bg-grain">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-soft text-amber border border-ink-line">
            <Compass className="h-5 w-5" strokeWidth={2} />
          </div>
          <div>
            <p className="font-display text-xl font-bold tracking-tight leading-none">
              JobTrackr
            </p>
            <p className="text-xs text-paper-dim font-mono mt-1">
              applications, tracked. resumes, matched.
            </p>
          </div>
        </div>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-md border border-amber/40 bg-amber-soft px-4 py-2 text-sm font-medium text-amber hover:bg-amber hover:text-ink transition-colors duration-150 w-fit"
        >
          Built for Digital Heroes
        </a>
      </div>
    </header>
  );
}
