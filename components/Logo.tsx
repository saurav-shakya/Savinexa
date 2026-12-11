import Image from "next/image";
import Link from "next/link";
import mark from "@/public/logo-mark.png";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="SaviNexa Talent & Hiring Solutions, home">
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          dark ? "bg-white" : "bg-white ring-1 ring-line"
        }`}
      >
        <Image src={mark} alt="" width={28} height={24} priority className="h-6 w-auto" />
      </span>
      <span className="leading-none">
        <span className={`block font-serif text-[19px] font-semibold tracking-tight ${dark ? "text-white" : "text-navy"}`}>
          SaviNexa
        </span>
        <span className={`mt-1 block text-[10px] font-medium tracking-[0.14em] uppercase ${dark ? "text-white/70" : "text-muted"}`}>
          Talent &amp; Hiring Solutions
        </span>
      </span>
    </Link>
  );
}
