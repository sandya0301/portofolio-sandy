import { skillsSectionCopy } from "@/data/skills";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ToolkitSandbox } from "@/components/ui/ToolkitSandbox";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-line py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="container-editorial space-y-10 lg:space-y-12">
        <RevealOnScroll>
          <div className="max-w-2xl space-y-3.5">
            <SectionLabel label={skillsSectionCopy.sectionLabel} />
            <h2
              id="skills-heading"
              className="font-heading text-section-heading font-extrabold uppercase text-ink"
            >
              {skillsSectionCopy.heading}
            </h2>
            <p className="text-[15.5px] sm:text-[17px] text-body leading-relaxed">
              {skillsSectionCopy.description}
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <ToolkitSandbox />
        </RevealOnScroll>
      </div>
    </section>
  );
}
