"use client";

import { motion } from "framer-motion";

interface SectionLabelProps { number: string; }

export default function SectionLabel({ number }: SectionLabelProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="inline-block text-[10px] font-mono tracking-[0.15em] text-copper uppercase mb-4"
    >
      / {number}
    </motion.span>
  );
}
