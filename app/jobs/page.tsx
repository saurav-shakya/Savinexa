import type { Metadata } from "next";
import { JobsBoard } from "@/components/JobsBoard";
import { getJobs } from "@/lib/jobs";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Open roles",
  description: "Current roles SaviNexa Talent Solution is hiring for. Filter by location and type, apply in a minute.",
  alternates: { canonical: "/jobs" },
};

export default function JobsPage() {
  const jobs = getJobs();
  return (
    <div className="relative">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-80" />
      <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
        <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-accent-ink" />
          For talent
        </p>
        <h1 className="mt-3 text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl">Open roles</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Looking for your next opportunity? Apply to a role below, or share your profile with our talent team.
        </p>
        <div className="mt-10">
          <JobsBoard jobs={jobs} baseUrl={siteUrl()} />
        </div>
      </div>
    </div>
  );
}
