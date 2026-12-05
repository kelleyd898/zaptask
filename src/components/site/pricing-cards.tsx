import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { plans } from "@/data/pricing";

export function PricingCards({ cta = "plan" }: { cta?: "plan" | "start" }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((p) => (
        <article
          key={p.name}
          className={cn(
            "relative flex flex-col rounded-2xl border bg-card p-8",
            p.popular ? "border-brand shadow-soft" : "border-border",
          )}
        >
          {p.popular && (
            <span className="absolute -top-3 left-8 rounded-full bg-brand px-3 py-1 font-mono text-xs uppercase tracking-wider text-primary-foreground">
              Most Popular
            </span>
          )}
          <h3 className="text-xl font-semibold">{p.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.line}</p>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="text-5xl font-semibold">${p.price}</span>
            <span className="text-sm text-muted-foreground">/mo · USD</span>
          </p>
          <ul className="mt-6 flex-1 space-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                {f}
              </li>
            ))}
          </ul>
          {cta === "plan" ? (
            <Link to="/pricing" className={cn(buttonVariants({ variant: p.popular ? "default" : "outline" }), "mt-8 h-11")}>
              View Plan
            </Link>
          ) : (
            <Link to="/book" className={cn(buttonVariants({ variant: p.popular ? "default" : "outline" }), "mt-8 h-11")}>
              Get a Free Quote
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
