"use client";

import { MagneticButton } from "@/components/ui/magnetic-button";
import { heroStats } from "@/data/site";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const AISphere = dynamic(() => import("@/components/three/ai-sphere").then((mod) => mod.AISphere), {
  ssr: false,
  loading: () => <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" />,
});

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pb-20 pt-32 sm:pt-36">
      <div className="mesh-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
      <div className="section-shell relative grid min-h-[calc(100vh-9rem)] items-center gap-12 lg:grid-cols-[1.03fr_0.97fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/78 backdrop-blur"
          >
            <Sparkles className="size-4 text-accent" aria-hidden="true" />
            AI agency for websites, SaaS and automation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="font-display text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Build AI-Powered Websites That Grow Your Business
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-muted"
          >
            Orynta creates premium digital systems that combine high-end design, AI workflows, fast web engineering, and growth automation for modern brands.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton href="#contact">
              Start Your Project <ArrowRight className="size-4" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#portfolio" variant="secondary">
              <Play className="size-4" aria-hidden="true" /> View Portfolio
            </MagneticButton>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-3"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4">
                <p className="font-display text-2xl font-semibold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/50">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="relative mx-auto aspect-square w-full max-w-[560px]"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.18),transparent_58%)] blur-2xl" aria-hidden="true" />
          <AISphere />
          {["AI websites", "SaaS builds", "Automation"].map((label, index) => (
            <div
              key={label}
              className={`glass absolute rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-2xl ${
                index === 0 ? "left-0 top-16" : index === 1 ? "bottom-20 right-0" : "right-4 top-4"
              }`}
            >
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
