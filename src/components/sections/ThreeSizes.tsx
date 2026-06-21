"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const SIZES = [
  { name: "Narrow", lens: "48", bridge: "22", temple: "145" },
  { name: "Standard", lens: "51", bridge: "22", temple: "148" },
  { name: "Wide", lens: "54", bridge: "22", temple: "150" },
];

export default function ThreeSizes() {
  return (
    <section className="relative py-40" style={{ background: "#1A1512" }}>
      <div className="mx-auto max-w-[85%]">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[13px] font-medium uppercase tracking-[0.05em] mb-20 text-center"
          style={{ color: "#F5F2E8" }}
        >
          One frame. Three scales.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {SIZES.map((size, i) => (
            <motion.div
              key={size.name}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-6"
            >
              {/* Frame image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/three-sizes.png"
                  alt={`UMBRA acetate frames in size ${size.name}`}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at center, transparent 55%, #1A1512 100%)" }} />
              </div>

              {/* Size label */}
              <div className="space-y-1">
                <span
                  className="font-mono text-[11px] uppercase tracking-[0.08em]"
                  style={{ color: "#8A827A" }}
                >
                  {size.name}
                </span>
              </div>

              {/* Measurements */}
              <div className="flex gap-4 font-mono text-[13px] tabular-nums" style={{ color: "#F5F2E8" }}>
                <span>{size.lens}-{size.bridge}-{size.temple}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center text-[13px] mt-16"
          style={{ color: "#8A827A" }}
        >
          Lens width. Bridge. Temple length. Same 6-base curve across all three.
        </motion.p>
      </div>
    </section>
  );
}
