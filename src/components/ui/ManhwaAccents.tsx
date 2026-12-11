import { cn } from "@/lib/utils";

/**
 * Manhwa-inspired diagonal kinetic speedlines (Solo Leveling / action webtoon style)
 * Adapts cleanly to both Dark (Obsidian Cobalt) and Light (Drafting Paper) themes.
 */
export function ManhwaSpeedlines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none select-none text-primary/20 dark:text-primary/25",
        className
      )}
    >
      <path
        d="M340 12L175 177M356 44L232 168M298 6L110 194M240 10L92 158M350 96L242 204M322 152L264 210"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M318 14L198 134M276 8L150 134M344 72L264 152"
        stroke="#FACC15"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Crisp manhwa 4-point sparkle stars */}
      <path
        d="M294 52L297 61L306 64L297 67L294 76L291 67L282 64L291 61L294 52Z"
        fill="#FACC15"
        fillOpacity="0.65"
      />
      <path
        d="M226 112L228 118L234 120L228 122L226 128L224 122L218 120L224 118L226 112Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Classic Manhwa / Manga halftone dot screentone gradient cluster
 */
export function ManhwaHalftone({ className }: { className?: string }) {
  const dots: Array<{ cx: number; cy: number; r: number; opacity: number }> = [];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 8; col++) {
      const dist = row + col;
      const r = Math.max(1.1, 3.8 - dist * 0.28);
      const opacity = Math.max(0.12, 0.72 - dist * 0.065);
      dots.push({
        cx: 10 + col * 18,
        cy: 10 + row * 18,
        r,
        opacity,
      });
    }
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 156 116"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none select-none text-primary/30 dark:text-primary/35",
        className
      )}
    >
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          fill="currentColor"
          fillOpacity={d.opacity}
        />
      ))}
    </svg>
  );
}

/**
 * Manhwa / Webtoon angled chapter stamp & graphic SFX badge
 */
export function ManhwaStamp({
  code,
  label,
  className,
}: {
  code: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none inline-flex items-center gap-2 rounded-md border-2 border-ink/80 dark:border-primary/70 bg-[#FACC15] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111827] shadow-[3px_3px_0px_0px_var(--color-ink)] dark:shadow-[3px_3px_0px_0px_var(--color-primary)] -rotate-2",
        className
      )}
    >
      <span>{code}</span>
      <span className="opacity-50">{"//"}</span>
      <span>{label}</span>
    </div>
  );
}
