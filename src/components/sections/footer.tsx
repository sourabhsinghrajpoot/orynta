import { navItems, socialLinks } from "@/data/site";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30 py-12">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Link href="#main-content" className="focus-ring inline-flex items-center gap-3 rounded-full">
            <span className="grid h-16 w-52 place-items-center overflow-hidden rounded-full bg-white px-4 shadow-[0_0_40px_rgba(255,255,255,0.08)]">
              <Image
                src="/orynta-logo.png"
                alt="Orynta.store"
                width={240}
                height={96}
                className="h-12 w-auto object-contain"
              />
            </span>
          </Link>
          <p className="mt-5 max-w-xl leading-7 text-muted">
            Premium AI agency building websites, SaaS products, and automation systems for brands that want the future to feel usable today.
          </p>
          <p className="mt-5 text-sm text-white/42">&copy; 2026 Orynta. Built for orynta.store.</p>
        </div>
        <div className="grid gap-5">
          <div className="flex flex-wrap gap-4 lg:justify-end">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="focus-ring rounded-full text-sm font-semibold text-white/62 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.label} href={link.href} className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white/70 transition hover:border-accent/60 hover:text-white">
                  <Icon className="size-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
