export const site = {
  name: "SaviNexa Talent Solution",
  shortName: "SaviNexa",
  tagline: "Talent & Hiring Solutions",
  description:
    "Build a team that's ready for what's next. SaviNexa brings a thoughtful, structured approach to finding the people your business needs to grow.",
  email: "savinexatalent@gmail.com",
  phones: [
    { display: "74910 96101", e164: "+917491096101" },
    { display: "79039 83502", e164: "+917903983502" },
  ],
  whatsapp: "917903983502",
  linkedin: "https://www.linkedin.com/company/savinexa-talent-solution",
  instagram: "https://www.instagram.com/savinexa.talent",
  locality: "Noida",
  region: "Uttar Pradesh",
  country: "IN",
} as const;

export function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#industries", label: "Industries" },
  { href: "#why", label: "Why us" },
  { href: "#roles", label: "Open roles" },
  { href: "#contact", label: "Contact" },
] as const;
