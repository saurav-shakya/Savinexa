import { Fragment } from "react";
import { flowSteps } from "@/lib/content";

/** Talent -> Strategy -> Right People -> Business Growth, animated in CSS only. */
export function FlowDiagram() {
  return (
    <figure className="mx-auto w-full max-w-4xl">
      <figcaption className="sr-only">
        How SaviNexa works: Talent, then Strategy, then Right People, leading to Business Growth.
      </figcaption>
      <ol className="flex flex-col items-stretch md:flex-row md:items-center" aria-hidden="false">
        {flowSteps.map((step, i) => (
          <Fragment key={step}>
            <li
              className="flow-node relative flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-navy shadow-[0_1px_2px_rgb(30_39_97/0.04)] md:flex-1 md:flex-col md:items-start md:gap-1 md:px-5 md:py-4"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="font-mono text-[11px] tracking-widest opacity-70">0{i + 1}</span>
              <span className="font-serif text-lg leading-tight font-medium sm:text-xl">{step}</span>
            </li>
            {i < flowSteps.length - 1 && (
              <li
                aria-hidden="true"
                className="flow-line relative mx-auto h-6 w-px bg-line md:mx-0 md:h-px md:w-10 md:shrink-0 lg:w-14"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="absolute inset-0 origin-top bg-accent md:origin-left" />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </figure>
  );
}
