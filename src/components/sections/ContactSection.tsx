import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ManhwaSpeedlines } from "@/components/ui/ManhwaAccents";

export function ContactSection() {
  const { contact } = profileData;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="container-editorial">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-xl border border-line bg-surface p-7 sm:p-10 lg:p-14 shadow-[6px_6px_0px_0px_var(--color-border)]">
            <ManhwaSpeedlines className="absolute -bottom-4 -right-6 w-64 sm:w-80 opacity-55" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <SectionLabel label={contact.sectionLabel} />
                <h2
                  id="contact-heading"
                  className="font-heading text-section-heading font-extrabold text-ink"
                >
                  {contact.heading}
                </h2>
                <p className="max-w-xl text-[15.5px] sm:text-[17px] text-body leading-relaxed">
                  {contact.description}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center space-y-5">
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto lg:justify-end">
                  <ButtonLink
                    href={`mailto:${profileData.email}`}
                    variant="primary"
                    size="md"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    <span>{contact.ctaLabel}</span>
                  </ButtonLink>

                  <a
                    href={profileData.cvPath}
                    download="CV-Sandya-Hafiduddin-Faristyo.pdf"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-canvas px-4 font-mono text-xs uppercase tracking-wider font-medium text-ink tactile-surface"
                  >
                    <FileDown aria-hidden="true" className="h-4 w-4 text-primary" />
                    <span>Download CV</span>
                  </a>

                  <CopyEmailButton email={profileData.email} />

                  <ButtonLink
                    href={profileData.githubUrl}
                    variant="secondary"
                    size="md"
                    external
                  >
                    <span>GitHub</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </ButtonLink>
                </div>

                <div className="space-y-1 lg:text-right">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    Email Langsung
                  </p>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-sm sm:text-base font-mono font-medium text-ink hover:text-primary transition-colors break-all"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
