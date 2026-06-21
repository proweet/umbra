"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function TheBlock() {
  return (
    <section className="relative py-40" style={{ background: "#1A1512" }}>
      <div className="mx-auto max-w-[72%] max-w-[1100px]">
        {/* Acetate slab macro */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full aspect-[16/9] mb-16 overflow-hidden"
          style={{ marginTop: "-4px", marginRight: "-4px" }}
        >
          <Image
            src="/images/acetate-block.png"
            alt="Raw 8mm Mazzucchelli cellulose acetate slab with tortoiseshell grain"
            fill
            className="object-cover"
            unoptimized
          />
          {/* Edge dissolve into section background */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at center, transparent 55%, #1A1512 100%)" }} />
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: Headline + paragraphs */}
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[13px] font-medium uppercase tracking-[0.05em]"
              style={{ color: "#F5F2E8" }}
            >
              Mazzucchelli. 1849. The block.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[14px] leading-relaxed font-light"
              style={{ color: "#F5F2E8" }}
            >
              8mm cellulose acetate. Cut at 23-degree bias. Grain follows the frame curve.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-[14px] leading-relaxed font-light"
              style={{ color: "#F5F2E8" }}
            >
              No two identical. By necessity, not by claim.
            </motion.p>
          </div>

          {/* Right: Technical callouts with hairlines */}
          <div className="space-y-12 pt-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="border-l pl-6"
              style={{ borderColor: "rgba(141,130,122,0.3)", borderWidth: "0.25px" }}
            >
              <span className="block text-[11px] uppercase tracking-[0.08em] mb-2" style={{ color: "#8A827A" }}>
                Cut Bias
              </span>
              <span className="text-[14px] font-light" style={{ color: "#F5F2E8" }}>
                23° from primary grain vector. If off by half a degree, the block is discarded.
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="border-l pl-6"
              style={{ borderColor: "rgba(141,130,122,0.3)", borderWidth: "0.25px" }}
            >
              <span className="block text-[11px] uppercase tracking-[0.08em] mb-2" style={{ color: "#8A827A" }}>
                Origin
              </span>
              <span className="text-[14px] font-light" style={{ color: "#F5F2E8" }}>
                Castiglione Olona, Italy. Sixth-generation family mill since 1849.
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
