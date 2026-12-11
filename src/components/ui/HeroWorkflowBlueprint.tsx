"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Layers, LayoutGrid, Compass, Code2 } from "lucide-react";
import { profileData } from "@/data/profile";

interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  title: string;
  summary: string;
  artifacts: string[];
  exampleRef: string;
  icon: "discover" | "architect" | "prototype" | "implement";
}

const STAGES: WorkflowStage[] = [
  {
    id: "discover",
    step: "01",
    label: "Discover",
    title: "Framing user needs & context",
    summary:
      "Mapping who uses the product, what slows them down, and which information matters first before opening any design tool.",
    artifacts: ["Problem Framing", "Audience Mapping", "Feature Scope"],
    exampleRef: "Applied in SafetyLog & JHIC",
    icon: "discover",
  },
  {
    id: "architect",
    step: "02",
    label: "Architect",
    title: "Structuring flows & hierarchy",
    summary:
      "Organizing sitemaps, navigation trees, and multi-audience journeys so complex content feels effortless to scan.",
    artifacts: ["Sitemap", "User Flow", "Information Architecture"],
    exampleRef: "Applied in JHIC & Skomda",
    icon: "architect",
  },
  {
    id: "prototype",
    step: "03",
    label: "Prototype",
    title: "Crafting clear interactive UI",
    summary:
      "Building crisp wireframes, high-contrast components, and clickable mobile/web prototypes in Figma and FigCraft.",
    artifacts: ["Wireframes", "UI Components", "Clickable Prototype"],
    exampleRef: "Applied in SafetyLog & JHIC",
    icon: "prototype",
  },
  {
    id: "implement",
    step: "04",
    label: "Implement",
    title: "Translating design into web",
    summary:
      "Bridging design decisions into semantic HTML, responsive CSS, JavaScript, and structured web applications.",
    artifacts: ["Responsive Layout", "Semantic Markup", "Web Exploration"],
    exampleRef: "Applied in Siaga Bencana & TaniPintar",
    icon: "implement",
  },
];

function StageIcon({ kind }: { kind: WorkflowStage["icon"] }) {
  switch (kind) {
    case "discover":
      return <Compass aria-hidden="true" className="h-4 w-4 text-primary" />;
    case "architect":
      return <LayoutGrid aria-hidden="true" className="h-4 w-4 text-primary" />;
    case "prototype":
      return <Layers aria-hidden="true" className="h-4 w-4 text-primary" />;
    case "implement":
      return <Code2 aria-hidden="true" className="h-4 w-4 text-primary" />;
  }
}

export function HeroWorkflowBlueprint() {
  const [activeId, setActiveId] = useState<string>(STAGES[0].id);
  const current = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <div
      aria-label="Interactive design-to-code workflow blueprint"
      className="relative rounded-xl border border-line bg-surface p-5 sm:p-6 shadow-[6px_6px_0px_0px_var(--color-border)]"
    >
      {/* Top Studio Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-line">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary font-heading text-base font-extrabold text-white tracking-tight">
            {profileData.initials}
          </div>
          <div>
            <p className="font-heading text-sm font-bold text-ink leading-tight">
              {profileData.fullName}
            </p>
            <p className="font-mono text-[11px] text-muted">
              {profileData.school} &bull; {profileData.programShort}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-blue-soft bg-blue-pale px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          INTERACTIVE
        </span>
      </div>

      {/* Interactive 4-Step Workflow Tabs */}
      <div
        role="tablist"
        aria-label="Design and development process stages"
        className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-lg border border-line bg-canvas p-1"
      >
        {STAGES.map((stage) => {
          const isActive = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(stage.id)}
              className={`relative rounded-md px-2.5 py-2 font-mono text-[10.5px] uppercase tracking-wider transition-colors ${
                isActive ? "text-white font-semibold" : "text-muted hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-stage-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-primary"
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-1">
                <span>{stage.step}</span>
                <span className="hidden min-[380px]:inline">{stage.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Stage Blueprint Panel */}
      <div className="mt-4 min-h-[190px] rounded-lg border border-line bg-canvas bg-subtle-grid p-4 sm:p-5 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-primary font-semibold">
                <StageIcon kind={current.icon} />
                STAGE {current.step} {"//"} {current.label}
              </span>
              <span className="font-mono text-[10px] text-muted">
                {current.step} / 04
              </span>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-heading text-lg font-bold text-ink leading-snug">
                {current.title}
              </h2>
              <p className="text-xs sm:text-[13.5px] text-body leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {current.artifacts.map((artifact) => (
                <span
                  key={artifact}
                  className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[10.5px] text-ink"
                >
                  {artifact}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 pt-3 border-t border-line/80 flex items-center justify-between font-mono text-[10.5px] text-muted">
          <span>{current.exampleRef}</span>
          <span className="text-primary">CLICK STAGES &uarr;</span>
        </div>
      </div>

      {/* Bottom Tagline */}
      <p className="mt-4 font-mono text-[11px] text-muted leading-snug">
        &ldquo;{profileData.tagline}&rdquo;
      </p>
    </div>
  );
}
