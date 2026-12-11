import Link from "next/link";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="SaviNexa Talent Solution, home">
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32" className="shrink-0">
        <rect width="32" height="32" rx="8" fill={dark ? "#fff" : "#1e2761"} />
        <path d="M9 21.5 15 10.5l3.5 6.4L21 13l2 3.5" fill="none" stroke="#f5a524" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-none">
        <span className={`block font-serif text-[19px] font-semibold tracking-tight ${dark ? "text-white" : "text-navy"}`}>
          SaviNexa
        </span>
        <span className={`mt-1 block text-[10px] font-medium tracking-[0.16em] uppercase ${dark ? "text-white/70" : "text-muted"}`}>
          Talent Solution
        </span>
      </span>
    </Link>
  );
}
