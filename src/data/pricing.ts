/** Monthly design plans, in USD. Prices are confirmed by the owner. */
export interface Plan {
  name: string;
  line: string;
  price: number;
  popular?: boolean;
  features: string[];
}

export const plans: Plan[] = [
  {
    name: "Starter",
    line: "A sharp presence, launched fast.",
    price: 199,
    features: ["Responsive website (up to 5 pages)", "On-brand page design", "Logo refresh & basic brand kit", "Contact form setup", "Mobile-first build"],
  },
  {
    name: "Pro",
    line: "Our most popular studio plan.",
    price: 599,
    popular: true,
    features: ["Full brand identity system", "Custom website design & build", "Brand guidelines document", "Monthly design support hours", "Campaign & social templates"],
  },
  {
    name: "Enterprise",
    line: "A creative partner on call.",
    price: 1199,
    features: ["Priority access to the owner", "One point of contact for every request", "Brand, print, web & motion", "Interactive & creative-tech builds", "Print & packaging design"],
  },
];
