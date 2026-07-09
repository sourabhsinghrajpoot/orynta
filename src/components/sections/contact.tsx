import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Mail, MessageCircle, Send } from "lucide-react";
import Link from "next/link";

export function Contact() {
  return (
    <section id="contact" className="section-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="Contact"
        title="Tell Orynta what you want to build next."
        description="Share the business goal, the website or product you need, and the automations that would make your team move faster."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <aside className="glass h-full rounded-[2rem] p-6">
            <h3 className="font-display text-3xl font-semibold text-white">Start with a clear signal.</h3>
            <p className="mt-4 leading-7 text-muted">
              Send your project brief, current website, or idea. Orynta will help shape it into a premium AI-powered launch plan.
            </p>
            <div className="mt-8 grid gap-3">
              <Link href="https://wa.me/917982837095" className="focus-ring flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-accent/60">
                <MessageCircle className="size-5 text-accent" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-white">WhatsApp</span>
                  <span className="text-sm text-muted">079828 37095</span>
                </span>
              </Link>
              <Link href="mailto:contact.orynta@gmail.com" className="focus-ring flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-accent/60">
                <Mail className="size-5 text-accent" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-white">Email</span>
                  <span className="text-sm text-muted">contact.orynta@gmail.com</span>
                </span>
              </Link>
            </div>
          </aside>
        </Reveal>
        <Reveal delay={0.08}>
          <form className="glass rounded-[2rem] p-5 sm:p-6" action="mailto:contact.orynta@gmail.com" method="post">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-white/78">
                Name
                <input className="focus-ring rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white placeholder:text-white/34" name="name" placeholder="Your name" required />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-white/78">
                Email
                <input className="focus-ring rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white placeholder:text-white/34" name="email" type="email" placeholder="you@company.com" required />
              </label>
            </div>
            <label className="mt-4 grid gap-2 text-sm font-semibold text-white/78">
              Project type
              <select className="focus-ring rounded-2xl border border-white/10 bg-[#0b1024] px-4 py-3 text-white" name="project">
                <option>AI website</option>
                <option>SaaS dashboard</option>
                <option>Automation system</option>
                <option>Full digital product</option>
              </select>
            </label>
            <label className="mt-4 grid gap-2 text-sm font-semibold text-white/78">
              Message
              <textarea className="focus-ring min-h-36 resize-y rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white placeholder:text-white/34" name="message" placeholder="What should Orynta build for you?" required />
            </label>
            <button type="submit" className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-[#050816] transition hover:bg-accent">
              Send project brief <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
