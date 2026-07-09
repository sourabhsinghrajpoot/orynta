import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/site";

export function ProcessTimeline() {
  return (
    <section id="process" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Process"
        title="A focused path from raw idea to launched AI system."
        description="Every engagement is structured to protect creative quality while keeping momentum visible."
      />
      <div className="relative">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-accent via-primary to-transparent md:block" aria-hidden="true" />
        <div className="grid gap-5">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.06}>
              <article className="grid gap-5 md:grid-cols-[4rem_1fr] md:items-start">
                <div className="glass grid size-12 place-items-center rounded-full font-display text-lg font-semibold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="glass rounded-[2rem] p-6">
                  <h3 className="font-display text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 max-w-3xl leading-7 text-muted">{step.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
