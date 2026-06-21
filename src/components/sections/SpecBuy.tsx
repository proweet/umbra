"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const COLORWAYS = [
  { name: "Oxidized Black", hex: "#1A1A1A", lens: "Grey polarized lens" },
  { name: "Dark Havana", hex: "#3B2314", lens: "Brown polarized lens" },
  { name: "Amber Tortoise", hex: "#C67B2A", lens: "Green polarized lens" },
];

export default function SpecBuy() {
  return (
    <section className="relative py-32 md:py-40" style={{ background: "#F5F0E8" }}>
      <div className="mx-auto max-w-[72%] max-w-[1100px] space-y-28">
        
        {/* Big product image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative aspect-[16/9] overflow-hidden"
        >
          <Image src="/images/frame-oxidized-black.png" alt="UMBRA acetate frames in Oxidized Black" fill className="object-cover" unoptimized />
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at center, transparent 55%, #F5F0E8 100%)" }} />
        </motion.div>

        {/* Key specs — large format, not a table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="space-y-2">
            <span className="font-mono text-[80px] md:text-[100px] leading-none font-light tabular-nums" style={{ color: "#1A1A1A" }}>8mm</span>
            <span className="block font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: "#8A827A" }}>Mazzucchelli acetate</span>
          </div>
          <div className="space-y-2">
            <span className="font-mono text-[80px] md:text-[100px] leading-none font-light tabular-nums" style={{ color: "#1A1A1A" }}>1.8</span>
            <span className="block font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: "#8A827A" }}>Refractive index</span>
          </div>
          <div className="space-y-2">
            <span className="font-mono text-[80px] md:text-[100px] leading-none font-light tabular-nums" style={{ color: "#1A1A1A" }}>34g</span>
            <span className="block font-mono text-[12px] uppercase tracking-[0.1em]" style={{ color: "#8A827A" }}>Weight (Standard)</span>
          </div>
        </div>

        {/* Secondary specs — inline, not table rows */}
        <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[12px]" style={{ color: "#8A827A" }}>
          <span>5-barrel German hinge</span>
          <span className="opacity-30">·</span>
          <span>Titanium nose pads</span>
          <span className="opacity-30">·</span>
          <span>9-layer polarization</span>
          <span className="opacity-30">·</span>
          <span>Oleophobic coating</span>
          <span className="opacity-30">·</span>
          <span>6-base curve</span>
          <span className="opacity-30">·</span>
          <span>Jura, France</span>
        </div>

        {/* Colorways */}
        <div>
          <h2 className="font-mono text-[13px] font-medium uppercase tracking-[0.05em] mb-8" style={{ color: "#1A1A1A" }}>
            Colorways
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {COLORWAYS.map((cw) => (
              <div key={cw.name} className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="w-16 h-16 rounded-full border cursor-pointer"
                  style={{ background: cw.hex, borderColor: "rgba(26,26,26,0.2)" }}
                />
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.08em]" style={{ color: "#1A1A1A" }}>{cw.name}</span>
                  <span className="block font-mono text-[10px] mt-0.5" style={{ color: "#8A827A" }}>{cw.lens}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price + CTA */}
        <div className="pt-8 flex items-end justify-between" style={{ borderTop: "0.25px solid rgba(26,26,26,0.15)" }}>
          <span className="font-mono text-[24px] tabular-nums" style={{ color: "#1A1A1A" }}>$220</span>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="font-mono text-[14px] uppercase tracking-[0.1em] px-10 py-3.5 rounded-full cursor-pointer"
            style={{ background: "#2D5E4A", color: "#F5F2E8", border: "none", minWidth: "44px", minHeight: "44px" }}
          >
            Order
          </motion.button>
        </div>
      </div>
    </section>
  );
}
