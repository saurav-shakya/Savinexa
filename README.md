# SaviNexa Talent Solution: concept redesign

An unsolicited concept redesign of the SaviNexa website. **Not the official site.** Every page ships
`<meta name="robots" content="noindex">` and an `X-Robots-Tag: noindex` header.

Next.js (App Router) · Tailwind CSS v4 · TypeScript · Resend.

## Run locally

```bash
npm install
cp .env.example .env.local   # add RESEND_API_KEY and TO_EMAIL
npm run dev                  # http://localhost:3000
```

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Sends enquiry emails via Resend. |
| `TO_EMAIL` | yes | Inbox that receives hiring enquiries and candidate profiles. |
| `FROM_EMAIL` | no | Sender. Defaults to `onboarding@resend.dev`, which Resend only lets you send to your own account email. Verify a domain in Resend to send anywhere else. |
| `NEXT_PUBLIC_SITE_URL` | no | Public URL for OG and canonical tags and job share links. Falls back to the Vercel URL. |

Without `RESEND_API_KEY`/`TO_EMAIL` the form shows a friendly "not connected yet" message.

## Editing content

- **Copy:** `lib/content.ts` (taken and trimmed from the original site; nothing invented).
- **Contact details:** `lib/site.ts`.
- **Jobs:** `data/jobs.json`. Fields: `id`, `title`, `location`, `experience`, `type` (e.g. `Full-time`, `C2C`),
  `budget`, `description`, `postedAt` (ISO date), optional `example: true` (shows an "Example listing" badge).
  The two seeded jobs are examples, so replace them before sharing the site.

## Structure

```
app/
  page.tsx               landing page
  jobs/page.tsx          /jobs with location and type filters
  api/enquiry/route.ts   Resend route handler (hiring + candidate with PDF resume)
  opengraph-image.tsx    generated OG image
components/
  sections/              Hero, Problem, Services, Process, Industries, WhyUs, OpenRoles, Contact
  EnquiryForm.tsx        shared form (hiring / candidate toggle)
  JobsBoard.tsx          filters, Apply dialog, WhatsApp share
```

## Deploy

Import the repo in Vercel and add the env vars above. Resumes are capped at 4 MB to stay under Vercel's
4.5 MB request body limit.

Concept redesign by Saurav Singh, not the official SaviNexa site.
