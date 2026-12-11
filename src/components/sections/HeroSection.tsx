import { ArrowDownRight, FileDown, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { DesignerPortraitFrame } from "@/components/ui/DesignerPortraitFrame";
import { HeroMotionItem } from "@/components/ui/HeroMotionItem";
import { ManhwaHalftone, ManhwaSpeedlines } from "@/components/ui/ManhwaAccents";

export function HeroSection() {
  const { hero } = profileData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle Manhwa Graphic Accents in Background Gutters */}
      <ManhwaSpeedlines className="absolute -top-4 right-0 w-72 sm:w-96 opacity-70" />
      <ManhwaHalftone className="absolute bottom-4 left-2 w-36 opacity-45" />

      <div className="container-editorial relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Line-by-Line Staggered Editorial Identity */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Eyebrow & Availability */}
            <HeroMotionItem delay={0.04} y={14}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] uppercase text-primary">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-[2px] bg-primary"
                  />
                  {hero.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:inline text-muted/50"
                >
                  {"//"}
                </span>
                <span className="inline-flex items-center gap-2 rounded-md border border-blue-soft bg-blue-pale px-2.5 py-1 font-mono text-[11px] font-medium text-primary">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"
                  />
                  {profileData.availabilityLabel}
                </span>
              </div>
            </HeroMotionItem>

            {/* Step 2: Line-by-Line Heading Reveal */}
            <div className="space-y-3">
              <HeroMotionItem delay={0.12} y={24}>
                <h1
                  id="hero-heading"
                  className="font-heading text-hero font-extrabold text-ink"
                >
                  {hero.greetingPrefix}{" "}
                  <span className="text-primary">{hero.greetingName}</span>
                  <span className="text-ink">.</span>
                </h1>
              </HeroMotionItem>

              <HeroMotionItem delay={0.2} y={24}>
                <p className="font-heading text-xl sm:text-2xl lg:text-[28px] font-bold tracking-[-0.02em] text-ink/90 leading-[1.25]">
                  {hero.subheadline}
                </p>
              </HeroMotionItem>
            </div>

            {/* Step 3: Supporting Narrative */}
            <HeroMotionItem delay={0.28} y={20}>
              <p className="max-w-xl text-[15.5px] sm:text-[17px] text-body leading-[1.72]">
                {hero.description}
              </p>
            </HeroMotionItem>

            {/* Step 4: Staggered CTAs (Lihat Proyek + Download CV + Kontak) */}
            <HeroMotionItem delay={0.36} y={18} className="space-y-5 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href={hero.primaryCta.href} variant="primary">
                  <span>{hero.primaryCta.label}</span>
                  <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
                </ButtonLink>

                <a
                  href={profileData.cvPath}
                  download="CV-Sandya-Hafiduddin-Faristyo.pdf"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-5 font-mono text-xs sm:text-sm uppercase tracking-wider font-medium text-ink tactile-surface select-none whitespace-nowrap"
                >
                  <FileDown aria-hidden="true" className="h-4 w-4 text-primary" />
                  <span>{hero.secondaryCta.label}</span>
                </a>

                <ButtonLink href="#contact" variant="ghost">
                  <Mail aria-hidden="true" className="h-4 w-4 text-primary" />
                  <span>Kontak</span>
                </ButtonLink>
              </div>

              <ul
                aria-label="Informasi singkat profil"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 border-t border-line font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted"
              >
                {hero.metadata.map((item, idx) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-primary/60"
                      />
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </HeroMotionItem>
          </div>

          {/* Step 5: Right Column — Bespoke Figma UI Designer Portrait Frame */}
          <HeroMotionItem delay={0.44} y={24} className="lg:col-span-5">
            <DesignerPortraitFrame />
          </HeroMotionItem>
        </div>
      </div>
    </section>
  );
}
