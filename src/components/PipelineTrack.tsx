import { PIPELINE_STAGES, STATUS_LABEL, Status } from "@/lib/types";

const STATUS_DOT: Record<Status, string> = {
  applied: "bg-sky",
  screening: "bg-amber",
  interview: "bg-amber",
  offer: "bg-sage",
  rejected: "bg-rust",
};

export default function PipelineTrack({ status }: { status: Status }) {
  if (status === "rejected") {
    return (
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rust shrink-0" />
        <span className="text-xs font-mono text-rust">closed — rejected</span>
      </div>
    );
  }

  const currentIndex = PIPELINE_STAGES.indexOf(status);

  return (
    <div className="flex items-center gap-1.5" aria-label={`Pipeline status: ${STATUS_LABEL[status]}`}>
      {PIPELINE_STAGES.map((stage, i) => {
        const reached = i <= currentIndex;
        const isCurrent = i === currentIndex;
        return (
          <div key={stage} className="flex items-center gap-1.5">
            <span
              title={STATUS_LABEL[stage]}
              className={`h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
                reached ? STATUS_DOT[status] : "bg-ink-line"
              } ${isCurrent ? "ring-2 ring-offset-2 ring-offset-ink-raised ring-amber/50" : ""}`}
            />
            {i < PIPELINE_STAGES.length - 1 && (
              <span
                className={`h-px w-4 sm:w-6 ${reached ? "bg-ink-line" : "bg-ink-line"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
