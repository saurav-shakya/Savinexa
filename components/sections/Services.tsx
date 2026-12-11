import { CalendarClock, Crown, GraduationCap, ShieldCheck, UserCheck, Workflow } from "lucide-react";
import { services } from "@/lib/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { EnquiryLink } from "../ui/EnquiryLink";

const icons = {
  permanent: UserCheck,
  contract: CalendarClock,
  executive: Crown,
  rpo: Workflow,
  consulting: ShieldCheck,
  training: GraduationCap,
} as const;

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading id="services-title" eyebrow="What we offer" title="Core services" />
          </Reveal>
          <Reveal className="hidden md:block">
            <EnquiryLink mode="hiring" variant="secondary">
              Discuss a requirement
            </EnquiryLink>
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.key];
            return (
              <Reveal as="li" key={s.key} delay={(i % 3) * 80} className="group bg-white p-7 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  <Icon aria-hidden="true" size={22} strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-8 md:hidden">
          <EnquiryLink mode="hiring" variant="secondary" className="w-full">
            Discuss a requirement
          </EnquiryLink>
        </div>
      </div>
    </section>
  );
}
