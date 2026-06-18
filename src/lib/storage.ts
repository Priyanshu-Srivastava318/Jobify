import { Application } from "./types";

const STORAGE_KEY = "jobtrackr:applications:v1";

export function loadApplications(): Application[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Application[];
  } catch {
    return [];
  }
}

export function saveApplications(apps: Application[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  } catch {
    // localStorage may be unavailable (private mode, quota) — fail silently,
    // the in-memory state still works for the current session.
  }
}

export function makeId(): string {
  return `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
