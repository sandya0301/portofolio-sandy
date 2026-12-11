"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Eye, Layers, MousePointer2, Scan } from "lucide-react";

const WORKFLOW_STEPS = [
  { id: "01", label: "Discover", note: "User needs & problem framing" },
  { id: "02", label: "Architect", note: "Sitemap & information flow" },
  { id: "03", label: "Prototype", note: "Interactive UI in Figma" },
  { id: "04", label: "Build", note: "Responsive HTML, CSS & Web" },
] as const;

export function DesignerPortraitFrame() {
  const [inspectMode, setInspectMode] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      {/* Tilted Gen Z Cobalt backplate layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl border border-blue-soft bg-blue-pale/45 -rotate-2 translate-x-2 translate-y-2"
      />

      {/* Main Figma Selection Artboard Frame */}
      <div className="relative z-10 rounded-xl border-[1.5px] border-primary bg-surface p-3.5 sm:p-4 shadow-[0_18px_40px_-18px_rgba(10,12,16,0.45)]">
        {/* 4 Figma Corner Resize Handles */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 rounded-[2px] border-[1.5px] border-primary bg-surface"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -right-1.5 h-3 w-3 rounded-[2px] border-[1.5px] border-primary bg-surface"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-[2px] border-[1.5px] border-primary bg-surface"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 rounded-[2px] border-[1.5px] border-primary bg-surface"
        />

        {/* Top Artboard Toolbar */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-primary">
            <Layers aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Frame 01 / Sandya</span>
          </div>

          {/* Interactive Figma Preview vs Inspect Toggle */}
          <button
            type="button"
            onClick={() => setInspectMode((v) => !v)}
            aria-pressed={inspectMode}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider font-semibold transition-colors ${
              inspectMode
                ? "border-primary bg-primary text-white"
                : "border-line bg-canvas text-body hover:border-primary hover:text-primary"
            }`}
          >
            {inspectMode ? (
              <>
                <Scan aria-hidden="true" className="h-3 w-3" />
                <span>Inspect On</span>
              </>
            ) : (
              <>
                <Eye aria-hidden="true" className="h-3 w-3" />
                <span>Inspect UI</span>
              </>
            )}
          </button>
        </div>

        {/* Harmonized Studio Portrait Container */}
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg border border-line bg-[#0A0C10]">
          {/* Subtle Cobalt Studio Ambient Backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_75%_22%,rgba(51,99,255,0.28),transparent_56%)] mix-blend-screen"
          />

          <Image
            src="/images/sandy/sandy-hero-editorial.jpg"
            alt="Sandya Hafifuddin Faristyo portrait"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 400px"
            className="object-cover object-top contrast-[1.06] saturate-[0.95] transition-transform duration-500 hover:scale-[1.02]"
          />

          {/* Bottom Editorial Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#0A0C10] via-[#0A0C10]/55 to-transparent"
          />

          {/* Floating Figma Multiplayer Cursor Tag */}
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5"
          >
            <MousePointer2 className="h-4 w-4 fill-[#3363FF] text-white drop-shadow" />
            <span className="rounded-md bg-[#3363FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-white shadow-sm">
              Sandya &bull; UI/UX
            </span>
          </motion.div>

          {/* Interactive Figma Inspect Mode Overlay */}
          <AnimatePresence>
            {inspectMode && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                aria-label="UI Design Spec Inspector Overlay"
                className="absolute inset-0 z-20 bg-[#0A0C10]/65 backdrop-blur-[1.5px] p-3.5 flex flex-col justify-between font-mono text-[10px] text-white"
              >
                {/* Top Grid & Padding Guides */}
                <div className="flex items-center justify-between border-b border-dashed border-[#60A5FA]/70 pb-2">
                  <span className="rounded bg-[#3363FF] px-1.5 py-0.5">
                    PAD: 16px
                  </span>
                  <span className="rounded bg-[#FACC15] px-1.5 py-0.5 font-bold text-[#111827]">
                    RADIUS: 12px
                  </span>
                </div>

                {/* Center Crosshair */}
                <div className="mx-auto rounded-md border border-[#60A5FA]/80 bg-[#0A0C10]/85 px-3 py-2 text-center space-y-1">
                  <p className="text-[#93C5FD]">AUTO LAYOUT // VERTICAL</p>
                  <p className="text-white font-semibold">
                    FONT: Plus Jakarta Sans
                  </p>
                  <div className="flex items-center justify-center gap-2 pt-0.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#3363FF]" />
                    <span>#3363FF</span>
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#FACC15]" />
                    <span>#FACC15</span>
                  </div>
                </div>

                {/* Bottom Spec Bar */}
                <div className="flex items-center justify-between border-t border-dashed border-[#60A5FA]/70 pt-2 text-[#CBD5E1]">
                  <span>RATIO 4:4.6</span>
                  <span>CONTRAST AAA</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Portrait Identity Bar */}
          <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2">
            <div>
              <p className="font-heading text-base font-bold text-white leading-tight">
                Sandya Hafifuddin
              </p>
              <p className="font-mono text-[10.5px] text-slate-300">
                SMK Telkom Sidoarjo &bull; SIJA
              </p>
            </div>
            <span className="rounded bg-[#3363FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
              380 &times; 440
            </span>
          </div>
        </div>

        {/* Interactive Compact 4-Step Designer Workflow Strip */}
        <div className="mt-3 space-y-2">
          <div
            role="tablist"
            aria-label="UI/UX Design to Web stages"
            className="grid grid-cols-4 gap-1 rounded-lg border border-line bg-canvas p-1"
          >
            {WORKFLOW_STEPS.map((step, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStep(idx)}
                  className={`relative rounded-md py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    isSelected
                      ? "text-white font-semibold"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-mini-step"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-primary"
                    />
                  )}
                  <span className="relative z-10">{step.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between px-1 font-mono text-[10.5px] text-muted">
            <span className="truncate text-ink/90">
              <span className="text-primary font-semibold">
                {WORKFLOW_STEPS[activeStep].id}
              </span>{" "}
              &mdash; {WORKFLOW_STEPS[activeStep].note}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
