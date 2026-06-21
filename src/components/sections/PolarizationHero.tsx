"use client";

import { useScroll, useTransform, motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

export default function PolarizationHero() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [flashActive, setFlashActive] = useState(false);
  const [shareVisible, setShareVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Simple: hero is at top of page. Clip reveals over 1.5 viewport heights of scroll.
  const REVEAL_DISTANCE = typeof window !== "undefined" ? window.innerHeight * 1.5 : 1500;

  const clipRight = useTransform(scrollY, [0, REVEAL_DISTANCE], ["100%", "0%"]);
  const clipPath = useTransform(clipRight, (v) => `inset(0 ${v} 0 0)`);

  // Text tied to scroll position
  const textOpacity1 = useTransform(scrollY, [REVEAL_DISTANCE * 0.1, REVEAL_DISTANCE * 0.3], [0, 1]);
  const textOpacity2 = useTransform(scrollY, [REVEAL_DISTANCE * 0.5, REVEAL_DISTANCE * 0.85], [0, 1]);
  const umbraOpacity = useTransform(scrollY, [REVEAL_DISTANCE * 0.7, REVEAL_DISTANCE * 0.95], [0, 1]);

  // Trigger copper flash + share when reveal completes
  const triggerReveal = useCallback(() => {
    if (!revealed && !prefersReduced) {
      setRevealed(true);
      setFlashActive(true);
      setTimeout(() => setFlashActive(false), 6);
      setTimeout(() => setShareVisible(true), 800);
    }
  }, [revealed, prefersReduced]);

  useEffect(() => {
    const unsub = clipRight.on("change", (v: string) => {
      const pct = parseFloat(v);
      if (pct <= 2 && !revealed) triggerReveal();
    });
    return unsub;
  }, [clipRight, revealed, triggerReveal]);

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#reveal`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (prefersReduced) {
    return (
      <section className="relative h-screen overflow-hidden bg-shadow">
        <Image src="/images/jura-corrected.png" alt="" fill className="object-cover" unoptimized priority />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-8">
          <p className="font-mono text-[14px] text-glareWhite/90 text-center tracking-tight">
            Barberini mineral glass. 1.8 refractive index. Polarized.
          </p>
        </div>
        <div className="absolute bottom-8 right-8 z-10">
          <span className="font-mono text-[13px] text-copper tracking-wider">UMBRA</span>
        </div>
      </section>
    );
  }

  return (
    <section className="relative" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-shadow">
        {/* Bottom: overexposed/blurry image — what you see first (unfiltered light) */}
        <Image src="/images/jura-overexposed.png" alt="" fill className="object-cover" unoptimized priority />

        {/* Top: clear/polarized image — revealed by clip-path mask as you scroll */}
        <motion.div className="absolute inset-0 z-10" style={{ clipPath }}>
          <svg className="absolute w-0 h-0">
            <defs>
              <filter id="clip-feather">
                <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
              </filter>
            </defs>
          </svg>
          <Image src="/images/jura-corrected.png" alt="Jura landscape through UMBRA lenses" fill className="object-cover" unoptimized priority />
        </motion.div>

        {/* Text */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-8 pointer-events-none">
          <motion.p style={{ opacity: textOpacity1 }} className="font-mono text-[14px] text-glareWhite/90 text-center tracking-tight max-w-lg">
            What you&apos;re seeing is unfiltered light.
          </motion.p>
          <motion.p style={{ opacity: textOpacity2 }} className="font-mono text-[14px] text-glareWhite/80 text-center tracking-tight mt-4 max-w-lg">
            Barberini mineral glass. 1.8 refractive index. Polarized.
          </motion.p>
        </div>

        {/* UMBRA wordmark */}
        <motion.div style={{ opacity: umbraOpacity }} className="absolute bottom-8 right-8 z-20 font-mono text-[13px] text-copper tracking-wider">
          UMBRA
        </motion.div>

        {/* Copper flash */}
        {flashActive && (
          <motion.div
            initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.006 }}
            className="fixed inset-0 z-30 pointer-events-none"
            style={{ background: "#2D5E4A" }}
          />
        )}

        {/* Share prompt */}
        <AnimatePresence>
          {shareVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute bottom-20 left-8 right-8 z-20 flex justify-center"
            >
              <button
                onClick={handleShare}
                className="flex items-center gap-3 font-mono text-[11px] tracking-[0.05em] cursor-pointer"
                style={{ color: copied ? "#2D5E4A" : "#8A827A", border: "none", background: "transparent" }}
              >
                {copied ? "Link copied" : "Send this to someone who's still squinting"}
                <span className="opacity-40">→</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
