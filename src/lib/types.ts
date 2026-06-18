export type Status = "applied" | "screening" | "interview" | "offer" | "rejected";

export interface Application {
  id: string;
  company: string;
  role: string;
  link: string;
  resumeVersion: string;
  status: Status;
  appliedOn: string; // ISO date
  notes: string;
  updatedAt: string; // ISO datetime
}

export const STATUS_ORDER: Status[] = [
  "applied",
  "screening",
  "interview",
  "offer",
  "rejected",
];

export const STATUS_LABEL: Record<Status, string> = {
  applied: "Applied",
  screening: "Screening",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
};

// Stage order used for the pipeline dots — rejected can happen at any point,
// so it's tracked separately rather than as a "final" stage on the line.
export const PIPELINE_STAGES: Status[] = [
  "applied",
  "screening",
  "interview",
  "offer",
];
