import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Services"
        title="AI systems with the finish of a luxury digital product."
        description="From the first landing page to the automation behind it, Orynta builds the visible brand layer and the invisible operating layer together."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.title} delay={index * 0.05}>
              <article className="glass group h-full rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
                <div className="mb-6 grid size-12 place-items-center rounded-2xl bg-accent/12 text-accent ring-1 ring-accent/20">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 leading-7 text-muted">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.points.map((point) => (
                    <span key={point} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/68">
                      {point}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
