"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Figma,
  Globe,
  HardDrive,
  Layers,
  Network,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Terminal,
  Workflow,
  PenTool,
} from "lucide-react";
import { skillGroups } from "@/data/skills";

type FilterCategory =
  | "all"
  | "design-product"
  | "web-development"
  | "systems-infrastructure"
  | "cloud-database";

interface DraggableTool {
  id: string;
  label: string;
  groupId: Exclude<FilterCategory, "all">;
  badge: string;
  tilt: number;
  icon:
    | "figma"
    | "pentool"
    | "layers"
    | "workflow"
    | "code"
    | "globe"
    | "terminal"
    | "network"
    | "cpu"
    | "database"
    | "cloud"
    | "shield"
    | "drive";
}

interface TilePhysics {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isDragging: boolean;
}

const DRAGGABLE_TOOLS: DraggableTool[] = [
  { id: "figma", label: "Figma", groupId: "design-product", badge: "Design", tilt: -3, icon: "figma" },
  { id: "figcraft", label: "FigCraft", groupId: "design-product", badge: "Design", tilt: 2.5, icon: "pentool" },
  { id: "uiux", label: "UI/UX", groupId: "design-product", badge: "Design", tilt: -1.8, icon: "layers" },
  { id: "ia", label: "User Flow", groupId: "design-product", badge: "Design", tilt: 3.2, icon: "workflow" },
  { id: "html", label: "HTML", groupId: "web-development", badge: "Web", tilt: -2.5, icon: "code" },
  { id: "css", label: "CSS", groupId: "web-development", badge: "Web", tilt: 2, icon: "globe" },
  { id: "js", label: "JavaScript", groupId: "web-development", badge: "Web", tilt: -3.2, icon: "code" },
  { id: "laravel", label: "Laravel", groupId: "web-development", badge: "Web", tilt: 1.8, icon: "layers" },
  { id: "linux", label: "Linux", groupId: "systems-infrastructure", badge: "Sys", tilt: -2, icon: "terminal" },
  { id: "net", label: "Network", groupId: "systems-infrastructure", badge: "Sys", tilt: 2.8, icon: "network" },
  { id: "esp32", label: "ESP32", groupId: "systems-infrastructure", badge: "IoT", tilt: -2.6, icon: "cpu" },
  { id: "mpy", label: "MicroPython", groupId: "systems-infrastructure", badge: "IoT", tilt: 2.4, icon: "terminal" },
  { id: "supabase", label: "Supabase", groupId: "cloud-database", badge: "Explored", tilt: -1.5, icon: "database" },
  { id: "postgres", label: "PostgreSQL", groupId: "cloud-database", badge: "Explored", tilt: 3, icon: "drive" },
  { id: "cloudinary", label: "Cloudinary", groupId: "cloud-database", badge: "Explored", tilt: -2.8, icon: "cloud" },
  { id: "cloudflare", label: "Cloudflare", groupId: "cloud-database", badge: "Explored", tilt: 1.6, icon: "shield" },
];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All (16)" },
  { id: "design-product", label: "Design" },
  { id: "web-development", label: "Web" },
  { id: "systems-infrastructure", label: "Systems" },
  { id: "cloud-database", label: "Cloud" },
];

const TILE_W = 112;
const TILE_H = 82;

function ToolIcon({ icon }: { icon: DraggableTool["icon"] }) {
  const cls = "h-5 w-5 text-primary pointer-events-none shrink-0";
  switch (icon) {
    case "figma":
      return <Figma aria-hidden="true" className={cls} />;
    case "pentool":
      return <PenTool aria-hidden="true" className={cls} />;
    case "layers":
      return <Layers aria-hidden="true" className={cls} />;
    case "workflow":
      return <Workflow aria-hidden="true" className={cls} />;
    case "code":
      return <Code2 aria-hidden="true" className={cls} />;
    case "globe":
      return <Globe aria-hidden="true" className={cls} />;
    case "terminal":
      return <Terminal aria-hidden="true" className={cls} />;
    case "network":
      return <Network aria-hidden="true" className={cls} />;
    case "cpu":
      return <Cpu aria-hidden="true" className={cls} />;
    case "database":
      return <Database aria-hidden="true" className={cls} />;
    case "cloud":
      return <Cloud aria-hidden="true" className={cls} />;
    case "shield":
      return <Shield aria-hidden="true" className={cls} />;
    case "drive":
      return <HardDrive aria-hidden="true" className={cls} />;
  }
}

export function ToolkitSandbox() {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const tileElsRef = useRef<Array<HTMLDivElement | null>>([]);
  const physicsRef = useRef<TilePhysics[]>([]);
  const dragInfoRef = useRef<{
    index: number;
    pointerId: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [isFlowing, setIsFlowing] = useState<boolean>(true);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

  const initPositions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = Math.max(320, canvas.clientWidth);
    const height = Math.max(360, canvas.clientHeight);
    const cols = width >= 768 ? 4 : width >= 480 ? 4 : 3;
    const rows = Math.ceil(DRAGGABLE_TOOLS.length / cols);
    const padX = 16;
    const padTop = 54;
    const padBottom = 46;
    const usableW = Math.max(TILE_W, width - padX * 2 - TILE_W);
    const usableH = Math.max(TILE_H, height - padTop - padBottom - TILE_H);

    physicsRef.current = DRAGGABLE_TOOLS.map((_, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const baseX =
        padX + (cols > 1 ? (col / (cols - 1)) * usableW : usableW / 2);
      const baseY =
        padTop + (rows > 1 ? (row / (rows - 1)) * usableH : usableH / 2);

      // Calmer, soothing ambient float so visitors stay comfortable while reading
      const speedX = 0.22 + (idx % 4) * 0.06;
      const speedY = (idx % 2 === 0 ? 1 : -1) * (0.1 + (idx % 3) * 0.04);

      return {
        x: Math.max(8, Math.min(width - TILE_W - 8, baseX)),
        y: Math.max(padTop, Math.min(height - padBottom - TILE_H, baseY)),
        vx: speedX,
        vy: speedY,
        isDragging: false,
      };
    });

    // Apply initial transforms immediately
    physicsRef.current.forEach((p, idx) => {
      const el = tileElsRef.current[idx];
      if (el) {
        el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${DRAGGABLE_TOOLS[idx].tilt}deg)`;
      }
    });
  }, []);

  // Respect prefers-reduced-motion on initial mount
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setIsFlowing(false);
    }
    initPositions();

    const onResize = () => initPositions();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [initPositions]);

  // Continuous ambient flowing animation loop
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const canvas = canvasRef.current;
      if (canvas && physicsRef.current.length > 0) {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const minY = 50;
        const maxY = Math.max(minY + 10, height - 42 - TILE_H);

        physicsRef.current.forEach((p, idx) => {
          if (p.isDragging) return;

          if (isFlowing) {
            p.x += p.vx;
            p.y += p.vy;

            // Smooth horizontal conveyor wrap so tiles feel like they continuously flow
            if (p.x > width + 16) {
              p.x = -TILE_W - 8;
            } else if (p.x < -TILE_W - 16) {
              p.x = width + 8;
            }

            // Gentle vertical boundary bounce
            if (p.y <= minY) {
              p.y = minY;
              p.vy = Math.abs(p.vy);
            } else if (p.y >= maxY) {
              p.y = maxY;
              p.vy = -Math.abs(p.vy);
            }

            // Softly settle any strong user toss back toward calm ambient speed
            const targetVx = 0.22 + (idx % 4) * 0.06;
            p.vx += (targetVx - p.vx) * 0.02;
            if (Math.abs(p.vy) > 0.35) {
              p.vy *= 0.95;
            }
          }

          const el = tileElsRef.current[idx];
          if (el) {
            el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${DRAGGABLE_TOOLS[idx].tilt}deg)`;
          }
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isFlowing]);

  const handlePointerDown = (
    idx: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const canvas = canvasRef.current;
    const p = physicsRef.current[idx];
    if (!canvas || !p) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = canvas.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    p.isDragging = true;
    setDraggingIndex(idx);

    dragInfoRef.current = {
      index: idx,
      pointerId: e.pointerId,
      offsetX: pointerX - p.x,
      offsetY: pointerY - p.y,
      lastX: pointerX,
      lastY: pointerY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragInfoRef.current;
    const canvas = canvasRef.current;
    if (!drag || !canvas || drag.pointerId !== e.pointerId) return;

    const p = physicsRef.current[drag.index];
    if (!p) return;

    const rect = canvas.getBoundingClientRect();
    const pointerX = e.clientX - rect.left;
    const pointerY = e.clientY - rect.top;

    const nextX = Math.max(
      4,
      Math.min(canvas.clientWidth - TILE_W - 4, pointerX - drag.offsetX)
    );
    const nextY = Math.max(
      48,
      Math.min(canvas.clientHeight - 40 - TILE_H, pointerY - drag.offsetY)
    );

    p.vx = (pointerX - drag.lastX) * 0.25;
    p.vy = (pointerY - drag.lastY) * 0.25;
    p.x = nextX;
    p.y = nextY;

    drag.lastX = pointerX;
    drag.lastY = pointerY;

    const el = tileElsRef.current[drag.index];
    if (el) {
      el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(0deg) scale(1.08)`;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragInfoRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const p = physicsRef.current[drag.index];
    if (p) {
      p.isDragging = false;
    }
    dragInfoRef.current = null;
    setDraggingIndex(null);
  };

  return (
    <div className="space-y-5">
      {/* Top Gen Z Control Bar: Category Filter + Flow Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter toolkit by category"
          className="inline-flex flex-wrap gap-1 rounded-lg border border-line bg-surface p-1"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="toolkit-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-primary"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsFlowing((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 font-mono text-[10.5px] uppercase tracking-wider text-ink hover:border-primary hover:text-primary transition-colors"
          >
            {isFlowing ? (
              <>
                <Pause aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                <span>Pause Flow</span>
              </>
            ) : (
              <>
                <Play aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                <span>Auto Flow</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={initPositions}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 font-mono text-[10.5px] uppercase tracking-wider text-body hover:border-primary hover:text-primary transition-colors"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Flowing Interactive Physics Canvas */}
      <div
        ref={canvasRef}
        className="relative h-[420px] sm:h-[440px] w-full overflow-hidden rounded-xl border border-line bg-surface bg-subtle-grid select-none touch-none"
      >
        {/* Top Canvas Telemetry Bar */}
        <div className="pointer-events-none absolute inset-x-4 top-3.5 z-20 flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>DRAG_TO_INTERACT {"//"} AUTO FLOW</span>
          </span>
          <span className="hidden sm:inline rounded-md border border-blue-soft bg-blue-pale px-2 py-0.5 text-[10px] font-semibold text-primary">
            GRAB &amp; TOSS ANY TILE
          </span>
        </div>

        {/* Flowing Draggable Tiles */}
        {DRAGGABLE_TOOLS.map((tool, idx) => {
          const isHighlighted =
            activeFilter === "all" || activeFilter === tool.groupId;
          const isBeingDragged = draggingIndex === idx;

          return (
            <div
              key={tool.id}
              ref={(el) => {
                tileElsRef.current[idx] = el;
              }}
              onPointerDown={(e) => handlePointerDown(idx, e)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{
                width: `${TILE_W}px`,
                height: `${TILE_H}px`,
                zIndex: isBeingDragged ? 50 : isHighlighted ? 15 : 5,
              }}
              className={`absolute top-0 left-0 flex flex-col items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 will-change-transform transition-[opacity,border-color,box-shadow] duration-150 ${
                isBeingDragged
                  ? "border-primary bg-canvas shadow-[6px_6px_0px_0px_var(--color-primary)] cursor-grabbing"
                  : isHighlighted
                    ? "border-line bg-canvas/95 hover:border-primary hover:shadow-[4px_4px_0px_0px_var(--color-primary)] cursor-grab"
                    : "border-line/40 bg-canvas/50 opacity-25 cursor-grab"
              }`}
            >
              <ToolIcon icon={tool.icon} />
              <span className="font-mono text-[10.5px] uppercase tracking-wider font-bold text-ink leading-tight text-center pointer-events-none">
                {tool.label}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-muted pointer-events-none">
                {tool.badge}
              </span>
            </div>
          );
        })}

        {/* Bottom Canvas Status Strip */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3 z-20 flex items-center justify-between border-t border-line/70 pt-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          <span>Interactive Studio Stream</span>
          <span className="text-primary font-semibold">
            {isFlowing ? "FLOW: LIVE" : "FLOW: PAUSED"}
          </span>
        </div>
      </div>

      {/* Compact 4-Column Gen Z Bento Exposure Strip (Honest Labels, Zero Percentages) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {skillGroups.map((group) => {
          const isSelected = activeFilter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() =>
                setActiveFilter((prev) =>
                  prev === group.id ? "all" : (group.id as FilterCategory)
                )
              }
              className={`text-left rounded-xl border p-4 transition-all duration-200 space-y-2 ${
                isSelected
                  ? "border-primary bg-blue-pale/40 shadow-[4px_4px_0px_0px_var(--color-primary)]"
                  : "border-line bg-surface hover:border-primary/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md border border-blue-soft bg-blue-pale px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider font-semibold text-primary">
                  {group.exposure}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {group.items.length} tools
                </span>
              </div>

              <h3 className="font-heading text-sm font-bold text-ink">
                {group.title}
              </h3>

              <p className="text-xs text-body leading-relaxed line-clamp-2">
                {group.summary}
              </p>

              {group.note && (
                <p className="pt-1 border-t border-line/70 font-mono text-[9.5px] text-muted leading-snug">
                  *Planning &amp; coursework exploration
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
