import { profileData } from "@/data/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { CertificatesDeck } from "@/components/ui/CertificatesDeck";

export function HighlightsSection() {
  const { highlights } = profileData;

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="border-b border-line py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="container-editorial space-y-10 lg:space-y-12">
        <RevealOnScroll>
          <div className="max-w-2xl space-y-3.5">
            <SectionLabel label={highlights.sectionLabel} />
            <h2
              id="highlights-heading"
              className="font-heading text-section-heading font-extrabold uppercase text-ink"
            >
              {highlights.heading}
            </h2>
            <p className="text-[15.5px] sm:text-[17px] text-body leading-relaxed">
              {highlights.description}
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Organizational Experience */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                Organizational Experience
              </h3>
              <div className="space-y-4">
                {highlights.organizations.map((org) => (
                  <div
                    key={org.role}
                    className="rounded-xl border border-line bg-surface p-6 space-y-2.5 tactile-surface"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-primary">
                        {org.period}
                      </span>
                      <span className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                        Leadership
                      </span>
                    </div>
                    <h4 className="font-heading text-lg font-bold text-ink">
                      {org.role}
                    </h4>
                    <p className="text-sm font-medium text-ink/85">
                      {org.organization}
                    </p>
                    <p className="text-sm text-body leading-relaxed pt-1">
                      {org.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Achievements Ledger */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                Selected Achievements
              </h3>
              <ul className="divide-y divide-line rounded-xl border border-line bg-surface px-6">
                {highlights.achievements.map((item) => (
                  <li
                    key={`${item.title}-${item.event}`}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <p className="font-heading text-base sm:text-[17px] font-bold text-ink">
                      {item.title} &mdash; {item.event}
                    </p>
                    <span className="w-fit rounded-md border border-line bg-canvas px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted shrink-0">
                      {item.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <CertificatesDeck />
        </RevealOnScroll>
      </div>
    </section>
  );
}
