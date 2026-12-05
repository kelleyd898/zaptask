import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero, ConsultationCTA } from "@/components/site/layout";
import { PricingCards } from "@/components/site/pricing-cards";

export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead({
      path: "/pricing",
      title: "Pricing — Monthly Design Plans | Zaptask LLC",
      description: "Monthly design plans from Zaptask LLC in USD: Starter $199, Pro $599 and Enterprise $1199 per month, or a custom quote for one-off projects.",
    }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Plans for every stage">
        Monthly design plans in USD — or a custom quote for one-off projects.
      </PageHero>
      <section className="container-page py-16 md:py-24">
        <PricingCards cta="start" />
        <p className="mt-10 text-center text-sm text-muted-foreground">
          All plans are billed in USD. Custom project quotes are available on request —{" "}
          <Link to="/contact" className="font-medium text-brand hover:underline">get in touch</Link>.
        </p>
      </section>
      <ConsultationCTA />
    </>
  );
}
