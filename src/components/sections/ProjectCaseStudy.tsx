import Link from "next/link";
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
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-medium text-body hover:border-primary/40 hover:text-primary transition-colors duration-200"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                <span>Back to Selected Work</span>
              </Link>
            </div>

            {/* Project Title & Status */}
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <SectionLabel
                  label={`PROJECT ${project.number} / ${project.category}`}
                />
                <span className="inline-flex items-center rounded-full border border-blue-soft bg-blue-pale px-3 py-0.5 font-mono text-xs font-medium text-primary">
                  {project.status}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.12]">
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
                    <span>{project.liveLabel ?? "Open Prototype"}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </ButtonLink>
                </div>
              )}
            </div>

            {/* Quick Metadata Bar */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="space-y-1">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Category
                </dt>
                <dd className="text-sm font-semibold text-ink">
                  {project.category}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Current Status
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
                      className="rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {/* Visual Preview Frame */}
            <div className="max-w-4xl">
              <ProjectVisualPreview project={project} priority />
            </div>
          </div>
        </header>

        {/* Main Editorial Case Study Body */}
        <div className="container-editorial py-14 sm:py-16 lg:py-20 space-y-14 lg:space-y-16">
          {/* Background & Problem Context */}
          <section
            aria-labelledby="cs-context-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary">
                01 / CONTEXT
              </p>
              <h2
                id="cs-context-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Background &amp; Problem
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Project Background
                </h3>
                <p className="text-[15.5px] sm:text-base text-body leading-[1.75]">
                  {caseStudy.background}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Problem &amp; Context
                </h3>
                <p className="text-[15.5px] sm:text-base text-body leading-[1.75]">
                  {caseStudy.problemContext}
                </p>
              </div>
            </div>
          </section>

          <hr className="border-line" />

          {/* Goals & My Role */}
          <section
            aria-labelledby="cs-role-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary">
                02 / SCOPE &amp; ROLE
              </p>
              <h2
                id="cs-role-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Goals &amp; Contribution
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-3">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Project Goals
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

              <div className="rounded-2xl border border-line bg-surface p-6 space-y-4">
                <div className="space-y-1.5">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    My Role
                  </h3>
                  <p className="text-sm sm:text-[15px] text-body leading-relaxed">
                    {caseStudy.roleSummary}
                  </p>
                </div>

                <div className="pt-2 border-t border-line/80">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted mb-2.5">
                    Key Contributions
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {project.contributions.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-line bg-canvas px-3 py-1 text-xs sm:text-[13px] font-medium text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-line" />

          {/* Process */}
          <section
            aria-labelledby="cs-process-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary">
                03 / PROCESS
              </p>
              <h2
                id="cs-process-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Approach &amp; Workflow
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {caseStudy.process.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-line bg-surface p-5 space-y-2.5"
                >
                  <span className="font-mono text-xs font-semibold text-primary">
                    STEP {step.phase}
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

          {/* Design / Technical Decisions */}
          <section
            aria-labelledby="cs-decisions-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary">
                04 / DECISIONS
              </p>
              <h2
                id="cs-decisions-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Key Decisions
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {caseStudy.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-2xl border border-line bg-surface p-6 space-y-2"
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

          {/* Current Status & Reflection */}
          <section
            aria-labelledby="cs-reflection-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-primary">
                05 / OUTCOME
              </p>
              <h2
                id="cs-reflection-heading"
                className="font-heading text-2xl font-bold text-ink"
              >
                Status &amp; Reflection
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {/* Honest Scope Notice */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-blue-soft bg-blue-pale/70 p-5">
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
                  What I Learned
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
                      <span>{project.liveLabel ?? "Open Prototype"}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </ButtonLink>
                  )}
                  {project.githubUrl && (
                    <ButtonLink
                      href={project.githubUrl}
                      variant="secondary"
                      external
                    >
                      <span>View Repository on GitHub</span>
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
        aria-label="Next project navigation"
        className="py-12 sm:py-16 bg-canvas"
      >
        <div className="container-editorial">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                Next Case Study &bull; {nextProject.number}
              </p>
              <h2 className="font-heading text-2xl font-bold text-ink">
                {nextProject.name}
              </h2>
              <p className="text-sm text-body">{nextProject.category}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="/#projects" variant="secondary" size="md">
                <span>All Projects</span>
              </ButtonLink>
              <ButtonLink
                href={`/work/${nextProject.slug}`}
                variant="primary"
                size="md"
              >
                <span>Read {nextProject.name}</span>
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
