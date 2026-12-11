import { processSteps } from "@/lib/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-y border-line bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="process-title"
            eyebrow="How we work"
            title="Our recruitment process"
            intro="A structured, five-step methodology applied to every mandate."
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {/* desktop connector */}
          <span aria-hidden="true" className="absolute top-5 right-[10%] left-[10%] hidden h-px bg-navy/20 lg:block" />
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i * 90}
              className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
            >
              {/* mobile connector */}
              {i < processSteps.length - 1 && (
                <span aria-hidden="true" className="absolute top-10 bottom-0 left-5 w-px bg-navy/20 lg:hidden" />
              )}
              <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy bg-white font-mono text-sm font-semibold text-navy">
                {i + 1}
              </span>
              <div className="pt-1.5 lg:mt-6 lg:pt-0">
                <h3 className="text-xl font-medium">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted lg:mx-auto lg:max-w-[16rem]">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
