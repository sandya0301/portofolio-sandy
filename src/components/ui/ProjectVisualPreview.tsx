import Image from "next/image";
import type { FeaturedProject } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualPreviewProps {
  project: FeaturedProject;
  priority?: boolean;
  className?: string;
}

export function ProjectVisualPreview({
  project,
  priority = false,
  className,
}: ProjectVisualPreviewProps) {
  // Portrait mobile screenshot presented cleanly inside a balanced phone frame
  if (project.imagePath && project.imagePresentation === "mobile-frame") {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-canvas bg-subtle-grid p-4 sm:p-5 flex items-center justify-center",
          className
        )}
      >
        {/* Top-left subtle caption pill */}
        <span className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-blue-soft bg-surface/95 px-2.5 py-1 font-mono text-[10.5px] font-medium text-primary shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-primary"
          />
          Mobile Interface
        </span>

        {/* Centered Mobile Device Frame */}
        <div className="relative h-full max-h-[280px] aspect-[9/16] overflow-hidden rounded-[18px] border-[3px] border-ink/90 bg-navy shadow-[0_12px_28px_-10px_rgba(15,23,42,0.32)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02]">
          <Image
            src={project.imagePath}
            alt={`${project.name} mobile interface preview`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 180px, 220px"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  // Landscape screenshot with clean framing and subtle hover zoom
  if (project.imagePath) {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-surface",
          className
        )}
      >
        <Image
          src={project.imagePath}
          alt={`${project.name} project preview`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
          className={cn(
            "object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]",
            project.imagePosition === "center" ? "object-center" : "object-top"
          )}
        />
      </div>
    );
  }

  // Fallback CSS concept wireframe when no imagePath is configured
  return (
    <div
      role="img"
      aria-label={`${project.name} — ${project.previewLabel}`}
      className={cn(
        "relative min-h-[230px] sm:aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-canvas bg-subtle-grid p-4 sm:p-6 flex flex-col justify-between gap-3 select-none",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-soft bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-primary">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-primary"
          />
          {project.previewLabel}
        </span>
        <span className="font-mono text-[11px] text-muted tracking-wider uppercase">
          FIG.{project.number}
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-line/80 pt-2.5 font-mono text-[10.5px] text-muted">
        <span className="truncate">{project.status}</span>
        <span className="shrink-0">{project.tools.slice(0, 2).join(" • ")}</span>
      </div>
    </div>
  );
}
