"use client";

import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Atelier() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // Compute section-local scroll progress
  const overlayOpacity = useTransform(scrollYProgress, () => {
    if (!sectionRef.current) return 0;
    const rect = sectionRef.current.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
    return prefersReduced ? 0 : 0.6 * (1 - Math.min(1, progress * 2));
  });

  const textOpacity = useTransform(scrollYProgress, () => {
    if (!sectionRef.current) return 0;
    const rect = sectionRef.current.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
    return Math.max(0, Math.min(1, progress * 3 - 1.2));
  });

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden" style={{ background: "#0D0B09" }}>
      {/* Background image */}
      <Image
        src="/images/atelier.jpg"
        alt=""
        fill
        className="object-cover"
        unoptimized
      />

      {/* Dark overlay that fades out */}
      {!prefersReduced && (
        <motion.div
          className="absolute inset-0 z-10"
          style={{ background: "#0D0B09", opacity: overlayOpacity }}
        />
      )}

      {/* Type line — bottom right */}
      <motion.div
        style={{ opacity: prefersReduced ? 1 : textOpacity }}
        className="absolute bottom-12 right-12 z-20 text-right space-y-2"
      >
        <p className="font-mono text-[13px] tracking-wider" style={{ color: "#F5F2E8" }}>
          6 people. 23 steps. Jura, France.
        </p>
        <p className="font-mono text-[11px] tracking-wider" style={{ color: "#8A827A" }}>
          No conveyor. No CNC finishing pass. Hands from block selection through inspection.
        </p>
      </motion.div>
    </section>
  );
}
