"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "../BrandIcons";
import { ENQUIRY_EVENT, type EnquiryDetail } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { EnquiryForm } from "../EnquiryForm";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Contact() {
  const [detail, setDetail] = useState<EnquiryDetail & { n: number }>({ mode: "hiring", n: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<EnquiryDetail>).detail;
      setDetail((prev) => ({ ...d, n: prev.n + 1 }));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      sectionRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", "#contact");
      // Focus the first field once the remounted form is in the DOM.
      window.setTimeout(() => {
        sectionRef.current?.querySelector<HTMLInputElement>("form input[name='name']")?.focus({ preventScroll: true });
      }, reduce ? 50 : 500);
    };
    window.addEventListener(ENQUIRY_EVENT, onOpen);
    return () => window.removeEventListener(ENQUIRY_EVENT, onOpen);
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
      className="border-t border-line bg-paper py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow="Let's build your team together"
            title="Talent, strategically delivered."
            intro="Tell us what you're hiring for, or share your profile if you're looking for your next role."
          />
          <ul className="mt-10 space-y-4">
            {site.phones.map((p) => (
              <li key={p.e164}>
                <a href={`tel:${p.e164}`} className="group inline-flex items-center gap-3 text-lg font-medium text-navy">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white">
                    <Phone aria-hidden="true" size={17} />
                  </span>
                  <span className="group-hover:underline group-hover:underline-offset-4">{p.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-3 text-lg font-medium break-all text-navy">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white">
                  <Mail aria-hidden="true" size={17} />
                </span>
                <span className="group-hover:underline group-hover:underline-offset-4">{site.email}</span>
              </a>
            </li>
          </ul>
          <div className="mt-8 flex gap-3">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white hover:bg-navy-800"
            >
              <LinkedinIcon />
              <span className="sr-only">SaviNexa on LinkedIn (opens in a new tab)</span>
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white hover:bg-navy-800"
            >
              <InstagramIcon />
              <span className="sr-only">SaviNexa on Instagram (opens in a new tab)</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="rounded-3xl border border-line bg-white p-6 shadow-[0_10px_40px_rgb(30_39_97/0.06)] sm:p-8">
          <EnquiryForm key={detail.n} initialMode={detail.mode} initialRole={detail.role} />
        </Reveal>
      </div>
    </section>
  );
}
