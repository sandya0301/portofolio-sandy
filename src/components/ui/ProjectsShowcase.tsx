"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Code2, X } from "lucide-react";
import {
  type AdditionalExploration,
  featuredProjects,
  moreExplorations,
} from "@/data/projects";
import { profileData } from "@/data/profile";
import { ProjectCard } from "@/components/ui/ProjectCard";

type WorkFilter = "all" | "design" | "architecture" | "web";

const WORK_FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "design", label: "UI/UX & Product" },
  { id: "architecture", label: "Architecture" },
  { id: "web", label: "Web Code" },
];

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [selectedExploration, setSelectedExploration] =
    useState<AdditionalExploration | null>(null);

  useEffect(() => {
    if (!selectedExploration) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedExploration(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedExploration]);

  const filteredFeatured = featuredProjects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "design") {
      return project.slug === "safetylog" || project.slug === "jhic";
    }
    if (filter === "architecture") {
      return project.slug === "skomda";
    }
    return false;
  });

  const showExplorations = filter === "all" || filter === "web";

  return (
    <div className="space-y-10">
      {/* Interactive Work Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by discipline"
        className="inline-flex flex-wrap gap-1.5 rounded-lg border border-line bg-surface p-1.5"
      >
        {WORK_FILTERS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.id)}
              className={`relative rounded-md px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                isActive
                  ? "text-white font-semibold"
                  : "text-muted hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="projects-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-primary"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Projects — Compact Medium 3-Column Grid */}
      <AnimatePresence mode="popLayout">
        {filteredFeatured.length > 0 && (
          <motion.div
            key={`featured-${filter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredFeatured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={index === 0}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Verified GitHub Code Explorations — Medium Cards with Image + Selengkapnya Modal */}
      <AnimatePresence mode="popLayout">
        {showExplorations && (
          <motion.div
            key={`github-${filter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`space-y-6 ${
              filteredFeatured.length > 0
                ? "pt-8 lg:pt-10 border-t border-line"
                : ""
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-ink">
                  Web Development Explorations
                </h3>
                <p className="text-sm text-muted">
                  Proyek web terverifikasi dari repositori{" "}
                  {profileData.githubHandle}.
                </p>
              </div>
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                <span>github.com/sandya0301</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {moreExplorations.map((item) => (
                <div key={item.repoName} className="group relative h-full">
                  {/* Subtle tilted backplate */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border border-blue-soft/60 bg-blue-pale/35 transition-transform duration-300 ease-out rotate-0 group-hover:rotate-1 group-hover:translate-x-1 group-hover:translate-y-1"
                  />

                  <article className="relative z-10 flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:border-primary">
                    {/* Optional Project Screenshot or Clean Code Header */}
                    {item.imagePath ? (
                      <button
                        type="button"
                        onClick={() => setSelectedExploration(item)}
                        aria-label={`Lihat detail ${item.name}`}
                        className="block p-3 pb-0 text-left"
                      >
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-line bg-canvas">
                          <Image
                            src={item.imagePath}
                            alt={`${item.name} screenshot`}
                            fill
                            sizes="(max-width: 768px) 100vw, 520px"
                            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="p-3 pb-0">
                        <div className="flex aspect-[16/9] w-full flex-col justify-between rounded-lg border border-line bg-canvas bg-subtle-grid p-4">
                          <div className="flex items-center justify-between font-mono text-[10.5px] text-muted">
                            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                              <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                              SOURCE REPOSITORY
                            </span>
                            <span>{item.repoName}</span>
                          </div>
                          <div className="space-y-1">
                            <p className="font-heading text-lg font-bold text-ink">
                              {item.name}
                            </p>
                            <p className="font-mono text-[11px] text-muted">
                              PHP &bull; Multi-Role CRUD &bull; Consultation Flow
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Compact Medium Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider text-muted">
                          <span>{item.category}</span>
                          <span className="rounded-md bg-canvas border border-line px-2 py-0.5 text-[10px]">
                            {item.status}
                          </span>
                        </div>

                        <h4 className="font-heading text-xl font-extrabold text-ink group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>

                        <p className="text-sm text-body leading-relaxed line-clamp-2">
                          {item.shortDescription}
                        </p>
                      </div>

                      <div className="space-y-3.5 pt-3 border-t border-line">
                        <div className="flex flex-wrap gap-1.5">
                          {item.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-canvas border border-line px-2 py-0.5 font-mono text-[10.5px] text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                          {item.technologies.length > 4 && (
                            <span className="rounded-md bg-canvas border border-line px-2 py-0.5 font-mono text-[10.5px] text-muted">
                              +{item.technologies.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedExploration(item)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider font-semibold text-white hover:bg-primary-dark transition-colors"
                          >
                            <span>Selengkapnya</span>
                            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>

                          <a
                            href={item.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-semibold text-primary hover:text-primary-dark transition-colors"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detail Modal for Exploration Projects (Penjelasan Lengkap + Jobdesk) */}
      <AnimatePresence>
        {selectedExploration && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exploration-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExploration(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-line bg-surface p-5 sm:p-7 shadow-[8px_8px_0px_0px_var(--color-primary)]"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                    {selectedExploration.category} {"//"} {selectedExploration.status}
                  </p>
                  <h3
                    id="exploration-modal-title"
                    className="font-heading text-2xl font-extrabold text-ink"
                  >
                    {selectedExploration.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedExploration(null)}
                  aria-label="Tutup detail proyek"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {selectedExploration.imagePath && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-line bg-canvas">
                    <Image
                      src={selectedExploration.imagePath}
                      alt={`${selectedExploration.name} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Penjelasan Proyek
                  </h4>
                  <p className="text-sm sm:text-[15px] text-body leading-relaxed">
                    {selectedExploration.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Peran &amp; Jobdesk
                  </h4>
                  <ul className="space-y-2">
                    {selectedExploration.contributions.map((task) => (
                      <li
                        key={task}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                        />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted">
                    Teknologi
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedExploration.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={selectedExploration.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-mono text-xs uppercase tracking-wider font-semibold text-white hover:bg-primary-dark transition-colors"
                  >
                    <span>Buka Repositori GitHub</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedExploration(null)}
                    className="rounded-lg border border-line bg-canvas px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-body hover:text-ink transition-colors"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
