import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import {
  type FeaturedProject,
  type ProjectGalleryItem,
  getNextFeaturedProject,
} from "@/data/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyGallery } from "@/components/ui/CaseStudyGallery";
import {
  ManhwaHalftone,
  ManhwaSpeedlines,
  ManhwaStamp,
} from "@/components/ui/ManhwaAccents";

interface ProjectCaseStudyProps {
  project: FeaturedProject;
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const nextProject = getNextFeaturedProject(project.slug);
  const { caseStudy } = project;

  // Build clickable compact visual cards (uses full gallery if provided, otherwise project cover)
  const visualCards: ProjectGalleryItem[] =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.imagePath
        ? [
            {
              src: project.imagePath,
              role: `${project.previewLabel} • ${project.status}`,
              title: project.name,
              caption: project.shortDescription,
              orientation: "landscape",
            },
          ]
        : [];

  return (
    <div id="case-study-top" className="relative flex flex-col overflow-x-clip">
      <article className="border-b border-line">
        {/* Compact Editorial Header with Manhwa Speedlines & Halftone Accents */}
        <header className="relative border-b border-line py-10 sm:py-14 overflow-hidden">
          <ManhwaSpeedlines className="absolute -top-2 right-0 w-72 sm:w-96 opacity-75" />
          <ManhwaHalftone className="absolute bottom-2 left-2 w-32 opacity-40" />

          <div className="container-editorial relative z-10 space-y-6">
            {/* Back Nav + Manhwa Chapter Stamp */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 font-mono text-xs uppercase tracking-wider font-medium text-body hover:border-primary hover:text-primary transition-colors"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Kembali ke Proyek</span>
              </Link>

              <ManhwaStamp
                code={`CH.${project.number}`}
                label={project.name}
              />
            </div>

            {/* Title & Concise Overview Card */}
            <div className="rounded-xl border border-line bg-surface/95 p-6 sm:p-8 shadow-[5px_5px_0px_0px_var(--color-border)] space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <SectionLabel
                  label={`PROYEK ${project.number} / ${project.category}`}
                />
                <span className="inline-flex items-center rounded-md border border-blue-soft bg-blue-pale px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                  {project.status}
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-ink leading-[1.15]">
                {project.fullTitle}
              </h1>

              <p className="max-w-3xl text-[15px] sm:text-base text-body leading-relaxed">
                {caseStudy.overview}
              </p>

              {/* Inline Metadata & Live Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted mr-1">
                    {project.toolsLabel}:
                  </span>
                  {project.tools.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <ButtonLink
                    href={project.liveUrl}
                    variant="primary"
                    size="sm"
                    external
                  >
                    <span>{project.liveLabel ?? "Buka Prototype"}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Compact Card-Based Case Study Body */}
        <div className="container-editorial relative py-12 sm:py-16 space-y-8">
          {/* 1. Compact Click-to-Zoom Visual Cards */}
          {visualCards.length > 0 && (
            <section aria-labelledby="cs-gallery-heading" className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-primary font-semibold">
                    01 / VISUAL SHOWCASE
                  </p>
                  <h2
                    id="cs-gallery-heading"
                    className="font-heading text-xl sm:text-2xl font-extrabold text-ink"
                  >
                    Pratinjau Layar (Klik Card untuk Perbesar)
                  </h2>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {visualCards.length} Tampilan Tersedia
                </span>
              </div>

              <CaseStudyGallery items={visualCards} />
            </section>
          )}

          {/* 2. Bento Row: Context & Goals/Jobdesk */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section
              aria-labelledby="cs-context-heading"
              className="rounded-xl border border-line bg-surface p-6 space-y-4"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary font-semibold">
                  02 / KONTEKS
                </p>
                <h2
                  id="cs-context-heading"
                  className="font-heading text-xl font-bold text-ink mt-1"
                >
                  Latar Belakang &amp; Masalah
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-body leading-relaxed">
                <p>{caseStudy.background}</p>
                <p className="pt-2 border-t border-line/70">
                  {caseStudy.problemContext}
                </p>
              </div>
            </section>

            <section
              aria-labelledby="cs-role-heading"
              className="rounded-xl border border-line bg-surface p-6 space-y-4"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary font-semibold">
                  03 / PERAN &amp; JOBDESK
                </p>
                <h2
                  id="cs-role-heading"
                  className="font-heading text-xl font-bold text-ink mt-1"
                >
                  Kontribusi Saya
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-body leading-relaxed">
                {caseStudy.roleSummary}
              </p>

              <ul className="space-y-2 pt-2 border-t border-line/70">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 3. Compact 3-Card Process Row */}
          <section aria-labelledby="cs-process-heading" className="space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary font-semibold">
                04 / PROSES KERJA
              </p>
              <h2
                id="cs-process-heading"
                className="font-heading text-xl font-bold text-ink mt-1"
              >
                Alur Perancangan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {caseStudy.process.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-xl border border-line bg-surface p-5 space-y-2 tactile-surface"
                >
                  <span className="inline-block rounded bg-blue-pale border border-blue-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-primary">
                    TAHAP {step.phase}
                  </span>
                  <h3 className="font-heading text-base font-bold text-ink leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-body leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Bento Row: Key Decisions & Status/Reflection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section
              aria-labelledby="cs-decisions-heading"
              className="lg:col-span-7 rounded-xl border border-line bg-surface p-6 space-y-4"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary font-semibold">
                  05 / KEPUTUSAN DESAIN
                </p>
                <h2
                  id="cs-decisions-heading"
                  className="font-heading text-xl font-bold text-ink mt-1"
                >
                  Keputusan Utama
                </h2>
              </div>

              <div className="divide-y divide-line">
                {caseStudy.decisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="py-3.5 first:pt-0 last:pb-0 space-y-1"
                  >
                    <h3 className="font-heading text-base font-bold text-ink">
                      {decision.title}
                    </h3>
                    <p className="text-sm text-body leading-relaxed">
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="cs-reflection-heading"
              className="lg:col-span-5 rounded-xl border border-line bg-surface p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-primary font-semibold">
                    06 / STATUS &amp; REFLEKSI
                  </p>
                  <h2
                    id="cs-reflection-heading"
                    className="font-heading text-xl font-bold text-ink mt-1"
                  >
                    Catatan &amp; Pembelajaran
                  </h2>
                </div>

                <div className="flex items-start gap-3 rounded-lg border border-blue-soft bg-blue-pale/70 p-4">
                  <Info
                    aria-hidden="true"
                    className="h-4 w-4 text-primary shrink-0 mt-0.5"
                  />
                  <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                    {caseStudy.statusNote}
                  </p>
                </div>

                <p className="text-sm text-body leading-relaxed">
                  {caseStudy.reflection}
                </p>
              </div>

              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-line">
                  {project.liveUrl && (
                    <ButtonLink
                      href={project.liveUrl}
                      variant="primary"
                      size="sm"
                      external
                    >
                      <span>{project.liveLabel ?? "Buka Prototype"}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </ButtonLink>
                  )}
                  {project.githubUrl && (
                    <ButtonLink
                      href={project.githubUrl}
                      variant="secondary"
                      size="sm"
                      external
                    >
                      <span>GitHub</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </ButtonLink>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </article>

      {/* Next Project Navigation */}
      <section
        aria-label="Navigasi studi kasus berikutnya"
        className="py-10 sm:py-12 bg-canvas"
      >
        <div className="container-editorial">
          <div className="rounded-xl border border-line bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                Studi Kasus Berikutnya &bull; {nextProject.number}
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-ink">
                {nextProject.name}
              </h2>
              <p className="text-sm text-body">{nextProject.category}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/#projects" variant="secondary" size="sm">
                <span>Semua Proyek</span>
              </ButtonLink>
              <ButtonLink
                href={`/work/${nextProject.slug}`}
                variant="primary"
                size="sm"
              >
                <span>Baca {nextProject.name}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <Footer backToTopHref="#case-study-top" />
    </div>
  );
}
