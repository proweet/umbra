"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
}

export default function Button({ href, variant = "primary", children }: ButtonProps) {
  const base = "inline-flex h-11 px-6 items-center justify-center font-mono text-xs tracking-wider uppercase rounded-full transition-colors";
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <Link
        href={href}
        className={`${base} ${
          variant === "primary"
            ? "bg-copper text-glareWhite hover:bg-copper/85"
            : "border border-copper/30 text-glareWhite hover:border-copper hover:text-copper"
        }`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
