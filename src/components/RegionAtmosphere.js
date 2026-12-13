"use client";

import { useState } from "react";

const PARTICLES = Array.from({ length: 28 }, (_, index) => {
  const x = ((index * 37 + 11) % 96) + 2;
  const delay = -((index * 1.37) % 12);
  const duration = 8 + ((index * 2.1) % 8);
  const scale = 0.65 + ((index % 5) * 0.16);
  const drift = ((index % 2 === 0 ? 1 : -1) * (18 + (index % 6) * 8));
  const spin = (index % 2 === 0 ? 1 : -1) * (180 + (index % 4) * 70);
  const alpha = 0.42 + ((index % 4) * 0.13);

  return {
    id: index,
    x: `${x}%`,
    delay: `${delay.toFixed(2)}s`,
    duration: `${duration.toFixed(2)}s`,
    scale: scale.toFixed(2),
    drift: `${drift}px`,
    spin: `${spin}deg`,
    alpha: alpha.toFixed(2),
  };
});

const EFFECT_ACTION_LABEL = {
  snow: "snowfall",
  "autumn-gold": "autumn light",
  "ocean-waves": "ocean waves",
  "drifting-leaves": "drifting leaves",
};

export default function RegionAtmosphere({ effect = "snow" }) {
  const [paused, setPaused] = useState(false);
  const labelTarget = EFFECT_ACTION_LABEL[effect] || "atmosphere";

  return (
    <div
      data-paused={paused ? "true" : "false"}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {effect === "snow" && (
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.16),transparent_60%)]" />
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="atmosphere-snowflake absolute h-2 w-2 rounded-full bg-sky-100 shadow-[0_0_8px_rgba(224,242,254,0.8)]"
              style={{
                "--x": p.x,
                "--delay": p.delay,
                "--duration": p.duration,
                "--scale": p.scale,
                "--drift": p.drift,
                "--alpha": p.alpha,
              }}
            />
          ))}
        </div>
      )}

      {effect === "autumn-gold" && (
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(245,158,11,0.24),transparent_55%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(251,191,36,0.10)_0%,transparent_45%,rgba(217,119,6,0.10)_100%)]" />
          {PARTICLES.slice(0, 22).map((p) => (
            <span
              key={p.id}
              className="atmosphere-ember absolute h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.9)]"
              style={{
                "--x": p.x,
                "--delay": p.delay,
                "--duration": p.duration,
                "--scale": p.scale,
                "--drift": p.drift,
                "--alpha": p.alpha,
              }}
            />
          ))}
        </div>
      )}

      {effect === "ocean-waves" && (
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.15),transparent_58%)]" />
          <div className="atmosphere-wave-bob absolute right-0 bottom-0 left-0 h-44 opacity-70" style={{ "--bob-duration": "6.5s" }}>
            <svg
              viewBox="0 0 1200 160"
              preserveAspectRatio="none"
              className="atmosphere-wave-track h-full w-[200%]"
              style={{ "--duration": "18s" }}
            >
              <path
                d="M0,70 C150,20 300,120 450,70 C600,20 750,120 900,70 C1050,20 1125,100 1200,70 L1200,160 L0,160 Z"
                fill="rgba(8, 145, 178, 0.24)"
              />
            </svg>
          </div>
          <div className="atmosphere-wave-bob absolute right-0 bottom-0 left-0 h-32 opacity-85" style={{ "--bob-duration": "4.8s" }}>
            <svg
              viewBox="0 0 1200 160"
              preserveAspectRatio="none"
              className="atmosphere-wave-track h-full w-[200%]"
              style={{ "--duration": "12s" }}
            >
              <path
                d="M0,90 C180,140 320,30 500,85 C680,140 860,30 1040,85 C1120,110 1160,95 1200,90 L1200,160 L0,160 Z"
                fill="rgba(14, 116, 144, 0.36)"
              />
            </svg>
          </div>
          <div className="absolute right-0 bottom-0 left-0 h-20 bg-gradient-to-t from-[#090b0e] to-transparent" />
        </div>
      )}

      {effect === "drifting-leaves" && (
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(244,63,94,0.16),transparent_55%)]" />
          {PARTICLES.slice(0, 22).map((p) => (
            <svg
              key={p.id}
              viewBox="0 0 24 24"
              className="atmosphere-leaf absolute h-4 w-4 text-amber-500/80"
              style={{
                "--x": p.x,
                "--delay": p.delay,
                "--duration": p.duration,
                "--scale": p.scale,
                "--drift": "18vw",
                "--spin": p.spin,
                "--alpha": p.alpha,
              }}
            >
              <path
                fill={p.id % 3 === 0 ? "#fb7185" : p.id % 2 === 0 ? "#f59e0b" : "#ea580c"}
                d="M19 3C12 3 6 7 4 14c3 1 6 1 8-1-2 2-3 5-2 8 6-2 10-8 9-18Z"
              />
            </svg>
          ))}
        </div>
      )}

      <div className="pointer-events-auto absolute right-4 bottom-4 z-20 md:right-8 md:bottom-6">
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="border border-white/20 bg-black/60 px-3 py-1.5 text-xs tracking-wider text-gray-200 backdrop-blur-sm transition hover:border-amber-400 hover:text-amber-300"
        >
          {paused ? `Play ${labelTarget}` : `Pause ${labelTarget}`}
        </button>
      </div>
    </div>
  );
}
