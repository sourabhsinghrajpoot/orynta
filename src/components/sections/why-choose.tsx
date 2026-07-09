import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { whyChoose } from "@/data/site";

export function WhyChoose() {
  return (
    <section className="bg-white/[0.025] py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why Orynta"
          title="Built for brands that want depth, not decoration."
          description="The work looks premium because the strategy, engineering, AI flows, and launch details are handled with the same care."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="glass h-full rounded-[2rem] p-5">
                  <Icon className="mb-8 size-8 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
