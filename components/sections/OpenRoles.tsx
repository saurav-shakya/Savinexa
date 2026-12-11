import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatPosted, getLatestJobs } from "@/lib/jobs";
import { ExampleBadge, JobMeta } from "../JobMeta";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { EnquiryLink } from "../ui/EnquiryLink";
import { LinkButton } from "../ui/Button";

export function OpenRoles() {
  const jobs = getLatestJobs(3);

  return (
    <section id="roles" aria-labelledby="roles-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              id="roles-title"
              eyebrow="For talent"
              title="Your next move starts with a conversation."
              intro="Current mandates we're hiring for. Don't see the right fit? Share your profile anyway."
            />
          </Reveal>
          <Reveal>
            <LinkButton href="/jobs" variant="secondary">
              View all roles <ArrowRight aria-hidden="true" size={18} />
            </LinkButton>
          </Reveal>
        </div>

        {jobs.length === 0 ? (
          <p className="mt-12 rounded-2xl border border-dashed border-line p-8 text-center text-muted">
            No roles are listed right now.{" "}
            <EnquiryLink mode="candidate" plain className="font-semibold text-navy underline underline-offset-4">
              Share your profile
            </EnquiryLink>{" "}
            and we&rsquo;ll reach out when something fits.
          </p>
        ) : (
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {jobs.map((job, i) => (
              <Reveal
                as="li"
                key={job.id}
                delay={i * 80}
                className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_8px_30px_rgb(30_39_97/0.08)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-muted">
                    Posted <time dateTime={job.postedAt}>{formatPosted(job.postedAt)}</time>
                  </p>
                  {job.example ? <ExampleBadge /> : null}
                </div>
                <h3 className="mt-4 text-xl leading-snug font-medium">
                  <Link href={`/jobs#${job.id}`} className="hover:underline hover:underline-offset-4">
                    {job.title}
                  </Link>
                </h3>
                <div className="mt-3">
                  <JobMeta job={job} />
                </div>
                <div className="mt-auto pt-6">
                  <EnquiryLink mode="candidate" role={job.title} variant="secondary" className="w-full min-h-11">
                    Apply<span className="sr-only"> for {job.title}</span>
                  </EnquiryLink>
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
