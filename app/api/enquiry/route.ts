import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+()\-\s]{7,20}$/;

function text(form: FormData, key: string, max = 200): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function bad(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

function table(rows: [string, string][]): string {
  const body = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#4a5074;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#12173a;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<table style="font-family:Inter,Arial,sans-serif;font-size:14px;border-collapse:collapse">${body}</table>`;
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.TO_EMAIL;
  if (!apiKey || !to) {
    return bad("The enquiry form isn't connected yet. Please email or call us directly.", 503);
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return bad("We couldn't read that submission. Please try again.");
  }

  // Honeypot: pretend success so bots don't retry.
  if (text(form, "website")) return NextResponse.json({ ok: true });

  const mode = text(form, "mode") === "candidate" ? "candidate" : "hiring";
  const name = text(form, "name", 120);
  const email = text(form, "email", 200);
  const phone = text(form, "phone", 20);
  const role = text(form, "role", 160);

  if (!name) return bad("Please add your name.");
  if (!EMAIL_RE.test(email)) return bad("Please add a valid email address.");
  if (!PHONE_RE.test(phone)) return bad("Please add a valid phone number.");
  if (!role) return bad(mode === "hiring" ? "Please add the role you're hiring for." : "Please add the role you're looking for.");

  const resend = new Resend(apiKey);
  const from = process.env.FROM_EMAIL || "SaviNexa Website <onboarding@resend.dev>";

  try {
    if (mode === "hiring") {
      const company = text(form, "company", 160);
      const openings = text(form, "openings", 6);
      const message = text(form, "message", 4000);
      if (!company) return bad("Please add your company name.");
      const n = Number(openings);
      if (!Number.isInteger(n) || n < 1) return bad("Please add the number of openings.");

      const { error } = await resend.emails.send({
        from,
        to: [to],
        replyTo: email,
        subject: `Hiring enquiry: ${role} at ${company} (${n})`,
        html: `<h2 style="font-family:Georgia,serif;color:#1e2761">New hiring enquiry</h2>${table([
          ["Name", name],
          ["Company", company],
          ["Role", role],
          ["Openings", String(n)],
          ["Email", email],
          ["Phone", phone],
          ["Message", message],
        ])}`,
      });
      if (error) throw new Error(error.message);
    } else {
      const file = form.get("resume");
      if (!(file instanceof File) || file.size === 0) return bad("Please attach your resume as a PDF.");
      if (file.size > MAX_RESUME_BYTES) return bad("Your resume is larger than 4 MB. Please upload a smaller PDF.");
      const buf = Buffer.from(await file.arrayBuffer());
      // Check the PDF magic bytes rather than trusting the browser's MIME type.
      if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") return bad("Your resume needs to be a PDF file.");

      const safeName = `${name.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-") || "candidate"}-resume.pdf`;
      const { error } = await resend.emails.send({
        from,
        to: [to],
        replyTo: email,
        subject: `Candidate profile: ${name} for ${role}`,
        html: `<h2 style="font-family:Georgia,serif;color:#1e2761">New candidate profile</h2>${table([
          ["Name", name],
          ["Role wanted", role],
          ["Email", email],
          ["Phone", phone],
        ])}<p style="font-family:Inter,Arial,sans-serif;font-size:13px;color:#4a5074">Resume attached.</p>`,
        attachments: [{ filename: safeName, content: buf }],
      });
      if (error) throw new Error(error.message);
    }
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return bad("We couldn't send your message just now. Please try again, or email us directly.", 502);
  }

  return NextResponse.json({ ok: true });
}
