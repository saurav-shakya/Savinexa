import { Clock3, FileStack, Shuffle, TrendingUp } from "lucide-react";
import { problems } from "@/lib/content";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const icons = [Clock3, Shuffle, FileStack, TrendingUp];

export function Problem() {
  return (
    <section aria-labelledby="problem-title" className="border-y border-line bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="problem-title"
            eyebrow="The challenge"
            title="Hiring the right person, fast, is getting harder."
          />
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={p.title} delay={i * 80} className="rounded-2xl border border-line bg-white p-6">
                <Icon aria-hidden="true" size={22} className="text-accent-ink" strokeWidth={1.75} />
                <h3 className="mt-5 text-xl leading-snug font-medium">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
