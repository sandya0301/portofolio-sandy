import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProjectsShowcase } from "@/components/ui/ProjectsShowcase";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-line py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="container-editorial space-y-10 lg:space-y-12">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3.5">
              <SectionLabel label="02 / SELECTED WORK" />
              <h2
                id="projects-heading"
                className="font-heading text-section-heading font-extrabold uppercase text-ink"
              >
                Projects I&apos;ve worked on.
              </h2>
              <p className="text-[15.5px] sm:text-[17px] text-body leading-relaxed">
                A selection of digital projects and explorations where I work
                across design, development, and technical problem-solving.
              </p>
            </div>

            <div className="shrink-0">
              <ButtonLink
                href={profileData.githubUrl}
                variant="secondary"
                size="sm"
                external
              >
                <span>View GitHub Profile</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </RevealOnScroll>

        <ProjectsShowcase />
      </div>
    </section>
  );
}
