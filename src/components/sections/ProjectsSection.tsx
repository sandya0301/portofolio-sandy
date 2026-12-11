import { ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProjectsShowcase } from "@/components/ui/ProjectsShowcase";
import { ManhwaHalftone, ManhwaStamp } from "@/components/ui/ManhwaAccents";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-b border-line py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <ManhwaHalftone className="absolute top-6 right-4 w-36 opacity-40" />

      <div className="container-editorial relative z-10 space-y-10 lg:space-y-12">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3.5">
              <SectionLabel label="02 / SELECTED WORK" />
              <h2
                id="projects-heading"
                className="font-heading text-section-heading font-extrabold text-ink"
              >
                Proyek pilihan.
              </h2>
              <p className="text-[15.5px] sm:text-[17px] text-body leading-relaxed">
                Kumpulan proyek digital dan eksplorasi di bidang UI/UX Design,
                Front-End Web Development, serta perencanaan arsitektur sistem.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <ManhwaStamp code="ARC.02" label="PORTFOLIO" className="hidden sm:inline-flex" />
              <ButtonLink
                href={profileData.githubUrl}
                variant="secondary"
                size="sm"
                external
              >
                <span>Profil GitHub</span>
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
