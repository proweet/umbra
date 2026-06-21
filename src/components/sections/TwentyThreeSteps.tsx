"use client";

import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const STEPS = [
  "Select acetate block. Inspect grain density, direction, chromatic consistency.",
  "Temper block at 58°C. 48 hours. Moisture drops to 2.3%.",
  "Mark 23-degree bias line. Align to primary grain vector.",
  "Slice 8mm slab. Band saw. Kerf loss: 1.2mm.",
  "CNC rough-cut front profile. 0.5mm overage on all edges.",
  "CNC rough-cut temple profile. Paired blanks from same slab section.",
  "Mill front base curve. 5-axis. 6-base standard across all sizes.",
  "Cut lens groove. Inner bevel. 112° included angle. 1.7mm depth.",
  "Insert temple wire core. Nickel-silver. Heated to 170°C. Pressed.",
  "Bore hinge barrels. 1.4mm diameter. 5 bores at 3.1mm pitch.",
  "Press-fit German 5-barrel hinge. Pin with 1.0mm stainless rivet.",
  "Shape and polish temple tips. Acetate matched to frame colorway.",
  "Barrel tumble. 12 hours. Hardwood media. Wax compound.",
  "Grain fill. Acetone-cellulose slurry. Pores sealed. 4-hour cure.",
  "Wet sand. 400-grit aluminum oxide. Cross-grain passes only.",
  "Wet sand. 800-grit. Longitudinal passes. All planes.",
  "Wet sand. 1200-grit. High-angle facets. Wipe between passes.",
  "Intermediate tumble. 8 hours. Wax-impregnated media.",
  "Buff. Cotton wheel. Pumice compound. 1800 RPM. Constant motion.",
  "Affix titanium nose pads. Laser-welded. 0.3mm bead.",
  "Mount Barberini mineral lenses. Cut to groove spec. 0.4N seating tension.",
  "Align temples. 82° open angle. Spring tension 0.6N ± 0.05.",
  "Inspection. Optical center. Surface finish. Torque verify.",
];

export default function TwentyThreeSteps() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sectionTop, setSectionTop] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSectionTop(rect.top + window.scrollY);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollY } = useScroll();

  // Map section scroll to step index
  const stepIndex = useTransform(scrollY, (y: number) => {
    if (!sectionTop) return 0;
    const sectionStart = sectionTop;
    const sectionEnd = sectionTop + window.innerHeight * 4; // 400vh
    const progress = (y - sectionStart) / (sectionEnd - sectionStart - window.innerHeight);
    return Math.max(0, Math.min(22, Math.round(progress * 22)));
  });

  const [active, setActive] = useState(0);
  stepIndex.on("change", (v: number) => {
    if (v !== active) setActive(v);
  });

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "400vh", background: "linear-gradient(180deg, #F0EBE1 0%, #D8CFC0 100%)" }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <div className="text-center px-8 max-w-2xl">
          {/* Step number — large, the anchor */}
          <motion.div
            key={active}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span
              className="block font-mono text-[120px] md:text-[180px] leading-none font-light tracking-tighter tabular-nums"
              style={{ color: "#1A1A1A" }}
            >
              {String(active + 1).padStart(2, "0")}
            </span>
          </motion.div>

          {/* Step description */}
          <motion.p
            key={`d-${active}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, delay: 0.05, ease: [0.25, 0.1, 0.25, 1] }}
            className="mt-8 text-[16px] md:text-[20px] leading-relaxed font-light max-w-xl mx-auto"
            style={{ color: "#1A1A1A" }}
          >
            {STEPS[active]}
          </motion.p>

          {/* Progress — "03 / 23" */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.1em] tabular-nums" style={{ color: "#2D5E4A" }}>
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-[11px]" style={{ color: "#8A827A" }}>/</span>
            <span className="font-mono text-[11px] tracking-[0.1em] tabular-nums" style={{ color: "#8A827A" }}>23</span>
          </div>
        </div>
      </div>

      {/* Footer stats */}
      <div className="sticky bottom-0 left-0 right-0 bg-shadow/90 backdrop-blur-sm px-8 py-3 flex justify-between items-center font-mono text-[10px] tracking-wider" style={{ color: "rgba(245,242,232,0.5)" }}>
        <span>74h 22m per frame</span>
        <span>11 frames per week</span>
      </div>
    </section>
  );
}
