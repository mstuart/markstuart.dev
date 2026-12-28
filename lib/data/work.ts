import type { WorkEntry } from "@/lib/types";

// Summaries trace to lib/data/resume.ts (the authoritative role history) and
// are written to complement, not repeat, the homepage hero copy.
export const work: WorkEntry[] = [
  {
    company: "OpenAI",
    role: "Member of Technical Staff",
    period: "Aug 2026 to now",
    summary:
      "Build the APIs and developer tools that power OpenAI's frontier intelligence — including the Agents SDK and Codex SDK behind agent harnesses for companies and developers worldwide.",
  },
  {
    company: "Rocket",
    role: "Distinguished Engineer",
    period: "May 2025 to Aug 2026",
    summary:
      "Architected Rocket’s federated GraphQL platform, which powers every key Web, Mobile, and AI assistant experience, and enabled the integration of Mr. Cooper into Rocket.",
  },
  {
    company: "eBay",
    role: "Distinguished Engineer",
    period: "Oct 2022 to May 2025",
    summary:
      "Led technical strategy for eBay Live, a live auction video streaming platform, and scaled CI/CD across eBay’s applications and platforms.",
  },
  {
    company: "PayPal",
    role: "Sr. Principal Engineer",
    period: "Nov 2013 to Sep 2022",
    summary:
      "Led Checkout Web, PayPal SDKs, and Web Platform; drove GraphQL adoption company-wide and led a large engineering organization.",
  },
];
