import { BriefcaseBusiness, Clock3, MapPin, Wallet } from "lucide-react";
import type { Job } from "@/lib/jobs";

export function JobMeta({ job, showBudget = false }: { job: Job; showBudget?: boolean }) {
  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
      <div className="inline-flex items-center gap-1.5">
        <dt className="sr-only">Location</dt>
        <MapPin aria-hidden="true" size={15} />
        <dd>{job.location}</dd>
      </div>
      <div className="inline-flex items-center gap-1.5">
        <dt className="sr-only">Type</dt>
        <BriefcaseBusiness aria-hidden="true" size={15} />
        <dd>{job.type}</dd>
      </div>
      <div className="inline-flex items-center gap-1.5">
        <dt className="sr-only">Experience</dt>
        <Clock3 aria-hidden="true" size={15} />
        <dd>{job.experience}</dd>
      </div>
      {showBudget && job.budget ? (
        <div className="inline-flex items-center gap-1.5">
          <dt className="sr-only">Budget</dt>
          <Wallet aria-hidden="true" size={15} />
          <dd>{job.budget}</dd>
        </div>
      ) : null}
    </dl>
  );
}

export function ExampleBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-accent-ink/30 bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-accent-ink uppercase">
      Example listing
    </span>
  );
}
