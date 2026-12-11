import { ArrowRight } from "lucide-react";
import { EnquiryLink } from "../ui/EnquiryLink";
import { LinkButton } from "../ui/Button";
import { FlowDiagram } from "./FlowDiagram";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent-soft blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-24 sm:pb-24 lg:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-navy uppercase">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          Recruitment &amp; talent acquisition
        </p>
        <h1
          id="hero-title"
          className="mt-6 max-w-4xl text-[2.6rem] leading-[1.02] font-medium tracking-[-0.02em] text-balance sm:text-6xl lg:text-7xl"
        >
          The right people move business{" "}
          <span className="relative whitespace-nowrap italic">
            forward.
            <svg
              aria-hidden="true"
              viewBox="0 0 220 12"
              preserveAspectRatio="none"
              className="absolute -bottom-1 left-0 h-2.5 w-full text-accent sm:-bottom-2 sm:h-3"
            >
              <path d="M2 8.5C55 3 140 2 218 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          Build a team that&rsquo;s ready for what&rsquo;s next. SaviNexa brings a thoughtful, structured approach to
          finding the people your business needs to grow.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <EnquiryLink mode="hiring">
            Start a hiring conversation <ArrowRight aria-hidden="true" size={18} />
          </EnquiryLink>
          <LinkButton href="/jobs" variant="secondary">
            Looking for a job?
          </LinkButton>
        </div>

        <div className="mt-16 sm:mt-20">
          <FlowDiagram />
        </div>
      </div>
    </section>
  );
}
