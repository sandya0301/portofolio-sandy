"use client";

import { motion } from "motion/react";

export function AnimatedSignature() {
  // Hand-traced directly from Sandya's real handwritten signature
  const strokes = [
    {
      // Sharp sweeping S-loop + diagonal tail
      d: "M 34 106 L 166 48 C 176 44 178 49 169 54 L 84 94 C 66 102 74 111 100 107 C 121 104 137 104 134 112 C 131 119 102 132 46 144",
      width: 3.4,
      accent: false,
      duration: 0.72,
      delay: 0.05,
    },
    {
      // Flowing cursive middle strokes
      d: "M 124 108 L 168 91 C 173 89 170 97 176 94 C 181 91 184 82 188 80 C 190 79 186 95 192 92 C 198 89 203 78 208 76 C 211 75 206 93 214 89",
      width: 3.1,
      accent: false,
      duration: 0.55,
      delay: 0.55,
    },
    {
      // Signature dot beneath middle stroke
      d: "M 164 107 L 165.5 107.5",
      width: 4.2,
      accent: true,
      duration: 0.14,
      delay: 0.95,
    },
    {
      // Tall sharp ascender slash + final loop
      d: "M 244 34 L 194 115 M 226 73 L 207 106 C 218 96 232 82 238 80 C 242 78 228 100 236 96 C 246 90 258 78 264 74 C 268 72 252 103 238 119",
      width: 3.2,
      accent: false,
      duration: 0.65,
      delay: 1.0,
    },
    {
      // Dramatic diagonal signature underline flourish
      d: "M 156 158 C 194 134 242 108 298 84",
      width: 3.4,
      accent: true,
      duration: 0.55,
      delay: 1.48,
    },
  ];

  return (
    <div className="pt-1" aria-label="Handwritten signature of Sandya">
      <svg
        viewBox="0 0 330 176"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-52 sm:w-60 h-auto text-ink overflow-visible"
      >
        {strokes.map((stroke) => (
          <motion.path
            key={stroke.d}
            d={stroke.d}
            stroke={stroke.accent ? "var(--color-primary)" : "currentColor"}
            strokeWidth={stroke.width}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{
              duration: stroke.duration,
              delay: stroke.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </svg>
    </div>
  );
}
