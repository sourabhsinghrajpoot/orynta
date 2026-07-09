import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/site";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Testimonials"
        title="What clients feel after the system goes live."
        description="Clearer positioning, faster operations, and a digital presence that finally matches the ambition of the business."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.author} delay={index * 0.05}>
            <figure className="glass flex h-full flex-col rounded-[2rem] p-6">
              <Quote className="mb-8 size-9 text-accent" aria-hidden="true" />
              <blockquote className="flex-1 text-lg leading-8 text-white/86">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-5">
                <p className="font-display text-lg font-semibold text-white">{testimonial.author}</p>
                <p className="mt-1 text-sm text-muted">{testimonial.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
