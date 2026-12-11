import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="on-dark bg-navy-950 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            Talent → Strategy → Right People → Business Growth
          </p>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {site.phones.map((p) => (
              <li key={p.e164}>
                <a className="hover:text-white" href={`tel:${p.e164}`}>
                  {p.display}
                </a>
              </li>
            ))}
            <li>
              <a className="break-all hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">Elsewhere</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a className="hover:text-white" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <Link className="hover:text-white" href="/jobs">
                Open roles
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} SaviNexa · Talent &amp; Hiring Solutions</p>
          <p>Concept redesign by Saurav Singh, not the official SaviNexa site.</p>
        </div>
      </div>
    </footer>
  );
}
