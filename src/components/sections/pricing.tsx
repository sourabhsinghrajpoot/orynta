import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { included, pricing } from "@/data/site";
import Link from "next/link";

export function Pricing() {
  const Check = included;

  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/4 h-96 bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Pricing"
          title="Premium builds scoped around business outcomes."
          description="Choose the starting point that fits your current stage. Every package can expand with integrations, content, and AI workflows."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {pricing.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.05}>
              <article className={`glass relative h-full rounded-[2rem] p-6 ${plan.featured ? "border-accent/50 shadow-[0_0_80px_rgba(0,212,255,0.14)]" : ""}`}>
                {plan.featured ? (
                  <span className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#050816]">
                    Popular
                  </span>
                ) : null}
                <h3 className="font-display text-2xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-4 text-sm leading-6 text-muted">{plan.description}</p>
                <p className="mt-8 font-display text-5xl font-semibold text-white">{plan.price}</p>
                <ul className="mt-8 grid gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-white/78">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                        <Check className="size-4" aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className={`focus-ring mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${plan.featured ? "bg-white text-[#050816] hover:bg-accent" : "border border-white/12 text-white hover:border-accent/60"}`}>
                  Discuss this package
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
