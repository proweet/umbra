"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function TheLens() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden" style={{ background: "#0A0806" }}>
      {/* Full-bleed lens macro as background */}
      <div className="absolute inset-0 opacity-40">
        <Image src="/images/lens-macro.png" alt="" fill className="object-cover" unoptimized />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 px-8 md:px-16 max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-mono text-[13px] font-medium uppercase tracking-[0.05em] mb-12"
          style={{ color: "#F5F2E8" }}
        >
          Mineral glass. 1.8 index. Polarized.
        </motion.h2>

        {/* Big stat — the visual anchor */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-10"
        >
          <span className="font-mono text-[80px] md:text-[120px] leading-none font-light tabular-nums" style={{ color: "#F5F2E8" }}>
            6H
          </span>
          <span className="block font-mono text-[13px] mt-3" style={{ color: "#8A827A" }}>
            Pencil hardness. Polycarbonate: 2H.
          </span>
        </motion.div>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[14px] leading-relaxed font-light max-w-md"
          style={{ color: "#8A827A" }}
        >
          9-layer polarization filter. Oleophobic coating. Visible light transmission: 18.4%. UV below 380nm: 0.1%.
        </motion.p>
      </div>
    </section>
  );
}
