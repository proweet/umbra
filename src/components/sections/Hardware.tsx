import Image from "next/image";

// ZERO animation — complete stillness per creative brief

export default function Hardware() {
  return (
    <section className="stillness-section relative py-32 md:py-40" style={{ background: "#F5F0E8" }}>
      <div className="mx-auto max-w-[80%]">
        {/* Full-width hinge illustration — the visual anchor */}
        <div className="mb-20">
          <svg viewBox="0 0 800 80" className="w-full" style={{ stroke: "#1A1A1A", strokeWidth: "1", fill: "none" }}>
            {/* Five barrels with spacing */}
            <rect x="150" y="25" width="20" height="30" rx="3" />
            <rect x="210" y="25" width="20" height="30" rx="3" />
            <rect x="270" y="25" width="20" height="30" rx="3" />
            <rect x="330" y="25" width="20" height="30" rx="3" />
            <rect x="390" y="25" width="20" height="30" rx="3" />
            {/* Pin line through all five */}
            <line x1="140" y1="40" x2="420" y2="40" strokeWidth="0.5" stroke="#1A1A1A" opacity="0.5" />
            {/* Measurement annotations */}
            <line x1="150" y1="60" x2="390" y2="60" strokeWidth="0.25" stroke="#8A827A" />
            <text x="270" y="75" textAnchor="middle" fill="#8A827A" fontSize="9" fontFamily="monospace">3.1mm pitch · 5-barrel · 1.4mm bore</text>
          </svg>
        </div>

        {/* Two-column content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: nose pad macro */}
          <div className="relative aspect-square overflow-hidden">
            <Image src="/images/nose-pad.png" alt="Titanium nose pad with brushed circular grain pattern" fill className="object-cover" unoptimized />
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 70% at center, transparent 55%, #F5F0E8 100%)" }} />
          </div>

          {/* Right: text — minimal */}
          <div className="flex flex-col justify-center space-y-8">
            <h2 className="font-mono text-[13px] font-medium uppercase tracking-[0.05em]" style={{ color: "#1A1A1A" }}>
              5-barrel German hinge. No logo.
            </h2>
            <p className="text-[16px] leading-relaxed font-light" style={{ color: "#1A1A1A" }}>
              Titanium nose pads. 0.3mm laser weld. 316L stainless rivet pins throughout.
            </p>
            <p className="text-[14px] leading-relaxed italic serif-accent" style={{ color: "#8A827A" }}>
              The acetate grain is the identifier. Nothing else belongs on the temple.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
