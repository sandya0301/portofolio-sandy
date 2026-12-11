"use client";

import { useEffect, useRef } from "react";
import { createDrawable, createTimeline, stagger } from "animejs";

export function DesignToDevLine() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pathEl = root.querySelector<SVGPathElement>("[data-anime-path]");
    const arrowEl = root.querySelector<SVGPathElement>("[data-anime-arrow]");
    const nodeEls = root.querySelectorAll<SVGCircleElement>("[data-anime-node]");
    const labelEls = root.querySelectorAll<HTMLElement>("[data-anime-label]");

    if (!pathEl || !arrowEl || prefersReduced) {
      return;
    }

    let timeline: ReturnType<typeof createTimeline> | null = null;
    let hasPlayed = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasPlayed) return;
        hasPlayed = true;
        observer.disconnect();

        const mainDrawable = createDrawable(pathEl);
        const arrowDrawable = createDrawable(arrowEl);

        timeline = createTimeline({
          defaults: {
            ease: "outCubic",
          },
        });

        timeline
          .add(labelEls, {
            opacity: [0.35, 1],
            y: [6, 0],
            duration: 380,
            delay: stagger(110),
          })
          .add(
            mainDrawable,
            {
              draw: ["0 0", "0 1"],
              duration: 820,
              ease: "inOutCubic",
            },
            120
          )
          .add(
            nodeEls,
            {
              scale: [0, 1],
              opacity: [0, 1],
              duration: 320,
              delay: stagger(150),
            },
            260
          )
          .add(
            arrowDrawable,
            {
              draw: ["0 0", "0 1"],
              duration: 280,
            },
            860
          );
      },
      { threshold: 0.35 }
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      timeline?.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Design to Development workflow connection"
      className="rounded-lg border border-line bg-surface px-4 py-4 sm:px-5"
    >
      {/* Top Endpoint Labels */}
      <div className="flex items-center justify-between font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em]">
        <span data-anime-label="" className="font-semibold text-primary">
          Design
        </span>
        <span
          data-anime-label=""
          className="hidden sm:inline text-muted"
        >
          User Flow &bull; IA
        </span>
        <span
          data-anime-label=""
          className="hidden sm:inline text-muted"
        >
          Prototype
        </span>
        <span data-anime-label="" className="font-semibold text-ink">
          Development
        </span>
      </div>

      {/* Animated SVG Connector (Anime.js v5) */}
      <svg
        viewBox="0 0 420 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mt-2 h-7 w-full overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle static track guide */}
        <line
          x1="14"
          y1="16"
          x2="404"
          y2="16"
          stroke="var(--color-border)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Animated Cobalt path */}
        <path
          data-anime-path=""
          d="M 14 16 L 402 16"
          stroke="var(--color-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Sequential Nodes */}
        <circle
          data-anime-node=""
          cx="14"
          cy="16"
          r="4.5"
          fill="var(--color-primary)"
          style={{ transformOrigin: "14px 16px" }}
        />
        <circle
          data-anime-node=""
          cx="146"
          cy="16"
          r="3.5"
          fill="var(--color-surface)"
          stroke="var(--color-primary)"
          strokeWidth="2"
          style={{ transformOrigin: "146px 16px" }}
        />
        <circle
          data-anime-node=""
          cx="274"
          cy="16"
          r="3.5"
          fill="var(--color-surface)"
          stroke="var(--color-primary)"
          strokeWidth="2"
          style={{ transformOrigin: "274px 16px" }}
        />
        <circle
          data-anime-node=""
          cx="402"
          cy="16"
          r="4.5"
          fill="var(--color-ink)"
          style={{ transformOrigin: "402px 16px" }}
        />

        {/* Directional Arrowhead */}
        <path
          data-anime-arrow=""
          d="M 388 10 L 396 16 L 388 22"
          stroke="var(--color-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
