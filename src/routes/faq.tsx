import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { faqs } from "@/data/content";
import { PageHero, ConsultationCTA } from "@/components/site/layout";
import { FaqList } from "@/components/site/faq-list";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead({
      path: "/faq",
      title: "FAQ — Zaptask LLC",
      description: "Answers to common questions about Zaptask LLC: services, who we work with, how projects start, timelines, quotes and website upkeep.",
    }),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageHero eyebrow="Got questions?" title="Frequently asked questions">
        Straight answers about how we work, what we build and what to expect.
      </PageHero>
      <section className="container-page py-16 md:py-24">
        <FaqList items={faqs} />
      </section>
      <ConsultationCTA />
    </>
  );
}
