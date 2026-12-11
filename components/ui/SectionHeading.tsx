import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({ eyebrow, title, intro, id, align = "left", dark = false }: Props) {
  const center = align === "center";
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase ${
          dark ? "text-accent" : "text-accent-ink"
        }`}
      >
        <span aria-hidden="true" className={`h-px w-6 ${dark ? "bg-accent" : "bg-accent-ink"}`} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`text-3xl leading-[1.1] font-medium tracking-tight text-balance sm:text-4xl ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-white/80" : "text-muted"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
