import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { FeaturedProject } from "@/data/projects";
import { ProjectVisualPreview } from "@/components/ui/ProjectVisualPreview";

interface ProjectCardProps {
  project: FeaturedProject;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const caseStudyHref = `/work/${project.slug}`;

  return (
    <div className="group relative h-full">
      {/* Subtle Gen Z tilted stacked accent layer behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl border border-blue-soft/60 bg-blue-pale/40 transition-transform duration-300 ease-out rotate-0 group-hover:-rotate-2 group-hover:translate-x-1 group-hover:translate-y-1"
      />

      <article className="relative z-10 flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:border-primary">
        {/* Compact Visual Preview */}
        <Link
          href={caseStudyHref}
          aria-label={`Lihat detail ${project.name}`}
          className="block p-3 pb-0 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <ProjectVisualPreview project={project} priority={priority} />
        </Link>

        {/* Concise Medium Card Body */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-4">
          <div className="space-y-2.5">
            {/* Index & Status */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-muted">
                {project.number} {"//"} {project.category.split("/")[0].trim()}
              </span>
              <span className="inline-flex items-center rounded-md border border-blue-soft bg-blue-pale px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider font-semibold text-primary">
                {project.status}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-heading text-xl font-extrabold tracking-tight text-ink leading-snug">
              <Link
                href={caseStudyHref}
                className="transition-colors duration-200 group-hover:text-primary"
              >
                {project.name}
              </Link>
            </h3>

            {/* Short Concise Summary Only */}
            <p className="text-sm text-body leading-relaxed line-clamp-2">
              {project.shortDescription}
            </p>
          </div>

          {/* Tools & Selengkapnya CTA */}
          <div className="space-y-3.5 pt-3 border-t border-line">
            <div className="flex flex-wrap gap-1.5">
              {project.tools.slice(0, 3).map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10.5px] text-ink"
                >
                  {tool}
                </span>
              ))}
              {project.tools.length > 3 && (
                <span className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10.5px] text-muted">
                  +{project.tools.length - 3}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <Link
                href={caseStudyHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                <span>Selengkapnya</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  <span>Live App</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
