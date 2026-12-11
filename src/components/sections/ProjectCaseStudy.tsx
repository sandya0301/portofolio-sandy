import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import {
  type FeaturedProject,
  getNextFeaturedProject,
} from "@/data/projects";
import { ProjectVisualPreview } from "@/components/ui/ProjectVisualPreview";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";

interface ProjectCaseStudyProps {
  project: FeaturedProject;
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const nextProject = getNextFeaturedProject(project.slug);
  const { caseStudy } = project;
  const hasGallery = Boolean(project.gallery && project.gallery.length > 0);

  return (
    <div id="case-study-top" className="flex flex-col">
      {/* Top Breadcrumb & Overview Hero */}
      <article className="border-b border-line">
        <header className="border-b border-line py-10 sm:py-14 lg:py-16">
          <div className="container-editorial space-y-8">
            {/* Back Navigation */}
            <div>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 font-mono text-xs uppercase tracking-wider font-medium text-body hover:border-primary hover:text-primary transition-colors duration-200"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Kembali ke Proyek</span>
              </Link>
            </div>

            {/* Project Title & Status */}
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <SectionLabel
                  label={`PROYEK ${project.number} / ${project.category}`}
                />
                <span className="inline-flex items-center rounded-md border border-blue-soft bg-blue-pale px-2.5 py-0.5 font-mono text-xs font-semibold text-primary">
                  {project.status}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink leading-[1.12]">
                {project.fullTitle}
              </h1>

              <p className="text-base sm:text-lg text-body leading-relaxed">
                {caseStudy.overview}
              </p>

              {project.liveUrl && (
                <div className="pt-1">
                  <ButtonLink
                    href={project.liveUrl}
                    variant="primary"
                    size="sm"
                    external
                  >
                    <span>{project.liveLabel ?? "Buka Prototype"}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </ButtonLink>
                </div>
              )}
            </div>

            {/* Quick Metadata Bar */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 rounded-xl border border-line bg-surface p-5 sm:p-6">
              <div className="space-y-1">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Kategori
                </dt>
                <dd className="text-sm font-semibold text-ink">
                  {project.category}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Status Saat Ini
                </dt>
                <dd className="text-sm font-semibold text-primary">
                  {project.status}
                </dd>
              </div>

              <div className="space-y-1.5">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  {project.toolsLabel}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {project.tools.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {/* Primary Visual Cover Frame */}
            <div className="max-w-4xl">
              <ProjectVisualPreview project={project} priority />
            </div>
          </div>
        </header>

        {/* Main Editorial Case Study Body */}
        <div className="container-editorial py-14 sm:py-16 lg:py-20 space-y-14 lg:space-y-16">
          {/* 01: Background & Problem Context */}
          <section
            aria-labelledby="cs-context-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary font-semibold">
                01 / KONTEKS
              </p>
              <h2
                id="cs-context-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Latar Belakang &amp; Masalah
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Latar Belakang Proyek
                </h3>
                <p className="text-[15.5px] sm:text-base text-body leading-[1.75]">
                  {caseStudy.background}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Masalah yang Dipecahkan
                </h3>
                <p className="text-[15.5px] sm:text-base text-body leading-[1.75]">
                  {caseStudy.problemContext}
                </p>
              </div>
            </div>
          </section>

          {/* Optional Multi-Screen Interface Gallery (e.g. SafetyLog Supervisor + Pelapor + QR) */}
          {hasGallery && project.gallery && (
            <>
              <hr className="border-line" />
              <section
                aria-labelledby="cs-gallery-heading"
                className="space-y-8"
              >
                <div className="space-y-2 max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary font-semibold">
                    KEY SCREENS {"//"} INTERFACE SHOWCASE
                  </p>
                  <h2
                    id="cs-gallery-heading"
                    className="font-heading text-2xl sm:text-3xl font-bold text-ink"
                  >
                    Tampilan Layar Utama &amp; Alur Pengguna
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((item) => (
                    <figure
                      key={item.src}
                      className={`overflow-hidden rounded-xl border border-line bg-surface p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                        item.orientation === "landscape" ? "md:col-span-2" : ""
                      }`}
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-lg border border-line bg-canvas ${
                          item.orientation === "landscape"
                            ? "aspect-[16/9]"
                            : "aspect-[4/4.8] flex items-center justify-center bg-subtle-grid p-4"
                        }`}
                      >
                        {item.orientation === "landscape" ? (
                          <Image
                            src={item.src}
                            alt={item.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 960px"
                            className="object-cover object-top"
                          />
                        ) : (
                          <div className="relative h-full aspect-[9/19] overflow-hidden rounded-[18px] border-[3px] border-ink/90 bg-white shadow-[0_12px_28px_-10px_rgba(10,12,16,0.35)]">
                            <Image
                              src={item.src}
                              alt={item.title}
                              fill
                              sizes="(max-width: 768px) 60vw, 280px"
                              className="object-cover object-top"
                            />
                          </div>
                        )}
                      </div>

                      <figcaption className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                          {item.role}
                        </p>
                        <h3 className="font-heading text-lg font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="text-sm text-body leading-relaxed">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            </>
          )}

          <hr className="border-line" />

          {/* 02: Goals & My Role */}
          <section
            aria-labelledby="cs-role-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary font-semibold">
                02 / TUJUAN &amp; PERAN
              </p>
              <h2
                id="cs-role-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Tujuan &amp; Jobdesk Saya
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-3">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Tujuan Proyek
                </h3>
                <ul className="space-y-2.5">
                  {caseStudy.goals.map((goal) => (
                    <li
                      key={goal}
                      className="flex items-start gap-3 text-[15.5px] sm:text-base text-body leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                      />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-line bg-surface p-6 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    Peran Saya
                  </h3>
                  <p className="text-sm sm:text-[15px] text-body leading-relaxed">
                    {caseStudy.roleSummary}
                  </p>
                </div>

                <div className="pt-3 border-t border-line/80">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted mb-2.5">
                    Kontribusi &amp; Jobdesk
                  </p>
                  <ul className="space-y-2">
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
                </div>
              </div>
            </div>
          </section>

          <hr className="border-line" />

          {/* 03: Process */}
          <section
            aria-labelledby="cs-process-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary font-semibold">
                03 / PROSES
              </p>
              <h2
                id="cs-process-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Pendekatan &amp; Alur Kerja
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {caseStudy.process.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-xl border border-line bg-surface p-5 space-y-2.5"
                >
                  <span className="font-mono text-xs font-semibold text-primary">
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

          <hr className="border-line" />

          {/* 04: Design / Technical Decisions */}
          <section
            aria-labelledby="cs-decisions-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary font-semibold">
                04 / KEPUTUSAN
              </p>
              <h2
                id="cs-decisions-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Keputusan Desain &amp; Teknis
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {caseStudy.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-xl border border-line bg-surface p-6 space-y-2"
                >
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {decision.title}
                  </h3>
                  <p className="text-sm sm:text-[15.5px] text-body leading-relaxed">
                    {decision.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="border-line" />

          {/* 05: Current Status & Reflection */}
          <section
            aria-labelledby="cs-reflection-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary font-semibold">
                05 / HASIL
              </p>
              <h2
                id="cs-reflection-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Status &amp; Refleksi
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start gap-3.5 rounded-xl border border-blue-soft bg-blue-pale/70 p-5">
                <Info
                  aria-hidden="true"
                  className="h-5 w-5 text-primary shrink-0 mt-0.5"
                />
                <p className="text-sm text-ink/90 leading-relaxed">
                  {caseStudy.statusNote}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Pelajaran yang Didapat
                </h3>
                <p className="text-[15.5px] sm:text-base text-body leading-[1.75]">
                  {caseStudy.reflection}
                </p>
              </div>

              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.liveUrl && (
                    <ButtonLink
                      href={project.liveUrl}
                      variant="primary"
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
                      external
                    >
                      <span>Lihat Repositori GitHub</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </ButtonLink>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </article>

      {/* Next Project Navigation */}
      <section
        aria-label="Navigasi studi kasus berikutnya"
        className="py-12 sm:py-16 bg-canvas"
      >
        <div className="container-editorial">
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                Studi Kasus Berikutnya &bull; {nextProject.number}
              </p>
              <h2 className="font-heading text-2xl font-bold text-ink">
                {nextProject.name}
              </h2>
              <p className="text-sm text-body">{nextProject.category}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/#projects" variant="secondary" size="md">
                <span>Semua Proyek</span>
              </ButtonLink>
              <ButtonLink
                href={`/work/${nextProject.slug}`}
                variant="primary"
                size="md"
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
