import { whyPoints } from "@/lib/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-dark relative overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading id="why-title" eyebrow="Why SaviNexa" title="A partner, not a vendor." dark />
        </Reveal>

        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {whyPoints.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 80} className="border-t border-white/15 pt-6">
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-2xl font-medium text-white">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{p.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-20 border-t border-white/15 pt-12">
          <blockquote className="max-w-3xl">
            <p className="font-serif text-3xl leading-tight font-light text-balance text-white italic sm:text-4xl">
              &ldquo;Every mandate is a business problem to solve, not a requisition to fill.&rdquo;
            </p>
            <footer className="mt-5 text-sm font-medium tracking-wide text-accent">Our commitment</footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
