import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/site";
import { ArrowUpRight, Code2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Portfolio() {
  return (
    <section id="portfolio" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-16 h-80 bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Portfolio"
          title="Six demo concepts shaped for real business categories."
          description="Each project shows how Orynta pairs vertical-specific strategy with premium UI, automation, and AI-powered customer journeys."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.title} delay={index * 0.04}>
                <article className="glass group overflow-hidden rounded-[2rem]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.title} ${project.category} website preview`}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-accent">
                        <Icon className="size-3.5" aria-hidden="true" />
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-3 min-h-20 text-sm leading-6 text-muted">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span key={tech} className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/64">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-3">
                      <Link href="#contact" className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#050816] transition hover:bg-accent">
                        Live preview <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                      <Link href="#contact" className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-3 text-sm font-semibold text-white transition hover:border-accent/60">
                        Source code <Code2 className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
