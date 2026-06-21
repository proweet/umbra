"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Preloader from "@/components/Preloader";
import PolarizationHero from "@/components/sections/PolarizationHero";
import TheBlock from "@/components/sections/TheBlock";
import TwentyThreeSteps from "@/components/sections/TwentyThreeSteps";
import TheLens from "@/components/sections/TheLens";
import Hardware from "@/components/sections/Hardware";
import ThreeSizes from "@/components/sections/ThreeSizes";
import Atelier from "@/components/sections/Atelier";
import SpecBuy from "@/components/sections/SpecBuy";

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-14 transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(13,11,9,0.88)" : "transparent",
      }}
    >
      <span className="font-mono text-[13px] tracking-wider" style={{ color: "#F5F2E8" }}>
        UMBRA
      </span>
      <motion.a
        href="#spec"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="font-mono text-[13px] uppercase tracking-[0.1em] px-5 py-1.5 rounded-full"
        style={{
          background: "transparent",
          color: "#F5F2E8",
          border: "0.5px solid rgba(245,242,232,0.3)",
          textDecoration: "none",
        }}
      >
        Order
      </motion.a>
    </motion.nav>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0 })}
          className="fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
          style={{ background: "#1A1512", border: "0.5px solid rgba(245,242,232,0.2)" }}
          aria-label="Back to top"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 10V3M7 3L4 6M7 3L10 6" stroke="#F5F2E8" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const handleComplete = useCallback(() => setLoaded(true), []);

  return (
    <>
      {!loaded && <Preloader onComplete={handleComplete} />}
      <Nav />
      <main>
        <PolarizationHero />
        <TheBlock />
        <TwentyThreeSteps />
        <TheLens />
        <Hardware />
        <ThreeSizes />
        <Atelier />
        <SpecBuy />
      </main>
      <footer className="py-12 text-center font-mono text-[10px] tracking-wider" style={{ background: "#0D0B09", color: "#8A827A" }}>
        UMBRA · Saint-Claude, Jura, France · atelier@umbra.paris · Ships free · 30-day return
      </footer>
      <BackToTop />
    </>
  );
}
