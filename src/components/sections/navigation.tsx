"use client";

import { navItems } from "@/data/site";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 pt-4">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <nav className="section-shell glass flex h-16 items-center justify-between rounded-full px-4 sm:px-5">
        <Link href="#main-content" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="grid h-11 w-36 place-items-center overflow-hidden rounded-full bg-white px-3 shadow-[0_0_30px_rgba(255,255,255,0.08)]">
            <Image
              src="/orynta-logo.png"
              alt="Orynta.store"
              width={180}
              height={72}
              priority
              className="h-9 w-auto object-contain"
            />
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-full text-sm font-medium text-white/72 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>

        <Link href="#contact" className="focus-ring hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#050816] transition hover:bg-accent sm:inline-flex">
          Start Your Project
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid size-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div className="section-shell glass mt-3 rounded-3xl p-4 lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="focus-ring rounded-2xl px-4 py-3 text-sm font-semibold text-white/80 hover:bg-white/10">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
