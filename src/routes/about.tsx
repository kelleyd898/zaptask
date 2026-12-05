import { createFileRoute } from "@tanstack/react-router";
import { Target, Eye, Workflow, BadgeCheck, Store, UserRoundCheck } from "lucide-react";
import { pageHead } from "@/lib/seo";
import { PageHero, ConsultationCTA } from "@/components/site/layout";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      path: "/about",
      title: "About Zaptask LLC — Owner-Operated Creative Studio",
      description: "Learn about Zaptask LLC, an owner-operated creative studio serving small businesses across the United States and Canada.",
    }),
  component: About,
});

const blocks = [
  { icon: Target, title: "Our Mission", text: "To help small businesses solve real operational challenges stand out with considered brand, graphic and web design, plus clear guidance along the way." },
  { icon: Eye, title: "Our Vision", text: "To be the creative partner small businesses across the United States and Canada rely on, known for clarity, craftsmanship and reliability." },
  { icon: Store, title: "Who We Serve", text: "We are currently working with small businesses — local shops, service providers and growing teams that need a strong brand and online presence without a large agency overhead." },
  { icon: UserRoundCheck, title: "Owner-Operated", text: "Zaptask LLC is a single-member business managed by its owner. There is no account manager or hand-off: the person you speak with is the person doing the work." },
  { icon: Workflow, title: "Our Working Approach", text: "We listen first, define scope carefully, build in reviewable stages and keep you informed at every step. Decisions are explained in plain language." },
  { icon: BadgeCheck, title: "Quality and Reliability", text: "We prioritize production-ready files, accessible builds and clear guidelines so that what we deliver stays usable long after handover." },
];

function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Built to make work that gets noticed.">
        Zaptask LLC is an owner-operated creative studio working with small businesses. The work is crafted, but never art for art's sake — every identity, layout and build exists to make your business clearer, sharper and easier to choose.
      </PageHero>
      <section className="container-page grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <h2 className="text-3xl font-semibold md:col-span-4 md:text-4xl">Who We Are</h2>
        <div className="space-y-5 text-lg text-muted-foreground md:col-span-8">
          <p>We work with small businesses to understand their requirements and deliver solutions aligned with their operational and technical goals.</p>
          <p>Our work spans brand identity, graphic design, web design and creative technology — always grounded in what your business actually needs.</p>
        </div>
      </section>
      <section className="border-t border-border bg-card">
        <div className="container-page grid gap-6 py-20 md:grid-cols-2 md:py-28">
          {blocks.map((b) => (
            <article key={b.title} className="rounded-2xl border border-border bg-background p-8">
              <b.icon className="size-6 text-brand" />
              <h2 className="mt-6 text-2xl font-semibold">{b.title}</h2>
              <p className="mt-3 text-muted-foreground">{b.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
