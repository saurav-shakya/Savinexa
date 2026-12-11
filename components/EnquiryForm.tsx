"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, FileText, Loader2 } from "lucide-react";
import type { EnquiryMode } from "@/lib/enquiry";
import { buttonClass } from "./ui/Button";

export const MAX_RESUME_BYTES = 4 * 1024 * 1024; // stays under Vercel's 4.5 MB body limit

type Status = { state: "idle" | "sending" | "success" | "error"; message?: string };

type Props = {
  initialMode?: EnquiryMode;
  initialRole?: string;
  /** Hide the hiring/candidate toggle (e.g. the Apply dialog on /jobs). */
  lockMode?: boolean;
  autoFocus?: boolean;
};

const inputClass =
  "block w-full rounded-xl border border-[#c9cce0] bg-white px-4 py-3 text-[15px] text-ink placeholder:text-[#6b7090] transition-colors hover:border-navy/50 focus:border-navy focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-navy";

function Field({
  id,
  label,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm({ initialMode = "hiring", initialRole = "", lockMode = false, autoFocus = false }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [mode, setMode] = useState<EnquiryMode>(initialMode);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [fileName, setFileName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const hiring = mode === "hiring";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("mode", mode);

    if (!hiring) {
      const file = data.get("resume");
      if (!(file instanceof File) || file.size === 0) {
        setStatus({ state: "error", message: "Please attach your resume as a PDF." });
        return;
      }
      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
        setStatus({ state: "error", message: "Your resume needs to be a PDF file." });
        return;
      }
      if (file.size > MAX_RESUME_BYTES) {
        setStatus({ state: "error", message: "Your resume is larger than 4 MB. Please upload a smaller PDF." });
        return;
      }
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: data });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      form.reset();
      setFileName("");
      setStatus({
        state: "success",
        message: hiring
          ? "Thank you. The SaviNexa team will be in touch to understand your hiring needs."
          : "Thank you. Your profile has reached the SaviNexa talent team.",
      });
    } catch (err) {
      setStatus({
        state: "error",
        message: err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-navy-50 p-8 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto text-navy" size={36} />
        <p className="mt-4 font-serif text-2xl text-navy">Message sent</p>
        <p className="mx-auto mt-2 max-w-sm text-muted">{status.message}</p>
        <button
          type="button"
          className={buttonClass("secondary", "mt-6")}
          onClick={() => setStatus({ state: "idle" })}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate={false} className="space-y-5" aria-describedby={id("status")}>
      {!lockMode && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-navy">I&rsquo;m…</legend>
          <div className="grid grid-cols-2 gap-1 rounded-full border border-line bg-navy-50 p-1">
            {(
              [
                ["hiring", "I'm hiring"],
                ["candidate", "I'm a candidate"],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="relative flex min-h-11 cursor-pointer items-center justify-center rounded-full px-3 text-sm font-semibold text-muted transition-colors has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy"
              >
                <input
                  type="radio"
                  name="mode-toggle"
                  value={value}
                  checked={mode === value}
                  onChange={() => {
                    setMode(value);
                    setStatus({ state: "idle" });
                  }}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Full name">
          <input
            id={id("name")}
            name="name"
            required
            autoComplete="name"
            maxLength={120}
            autoFocus={autoFocus}
            className={inputClass}
          />
        </Field>

        {hiring ? (
          <Field id={id("company")} label="Company">
            <input id={id("company")} name="company" required autoComplete="organization" maxLength={160} className={inputClass} />
          </Field>
        ) : (
          <Field id={id("roleWanted")} label="Role you're looking for">
            <input
              id={id("roleWanted")}
              name="role"
              required
              maxLength={160}
              defaultValue={initialRole}
              className={inputClass}
            />
          </Field>
        )}

        {hiring && (
          <>
            <Field id={id("role")} label="Role to hire for">
              <input id={id("role")} name="role" required maxLength={160} defaultValue={initialRole} className={inputClass} />
            </Field>
            <Field id={id("openings")} label="Number of openings">
              <input
                id={id("openings")}
                name="openings"
                type="number"
                inputMode="numeric"
                min={1}
                max={10000}
                required
                className={inputClass}
              />
            </Field>
          </>
        )}

        <Field id={id("email")} label="Email">
          <input id={id("email")} name="email" type="email" required autoComplete="email" maxLength={200} className={inputClass} />
        </Field>
        <Field id={id("phone")} label="Phone">
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+()\-\s]{7,20}"
            title="Digits, spaces, +, - and brackets only"
            className={inputClass}
          />
        </Field>

        {hiring ? (
          <Field id={id("message")} label="Tell us about the requirement" className="sm:col-span-2">
            <textarea id={id("message")} name="message" rows={4} maxLength={4000} className={`${inputClass} resize-y`} />
          </Field>
        ) : (
          <Field id={id("resume")} label="Resume (PDF, up to 4 MB)" className="sm:col-span-2">
            <div className="relative">
              <input
                id={id("resume")}
                name="resume"
                type="file"
                accept="application/pdf,.pdf"
                required
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
              <div className="flex min-h-14 items-center gap-3 rounded-xl border border-dashed border-[#9ea3c4] bg-paper px-4 py-3 text-sm text-muted peer-hover:border-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                <FileText aria-hidden="true" size={20} className="shrink-0 text-navy" />
                <span className="truncate">{fileName || "Choose a PDF or drop it here"}</span>
              </div>
            </div>
          </Field>
        )}
      </div>

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">Your details are only used to respond to this enquiry.</p>
        <button type="submit" disabled={status.state === "sending"} className={buttonClass("primary", "sm:min-w-52")}>
          {status.state === "sending" ? (
            <>
              <Loader2 aria-hidden="true" size={18} className="animate-spin motion-reduce:animate-none" /> Sending…
            </>
          ) : hiring ? (
            "Start the conversation"
          ) : (
            "Share my profile"
          )}
        </button>
      </div>

      <p id={id("status")} role="alert" aria-live="assertive" className="min-h-5 text-sm font-medium text-[#a1261d]">
        {status.state === "error" ? status.message : ""}
      </p>
    </form>
  );
}
