import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pageHead } from "@/lib/seo";
import { services } from "@/data/services";
import { faqs, marquee, promises, reasons, stats, steps } from "@/data/content";
import { site } from "@/config/site";
import { SectionHeading, ConsultationCTA } from "@/components/site/layout";
import { FaqList } from "@/components/site/faq-list";
import { PricingCards } from "@/components/site/pricing-cards";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "Zaptask LLC — Brand, Graphic & Web Design for Small Businesses",
      description:
        "Zaptask LLC is an owner-operated creative studio offering brand identity, graphic design, web design and creative technology for small businesses across the United States and Canada.",
    }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
        <div className="container-page relative py-24 md:py-36">
          <p className="eyebrow">Idx 01 — Creative studio · US &amp; Canada</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.03] md:text-7xl">
            We make brands <span className="text-brand">impossible to ignore.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Brand identity, graphic design, web and creative technology — for small businesses that would rather stand out than blend in.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/book" className={cn(buttonVariants({ size: "lg" }), "h-12 px-6")}>
              Start a project <ArrowRight className="size-4" />
            </Link>
            <Link to="/services" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 bg-card")}>
              See the services
            </Link>
          </div>
          <p className="mt-10 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Brand identity · Graphic design · Web design · Creative technology
          </p>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-ink py-4 text-ink-foreground" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 font-mono text-sm uppercase tracking-wider whitespace-nowrap">
              {m} <span className="text-brand-bright">◆</span>
            </span>
          ))}
        </div>
      </div>

      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="The studio"
          title="Built to make work that gets noticed"
          intro="An owner-operated creative studio working with small businesses and growing teams."
        />
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value} className="bg-card p-7">
              <dt className="text-2xl font-semibold">{s.value}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-page py-20 md:py-28">
          <SectionHeading
            eyebrow="What we do"
            title="Four disciplines. One studio."
            intro="From the mark on the business card to the motion on the screen — designed by one person, so it all matches."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.slug} to="/services" hash={s.slug} className="group flex flex-col bg-card p-7 transition-colors hover:bg-background">
                <s.icon className="size-5 text-brand" />
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.tagline}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">{s.engagement}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground opacity-60 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="size-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <Link to="/services" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}>View All Services</Link>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">Why Zaptask</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Design your business can actually use.</h2>
            <p className="mt-4 text-muted-foreground">
              The work is crafted, but it's never art for art's sake — every identity, layout and build exists to make your business clearer, sharper and easier to choose.
            </p>
            <p className="mt-4 text-muted-foreground">{site.focus.audienceLine}</p>
            <p className="mt-4 text-muted-foreground">{site.focus.ownerLine}</p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-1.5 text-base font-medium text-brand hover:underline">
              About Zaptask <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:col-span-7">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <span className="grid size-10 place-items-center rounded-lg bg-brand-soft text-brand"><r.icon className="size-5" /></span>
                <h3 className="mt-5 font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="container-page py-20 md:py-28">
          <SectionHeading
            eyebrow="The process"
            title="From brief to delivery in 4 steps"
            intro="A clear, collaborative engagement — you approve every stage."
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="border-t border-foreground/15 pt-6">
                <span className="font-mono text-sm text-brand">{s.n}</span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeading
          eyebrow="Why Zaptask"
          title="Why clients choose Zaptask"
          intro={`Hands-on craft, work built for a purpose, and clear delivery — across the ${site.markets}.`}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <div key={p.title} className="border-t border-foreground/15 pt-6">
              <Check className="size-5 text-brand" />
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
        <Link to="/book" className="mt-10 inline-flex items-center gap-1.5 text-base font-medium text-brand hover:underline">
          Be our next project <ArrowRight className="size-4" />
        </Link>
      </section>

      <section className="border-t border-border bg-secondary/60">
        <div className="container-page py-20 md:py-28">
          <SectionHeading eyebrow="Pricing" title="Plans for every stage" intro="Monthly design plans in USD — or a custom quote for one-off projects." />
          <div className="mt-12">
            <PricingCards />
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            All plans available in USD. Custom project quotes available on request.{" "}
            <Link to="/pricing" className="font-medium text-brand hover:underline">See plan details</Link>
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-card">
        <div className="container-page py-20 md:py-28">
          <div className="text-center">
            <p className="eyebrow">Got questions?</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Frequently Asked Questions</h2>
          </div>
          <div className="mt-12">
            <FaqList items={faqs.slice(0, 5)} />
          </div>
          <div className="mt-8 text-center">
            <Link to="/faq" className="inline-flex items-center gap-1.5 text-base font-medium text-brand hover:underline">
              View all FAQs <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
