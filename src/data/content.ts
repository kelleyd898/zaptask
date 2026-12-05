import { Compass, Target, Wrench, Layers, Globe, UserRoundCheck, type LucideIcon } from "lucide-react";
import { site } from "@/config/site";

/** Scrolling strip under the home hero. */
export const marquee = [
  "Brand Identity",
  "Logo Systems",
  "Print & Packaging",
  "Editorial",
  "Web Design",
  "Motion",
  "Type & Colour",
  "Pitch Decks",
  "Interactive",
  "Generative",
  "Art Direction",
  "Creative Tech",
];

export const stats = [
  { value: "US & Canada", label: "Clients served across borders" },
  { value: "4 Disciplines", label: "Brand, graphic, web & creative tech" },
  { value: "USD", label: "Clear, itemized quotes" },
  { value: "Owner-Led", label: "Craft-first, production-ready work" },
];

export const reasons: Array<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: UserRoundCheck, title: "The Owner Does the Work", text: "No hand-offs and no account managers — the person you talk to is the person designing it." },
  { icon: Target, title: "Built for a Job", text: "Every piece is designed to do something: convert, explain, or get remembered." },
  { icon: Wrench, title: "Production-Ready Craft", text: "Files a printer can run and sites that can be maintained — no loose ends." },
  { icon: Layers, title: "Systems, Not One-Offs", text: "Guidelines, templates and components so the brand stays consistent after handover." },
  { icon: Globe, title: "Remote-Friendly Delivery", text: `Work delivered online for small businesses across the ${site.markets}.` },
  { icon: Compass, title: "One Point of Contact", text: "A single owner who keeps your project on time and on scope." },
];

export const steps = [
  { n: "01", title: "Discovery & Quote", text: "We learn your goals, audience and scope, then send a clear, fixed quote in USD — free, with no obligation." },
  { n: "02", title: "Concepts", text: "A small set of considered directions — each with the thinking behind it. You pick the route we develop." },
  { n: "03", title: "Refine & Build", text: "The chosen direction becomes the full system, artwork or build — with check-ins and approvals throughout." },
  { n: "04", title: "Deliver & Support", text: "Final files or a live site — handed over properly, with everything you need to use it." },
];

export const promises = [
  { title: "Owner-level craft", text: "Your project is handled by the owner from first call to launch — never passed down the line." },
  { title: "Design with a job to do", text: "Every identity, page and asset is built to convert, explain or get remembered." },
  { title: "Systems that last", text: "Guidelines and templates keep the brand consistent long after handover." },
  { title: "Clear, on-time delivery", text: "Plain updates, an agreed scope and a schedule you can plan around." },
];

export const faqs = [
  {
    q: "What services do you offer?",
    a: "Four disciplines: brand identity, graphic design, web design and creative technology — from the logo on the business card to the motion on the screen.",
  },
  {
    q: "Where are you located and who do you work with?",
    a: `Zaptask LLC is based at ${site.address}. We currently work with small businesses across the ${site.markets}, and everything is delivered remotely.`,
  },
  {
    q: "Who will actually work on my project?",
    a: "The owner. Zaptask LLC is a single-member business managed by its owner, so the person you speak with is the person doing the work.",
  },
  {
    q: "How do projects start?",
    a: "Send a message or book a consultation. We talk through your goals and scope, then you receive a clear, itemized quote. Work begins once you approve it.",
  },
  {
    q: "What are typical project timelines?",
    a: "It depends on the scope. A logo refresh is far quicker than a full identity and website, so every quote comes with a timeline for that specific project.",
  },
  {
    q: "How much does it cost?",
    a: "Monthly design plans are Starter at $199, Pro at $599 and Enterprise at $1199 per month, in USD. One-off projects get a custom, itemized quote after a free consultation.",
  },
  {
    q: "Do you offer ongoing design support?",
    a: "Yes. The monthly plans cover ongoing work, and the Pro plan includes monthly design support hours.",
  },
  {
    q: "What is your refund policy?",
    a: "Deposits, cancellations and refunds are explained in full on our Refund Policy page, linked in the footer.",
  },
];
