"use client";

import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/data/site";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="FAQ"
        title="Fast answers before we map the build."
        description="The best work starts with clarity. These are the questions founders usually ask before starting with Orynta."
      />
      <div className="mx-auto grid max-w-3xl gap-3">
        {faqs.map((faq, index) => (
          <Reveal key={faq.question} delay={index * 0.04}>
            <div className="glass rounded-3xl">
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                className="focus-ring flex w-full items-center justify-between gap-4 rounded-3xl p-5 text-left"
                aria-expanded={open === index}
              >
                <span className="font-display text-lg font-semibold text-white">{faq.question}</span>
                <ChevronDown className={`size-5 shrink-0 text-accent transition ${open === index ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {open === index ? <p className="px-5 pb-5 leading-7 text-muted">{faq.answer}</p> : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
