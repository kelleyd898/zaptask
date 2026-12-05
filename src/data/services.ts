import { Fingerprint, PenTool, MonitorSmartphone, Sparkles, type LucideIcon } from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  icon: LucideIcon;
  /** Short, punchy line used on cards. */
  tagline: string;
  /** How the work is engaged. */
  engagement: string;
  summary: string;
  covers: string[];
  benefits: string[];
  cta: string;
}

export const services: Service[] = [
  {
    slug: "brand-identity",
    title: "Brand Identity",
    icon: Fingerprint,
    tagline: "A brand people recognise at a glance.",
    engagement: "Project-based",
    summary: "Logo, colour and type brought together into one identity your business can use everywhere.",
    covers: ["Logo systems and marks", "Colour and typography", "Brand guidelines", "Rebrands and refreshes"],
    benefits: ["Instant recognition", "A consistent look on every surface", "Clear rules anyone can follow"],
    cta: "Start a brand project",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    icon: PenTool,
    tagline: "Design that makes the work look considered.",
    engagement: "Project & retainer",
    summary: "Print, packaging, editorial and campaign design that is ready to send to a printer or post online.",
    covers: ["Print and packaging", "Editorial and report layouts", "Pitch decks", "Campaign and social templates"],
    benefits: ["Material that looks professional", "Files a printer can run", "Templates your team can reuse"],
    cta: "Request design work",
  },
  {
    slug: "web-design",
    title: "Web Design",
    icon: MonitorSmartphone,
    tagline: "Sites that look like the brand and work like a tool.",
    engagement: "Project-based",
    summary: "Brand-first websites and landing pages, designed and built to be fast, accessible and easy to run.",
    covers: ["Marketing websites", "Campaign landing pages", "Mobile-first builds", "Contact form setup"],
    benefits: ["A credible online presence", "Pages built to convert", "A site you can keep up to date"],
    cta: "Plan your website",
  },
  {
    slug: "creative-technology",
    title: "Creative Technology",
    icon: Sparkles,
    tagline: "The bit that makes people stop scrolling.",
    engagement: "Project-based",
    summary: "Motion, interactive pieces and generative visuals that give a brand something memorable on screen.",
    covers: ["Motion and animation", "Interactive experiences", "Generative visuals", "Art direction"],
    benefits: ["Attention where it matters", "A distinctive on-screen presence", "Work that feels current"],
    cta: "Talk creative tech",
  },
];
