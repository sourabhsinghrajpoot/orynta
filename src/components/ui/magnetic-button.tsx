"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { MouseEvent, ReactNode } from "react";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
}: MagneticButtonProps) {
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 14 });

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles =
    variant === "primary"
      ? "bg-white text-[#050816] shadow-[0_0_42px_rgba(0,212,255,0.25)] hover:bg-accent"
      : "border border-white/15 bg-white/7 text-white hover:border-accent/60 hover:bg-white/12";

  return (
    <motion.div style={{ x, y }} className="inline-flex">
      <Link
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
        className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition ${styles} ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
