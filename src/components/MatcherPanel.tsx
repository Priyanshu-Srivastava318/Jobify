"use client";

import { useState } from "react";
import { matchResumeToJob, MatchResult } from "@/lib/matcher";
import { ScanSearch } from "lucide-react";

export default function MatcherPanel() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<MatchResult | null>(null);

  function runMatch() {
    if (!resume.trim() || !job.trim()) return;
    setResult(matchResumeToJob(resume, job));
  }

  function scoreColor(score: number) {
    if (score >= 70) return "text-sage";
    if (score >= 40) return "text-amber";
    return "text-rust";
  }

  function ringColor(score: number) {
    if (score >= 70) return "var(--sage)";
    if (score >= 40) return "var(--amber)";
    return "var(--rust)";
  }

  return (
    <div className="bg-ink-raised border border-ink-line rounded-lg p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-1">
        <ScanSearch className="h-4 w-4 text-amber" />
        <h2 className="font-display font-bold text-lg">Resume ↔ JD match</h2>
      </div>
      <p className="text-sm text-paper-dim mb-5">
        Paste a job description and your resume text. This checks keyword overlap the
        way a basic ATS filter would — it&apos;s a guide, not a guarantee.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-xs text-paper-dim mb-1.5">Job description</span>
          <textarea
            value={job}
            onChange={(e) => setJob(e.target.value)}
            rows={8}
            placeholder="Paste the job description here..."
            className="w-full rounded-md bg-ink border border-ink-line px-3 py-2 text-sm placeholder:text-paper-dim/60 focus:outline-none focus:ring-2 focus:ring-amber/40 focus:border-amber/60 resize-none transition-colors"
          />
        </label>
        <label className="block">
          <span className="block text-xs text-paper-dim mb-1.5">Your resume text</span>
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            rows={8}
            placeholder="Paste your resume content here..."
            className="w-full rounded-md bg-ink border border-ink-line px-3 py-2 text-sm placeholder:text-paper-dim/60 focus:outline-none focus:ring-2 focus:ring-amber/40 focus:border-amber/60 resize-none transition-colors"
          />
        </label>
      </div>

      <button
        onClick={runMatch}
        disabled={!resume.trim() || !job.trim()}
        className="mt-4 rounded-md bg-amber text-ink font-medium px-5 py-2.5 hover:bg-amber/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Check match
      </button>

      {result && (
        <div className="mt-6 pt-6 border-t border-ink-line grid sm:grid-cols-[auto_1fr] gap-6">
          <div className="flex flex-col items-center justify-center">
            <div
              className="relative h-28 w-28 rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(${ringColor(result.score)} ${result.score * 3.6}deg, var(--ink-line) 0deg)`,
              }}
            >
              <div className="h-[88px] w-[88px] rounded-full bg-ink-raised flex items-center justify-center">
                <span className={`font-mono text-2xl font-bold ${scoreColor(result.score)}`}>
                  {result.score}%
                </span>
              </div>
            </div>
            <p className="text-xs text-paper-dim mt-2 font-mono">
              {result.matched.length} / {result.totalKeywords} keywords
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-sage mb-2 font-mono">
                Matched
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.matched.length === 0 && (
                  <span className="text-xs text-paper-dim">None yet</span>
                )}
                {result.matched.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs px-2 py-0.5 rounded-full bg-sage-soft text-sage font-mono"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-rust mb-2 font-mono">
                Missing
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.missing.length === 0 && (
                  <span className="text-xs text-paper-dim">Nothing missing 🎯</span>
                )}
                {result.missing.map((kw) => (
                  <span
                    key={kw}
                    className="text-xs px-2 py-0.5 rounded-full bg-rust-soft text-rust font-mono"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
