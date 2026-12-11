"use client";

import { useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { formatPosted, type Job } from "@/lib/jobs";
import { EnquiryForm } from "./EnquiryForm";
import { ExampleBadge, JobMeta } from "./JobMeta";
import { buttonClass } from "./ui/Button";

const ALL = "all";

const selectClass =
  "block w-full appearance-none rounded-xl border border-[#c9cce0] bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1.5l5 5 5-5%22 fill=%22none%22 stroke=%22%231e2761%22 stroke-width=%221.6%22/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat py-3 pr-10 pl-4 text-[15px] text-ink hover:border-navy/50";

function whatsappHref(job: Job, baseUrl: string) {
  const text = `${job.title} · ${job.location} · ${job.type} · ${job.experience}\nApply via SaviNexa: ${baseUrl}/jobs#${job.id}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function JobsBoard({ jobs, baseUrl }: { jobs: Job[]; baseUrl: string }) {
  const [location, setLocation] = useState(ALL);
  const [type, setType] = useState(ALL);
  const [applyFor, setApplyFor] = useState<Job | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const locations = useMemo(() => [...new Set(jobs.map((j) => j.location))].sort(), [jobs]);
  const types = useMemo(() => [...new Set(jobs.map((j) => j.type))].sort(), [jobs]);
  const filtered = jobs.filter((j) => (location === ALL || j.location === location) && (type === ALL || j.type === type));

  function openApply(job: Job) {
    setApplyFor(job);
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div className="grid gap-4 rounded-2xl border border-line bg-paper p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-5">
        <div>
          <label htmlFor="filter-location" className="mb-1.5 block text-sm font-medium text-navy">
            Location
          </label>
          <select id="filter-location" value={location} onChange={(e) => setLocation(e.target.value)} className={selectClass}>
            <option value={ALL}>All locations</option>
            {locations.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filter-type" className="mb-1.5 block text-sm font-medium text-navy">
            Type
          </label>
          <select id="filter-type" value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
            <option value={ALL}>All types</option>
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => {
            setLocation(ALL);
            setType(ALL);
          }}
          disabled={location === ALL && type === ALL}
          className="min-h-12 rounded-full px-4 text-sm font-semibold text-navy underline-offset-4 hover:underline disabled:text-muted disabled:no-underline"
        >
          Clear filters
        </button>
      </div>

      <p aria-live="polite" className="mt-6 text-sm text-muted">
        Showing {filtered.length} of {jobs.length} {jobs.length === 1 ? "role" : "roles"}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-line p-8 text-center text-muted">
          No roles match these filters.
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {filtered.map((job) => (
            <li key={job.id}>
              <article
                id={job.id}
                aria-labelledby={`${job.id}-title`}
                className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 target:border-accent target:ring-2 target:ring-accent/40 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  {job.example ? <ExampleBadge /> : null}
                  <p className="text-xs text-muted">
                    Posted <time dateTime={job.postedAt}>{formatPosted(job.postedAt)}</time>
                  </p>
                </div>
                <h2 id={`${job.id}-title`} className="mt-3 text-2xl leading-snug font-medium">
                  {job.title}
                </h2>
                <div className="mt-3">
                  <JobMeta job={job} showBudget />
                </div>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted">{job.description}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => openApply(job)} className={buttonClass("primary")}>
                    Apply<span className="sr-only"> for {job.title}</span>
                  </button>
                  <a
                    href={whatsappHref(job, baseUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("secondary")}
                  >
                    Share on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="apply-title"
        onClose={() => setApplyFor(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto w-[calc(100%-1.5rem)] max-w-2xl rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-transparent"
      >
        <div className="max-h-[90dvh] overflow-y-auto p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase">Apply</p>
              <h2 id="apply-title" className="mt-1 text-2xl leading-snug font-medium">
                {applyFor?.title ?? "Share your profile"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-navy hover:bg-navy-50"
            >
              <X aria-hidden="true" size={20} />
              <span className="sr-only">Close</span>
            </button>
          </div>
          {applyFor ? (
            <EnquiryForm key={applyFor.id} initialMode="candidate" initialRole={applyFor.title} lockMode autoFocus />
          ) : null}
        </div>
      </dialog>
    </>
  );
}
