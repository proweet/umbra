"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setActive(false);
      onComplete();
    }, 300);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#0D0B09",
            pointerEvents: "all",
          }}
        />
      )}
    </AnimatePresence>
  );
}
