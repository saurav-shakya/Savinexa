import raw from "@/data/jobs.json";

export type Job = {
  id: string;
  title: string;
  location: string;
  experience: string;
  type: string;
  budget: string;
  description: string;
  postedAt: string; // ISO date, e.g. 2026-12-08
  example?: boolean;
};

const jobs: Job[] = (raw as Job[])
  .slice()
  .sort((a, b) => Date.parse(b.postedAt) - Date.parse(a.postedAt));

export function getJobs(): Job[] {
  return jobs;
}

export function getLatestJobs(n = 3): Job[] {
  return jobs.slice(0, n);
}

// Fixed locale and time zone so server and client render the same string.
export function formatPosted(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
