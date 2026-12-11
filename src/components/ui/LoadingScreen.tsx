"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// In-memory module flag: resets on every full browser refresh (F5),
// while staying true during client-side Next.js route transitions.
let hasPlayedThisLoad = false;

const CLOSED_TEETH_COUNT = 28;
const OPEN_TEETH_PER_SIDE = 14;

function BlueSheetFace({ side }: { side: "left" | "right" }) {
  return (
    <div className="relative h-full w-full bg-electric-grid text-white">
      {/* Subtle directional vignette for fabric depth */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          side === "left"
            ? "bg-gradient-to-r from-black/15 via-transparent to-black/10"
            : "bg-gradient-to-l from-black/15 via-transparent to-black/10"
        }`}
      />

      {/* Synchronized typography on both halves so the sheet physically splits apart */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col justify-between px-6 py-7 sm:px-12 sm:py-10">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-[2px] bg-[#FACC15]" />
            <span>SANDYA.F / PORTFOLIO</span>
          </span>
          <span className="hidden sm:inline text-white/80">
            UNZIP THE EXPERIENCE
          </span>
        </div>

        <div className="mx-auto max-w-2xl text-center px-4">
          <div className="inline-block rounded-lg border-2 border-white/30 bg-[#1D4ED8]/90 px-5 py-3.5 shadow-[0_10px_30px_rgba(11,18,32,0.22)]">
            <p className="font-heading text-xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white">
              SOMETHING CREATIVE IS OPENING.
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/80">
          <span>SIDOARJO, ID</span>
          <span>CLICK TO SKIP</span>
        </div>
      </div>
    </div>
  );
}

export function LoadingScreen() {
  const [visible, setVisible] = useState<boolean>(!hasPlayedThisLoad);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  const rafRef = useRef<number>(0);
  const timersRef = useRef<number[]>([]);
  const skippedRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    window.cancelAnimationFrame(rafRef.current);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishIntro = useCallback(() => {
    clearAllTimers();
    hasPlayedThisLoad = true;
    setVisible(false);
  }, [clearAllTimers]);

  const startSequence = useCallback(
    (forceReplay = false) => {
      clearAllTimers();
      skippedRef.current = false;

      if (!forceReplay && hasPlayedThisLoad) {
        setVisible(false);
        return;
      }

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setReducedMotion(prefersReduced);
      setVisible(true);
      setProgress(0);

      if (prefersReduced) {
        const t = window.setTimeout(() => {
          finishIntro();
        }, 650);
        timersRef.current.push(t);
        return;
      }

      // Phase 1: Hold closed blue sheet briefly so visitor sees the closed zipper (0ms -> 380ms)
      const startUnzipTimer = window.setTimeout(() => {
        if (skippedRef.current) return;

        // Phase 2: Smooth 1100ms zipper pull from top to bottom + full panel separation
        const unzipDuration = 1120;
        const startTime = performance.now();

        const animateZip = (now: number) => {
          if (skippedRef.current) return;
          const elapsed = now - startTime;
          const raw = Math.min(1, elapsed / unzipDuration);

          // Tactile zipper ease: decisive start, smooth glide, clean finish
          const eased =
            raw < 0.5
              ? 4 * raw * raw * raw
              : 1 - Math.pow(-2 * raw + 2, 3) / 2;

          setProgress(eased);

          if (raw < 1) {
            rafRef.current = window.requestAnimationFrame(animateZip);
          } else {
            // Phase 3: Brief welcome beat (480ms), then fade cleanly into Hero
            const exitTimer = window.setTimeout(() => {
              finishIntro();
            }, 480);
            timersRef.current.push(exitTimer);
          }
        };

        rafRef.current = window.requestAnimationFrame(animateZip);
      }, 380);

      timersRef.current.push(startUnzipTimer);
    },
    [clearAllTimers, finishIntro]
  );

  useEffect(() => {
    startSequence(false);

    const handleReplay = () => {
      startSequence(true);
    };

    window.addEventListener("sandya:replay-intro", handleReplay);
    return () => {
      clearAllTimers();
      window.removeEventListener("sandya:replay-intro", handleReplay);
    };
  }, [clearAllTimers, startSequence]);

  const handleQuickDismiss = () => {
    if (skippedRef.current) return;
    skippedRef.current = true;
    setProgress(1);
    finishIntro();
  };

  // --- Physical V-Split Geometry (viewBox coordinates 0..100) ---
  // Pull tab starts near top (y = 5) and travels to y = 104
  const pullY = 5 + progress * 99;
  const clampedPullY = Math.min(100, pullY);

  // Top of the V opens immediately as pull tab moves down
  const topOpenSpread = Math.min(56, progress * 76);
  const leftTopX = Math.max(-4, 50 - topOpenSpread);
  const rightTopX = Math.min(104, 50 + topOpenSpread);

  // Bottom seam also sweeps outward cleanly in the final 35% of the pull
  const bottomSweep = Math.max(0, (progress - 0.65) / 0.35) * 55;
  const leftBottomX = Math.max(-4, 50 - bottomSweep);
  const rightBottomX = Math.min(104, 50 + bottomSweep);

  // Left and Right Blue Sheet clip-paths
  const leftClipPath = `polygon(0% 0%, ${Math.max(0, leftTopX).toFixed(2)}% 0%, ${Math.max(0, leftBottomX).toFixed(2)}% ${clampedPullY.toFixed(2)}%, ${Math.max(0, leftBottomX).toFixed(2)}% 100%, 0% 100%)`;
  const rightClipPath = `polygon(${Math.min(100, rightTopX).toFixed(2)}% 0%, 100% 0%, 100% 100%, ${Math.min(100, rightBottomX).toFixed(2)}% 100%, ${Math.min(100, rightBottomX).toFixed(2)}% ${clampedPullY.toFixed(2)}%)`;

  const welcomeOpacity = reducedMotion
    ? 1
    : Math.min(1, Math.max(0, (progress - 0.08) * 1.4));

  const showZipper = progress < 0.98;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="signature-loader"
          role="status"
          aria-live="polite"
          aria-label="Unzipping Sandya's digital portfolio"
          onClick={handleQuickDismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-hidden select-none cursor-pointer"
        >
          {/* LAYER 1 (BEHIND THE ZIPPER): Revealed Welcome Space */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B1220]/96 px-6 text-center"
            style={{ opacity: welcomeOpacity }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-dark-grid opacity-70"
            />
            <div
              style={{
                opacity: welcomeOpacity,
                transform: `translate3d(0, ${(1 - welcomeOpacity) * 16}px, 0) scale(${0.96 + welcomeOpacity * 0.04})`,
              }}
              className="relative z-10 max-w-2xl space-y-3.5 will-change-transform"
            >
              <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#FACC15]">
                WELCOME TO MY DIGITAL SPACE
              </p>
              <p className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-snug">
                I&apos;M SANDYA &mdash; UI/UX DESIGNER &amp; WEB DEVELOPMENT
                ENTHUSIAST
              </p>
            </div>
          </div>

          {/* LAYER 2 (TWO BLUE FABRIC PANELS THAT PHYSICALLY SPLIT APART) */}
          {!reducedMotion && (
            <>
              {/* Left Blue Panel */}
              <div
                aria-hidden="true"
                style={{
                  clipPath: leftClipPath,
                  transform: `translate3d(${(-progress * 10).toFixed(2)}px, 0, 0)`,
                }}
                className="absolute inset-0 z-10 will-change-[clip-path,transform]"
              >
                <BlueSheetFace side="left" />
              </div>

              {/* Right Blue Panel */}
              <div
                aria-hidden="true"
                style={{
                  clipPath: rightClipPath,
                  transform: `translate3d(${(progress * 10).toFixed(2)}px, 0, 0)`,
                }}
                className="absolute inset-0 z-10 will-change-[clip-path,transform]"
              >
                <BlueSheetFace side="right" />
              </div>

              {/* LAYER 3: Full-Viewport Crisp SVG Zipper Seam Tape & Teeth */}
              {showZipper && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
                >
                  {/* Left Opening Zipper Tape (Dark Navy fabric edge + Yellow dashed teeth) */}
                  {progress > 0.01 && (
                    <>
                      <line
                        x1={leftTopX}
                        y1="0"
                        x2={leftBottomX}
                        y2={clampedPullY}
                        stroke="#0B1220"
                        strokeWidth="1.4"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: "14px" }}
                      />
                      <line
                        x1={leftTopX}
                        y1="0"
                        x2={leftBottomX}
                        y2={clampedPullY}
                        stroke="#FACC15"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: "6px" }}
                      />
                    </>
                  )}

                  {/* Right Opening Zipper Tape (Dark Navy fabric edge + Yellow dashed teeth) */}
                  {progress > 0.01 && (
                    <>
                      <line
                        x1={rightTopX}
                        y1="0"
                        x2={rightBottomX}
                        y2={clampedPullY}
                        stroke="#0B1220"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: "14px" }}
                      />
                      <line
                        x1={rightTopX}
                        y1="0"
                        x2={rightBottomX}
                        y2={clampedPullY}
                        stroke="#FACC15"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: "6px" }}
                      />
                    </>
                  )}

                  {/* Closed Center Zipper Track Below Pull Tab */}
                  {clampedPullY < 100 && (
                    <>
                      <line
                        x1={leftBottomX}
                        y1={clampedPullY}
                        x2={leftBottomX}
                        y2="100"
                        stroke="#0B1220"
                        vectorEffect="non-scaling-stroke"
                        style={{ strokeWidth: "20px" }}
                      />
                      {/* Interlocked alternating yellow teeth along closed seam */}
                      {Array.from({ length: CLOSED_TEETH_COUNT }).map((_, i) => {
                        const ty = (i / CLOSED_TEETH_COUNT) * 100;
                        if (ty < clampedPullY) return null;
                        const isLeft = i % 2 === 0;
                        return (
                          <line
                            key={i}
                            x1={isLeft ? leftBottomX - 0.55 : leftBottomX}
                            y1={ty}
                            x2={isLeft ? leftBottomX : leftBottomX + 0.55}
                            y2={ty}
                            stroke="#FACC15"
                            vectorEffect="non-scaling-stroke"
                            style={{ strokeWidth: "5px" }}
                          />
                        );
                      })}
                    </>
                  )}

                  {/* Subtle diagonal metallic sheen ticks on open tape */}
                  {progress > 0.04 &&
                    Array.from({ length: OPEN_TEETH_PER_SIDE }).map((_, i) => {
                      const frac = (i + 0.5) / OPEN_TEETH_PER_SIDE;
                      const lx = leftTopX + (leftBottomX - leftTopX) * frac;
                      const rx = rightTopX + (rightBottomX - rightTopX) * frac;
                      const y = clampedPullY * frac;
                      return (
                        <g key={`open-${i}`}>
                          <circle
                            cx={lx}
                            cy={y}
                            r="0.22"
                            fill="#FACC15"
                          />
                          <circle
                            cx={rx}
                            cy={y}
                            r="0.22"
                            fill="#FACC15"
                          />
                        </g>
                      );
                    })}
                </svg>
              )}

              {/* LAYER 4: Precision SVG Zipper Slider & Pull Tab */}
              {showZipper && (
                <div
                  aria-hidden="true"
                  style={{
                    left: `${((leftBottomX + rightBottomX) / 2).toFixed(2)}%`,
                    top: `${pullY.toFixed(2)}%`,
                    transform: "translate3d(-50%, -18%, 0)",
                  }}
                  className="pointer-events-none absolute z-30 will-change-transform"
                >
                  <svg
                    width="44"
                    height="76"
                    viewBox="0 0 44 76"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="drop-shadow-[0_10px_18px_rgba(11,18,32,0.55)]"
                  >
                    {/* Slider Body */}
                    <rect
                      x="8"
                      y="2"
                      width="28"
                      height="28"
                      rx="6"
                      fill="#0B1220"
                      stroke="#FACC15"
                      strokeWidth="2.6"
                    />
                    {/* Center Lock Pin */}
                    <rect
                      x="18"
                      y="10"
                      width="8"
                      height="12"
                      rx="2"
                      fill="#FACC15"
                    />
                    {/* Hinge Ring */}
                    <rect
                      x="19"
                      y="26"
                      width="6"
                      height="9"
                      rx="2"
                      fill="#0B1220"
                    />
                    {/* Tapered Yellow Pull Tab */}
                    <path
                      d="M12 34C12 32.3431 13.3431 31 15 31H29C30.6569 31 32 32.3431 32 34L29 67C28.7 70.6 25.8 73.5 22.2 73.5H21.8C18.2 73.5 15.3 70.6 15 67L12 34Z"
                      fill="#FACC15"
                      stroke="#0B1220"
                      strokeWidth="2.6"
                    />
                    {/* Grip Ridges */}
                    <line
                      x1="16.5"
                      y1="39"
                      x2="27.5"
                      y2="39"
                      stroke="#0B1220"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <line
                      x1="17"
                      y1="44.5"
                      x2="27"
                      y2="44.5"
                      stroke="#0B1220"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    {/* Pull Tab Cutout Hole */}
                    <rect
                      x="18"
                      y="51"
                      width="8"
                      height="14"
                      rx="4"
                      fill="#0B1220"
                    />
                  </svg>
                </div>
              )}
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
