"use client";

import { motion } from "framer-motion";

export function HeroMolecules() {
  const dots = Array.from({ length: 28 }, (_, index) => ({
    left: `${8 + ((index * 29) % 84)}%`,
    top: `${12 + ((index * 47) % 72)}%`,
    delay: index * 0.06
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute left-1/2 top-24 h-[460px] w-[460px] -translate-x-1/2 rounded-full border border-cyan/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-1/2 top-32 h-[360px] w-[360px] -translate-x-1/2 rounded-full border border-violet/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <svg className="absolute left-1/2 top-20 h-[520px] w-[720px] -translate-x-1/2 opacity-70" viewBox="0 0 720 520" role="img" aria-label="Animated DNA helix">
        {Array.from({ length: 18 }, (_, i) => {
          const y = 30 + i * 26;
          const x1 = 240 + Math.sin(i * 0.82) * 80;
          const x2 = 480 - Math.sin(i * 0.82) * 80;
          return (
            <motion.g key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.035 }}>
              <line x1={x1} y1={y} x2={x2} y2={y} stroke="rgba(56,189,248,.28)" strokeWidth="2" />
              <circle cx={x1} cy={y} r="5" fill="rgba(59,130,246,.75)" />
              <circle cx={x2} cy={y} r="5" fill="rgba(124,58,237,.75)" />
            </motion.g>
          );
        })}
      </svg>
      {dots.map((dot, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-cyan/60"
          style={{ left: dot.left, top: dot.top }}
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.8, 1] }}
          transition={{ duration: 3.4, delay: dot.delay, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

export function ProteinViewer({ position, structureUrl }: { position: string; structureUrl?: string }) {
  if (structureUrl) {
    return (
      <div className="relative h-[420px] overflow-hidden rounded-[8px] border border-line bg-[#090d13]">
        <iframe
          title="Mol* AlphaFold structure viewer"
          src={structureUrl}
          className="h-full w-full"
          allow="fullscreen"
        />
        <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-danger/50 bg-obsidian/80 px-3 py-1 font-mono text-xs text-danger backdrop-blur">
          {position}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[360px] overflow-hidden rounded-[8px] border border-line bg-[#090d13]">
      <motion.div className="absolute inset-8 rounded-full border border-cyan/20" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute inset-16 rounded-full border border-violet/20" animate={{ rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 700 360">
        <path d="M102 214 C188 72 302 294 392 146 C458 38 540 190 604 116" fill="none" stroke="rgba(56,189,248,.78)" strokeWidth="12" strokeLinecap="round" />
        <path d="M96 238 C180 102 318 318 412 168 C470 78 532 214 612 142" fill="none" stroke="rgba(124,58,237,.45)" strokeWidth="7" strokeLinecap="round" />
        {[
          [118, 205],
          [206, 112],
          [298, 235],
          [390, 150],
          [494, 118],
          [590, 132]
        ].map(([cx, cy], index) => (
          <circle key={index} cx={cx} cy={cy} r="13" fill={index === 2 ? "#EF4444" : "#10141B"} stroke={index === 2 ? "#EF4444" : "#38BDF8"} strokeWidth="3" />
        ))}
      </svg>
      <motion.div
        className="absolute left-[41%] top-[62%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-danger/80"
        animate={{ scale: [0.7, 1.45, 0.7], opacity: [0.8, 0.12, 0.8] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2 text-xs text-muted">
        {["Surface", "Cartoon", "Stick", "Spacefill"].map((mode, index) => (
          <span key={mode} className={`rounded-full border px-3 py-1 ${index === 1 ? "border-cyan/40 bg-cyan/10 text-cyan" : "border-line bg-white/[0.03]"}`}>{mode}</span>
        ))}
        <span className="ml-auto font-mono text-danger">{position}</span>
      </div>
    </div>
  );
}
