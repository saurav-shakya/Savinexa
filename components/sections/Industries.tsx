"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { functions, industries } from "@/lib/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const tabs = [
  { key: "industries", label: "Industries", items: industries },
  { key: "functions", label: "Functions", items: functions },
] as const;

export function Industries() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (active - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="industries" aria-labelledby="industries-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="industries-title"
            eyebrow="Where we operate"
            title="Industries & functions we support"
          />
        </Reveal>

        <Reveal className="mt-10">
          <div role="tablist" aria-label="Browse by" className="inline-flex rounded-full border border-line bg-navy-50 p-1">
            {tabs.map((t, i) => (
              <button
                key={t.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`tab-${t.key}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`panel-${t.key}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
                className="min-h-11 rounded-full px-5 text-sm font-semibold text-muted transition-colors aria-selected:bg-navy aria-selected:text-white"
              >
                {t.label}
                <span className="ml-1.5 font-mono text-xs opacity-70">{t.items.length}</span>
              </button>
            ))}
          </div>

          {tabs.map((t, i) => (
            <div
              key={t.key}
              id={`panel-${t.key}`}
              role="tabpanel"
              aria-labelledby={`tab-${t.key}`}
              hidden={active !== i}
              tabIndex={0}
              className="mt-8"
            >
              <ul className="flex flex-wrap gap-2.5 sm:gap-3">
                {t.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-white px-4 py-2.5 text-[15px] font-medium text-navy transition-colors hover:border-navy/40"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
