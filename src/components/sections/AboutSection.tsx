import Image from "next/image";
import { Layers, Globe, Network, Cpu, MapPin } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { AnimatedSignature } from "@/components/ui/AnimatedSignature";
import { DesignToDevLine } from "@/components/ui/DesignToDevLine";

const DISCIPLINE_PILLARS = [
  {
    title: "UI/UX Design",
    detail: "User flows, sitemaps, wireframes, Figma & FigCraft prototypes",
    icon: Layers,
  },
  {
    title: "Web Development",
    detail: "HTML, CSS, JavaScript & Laravel web interface implementation",
    icon: Globe,
  },
  {
    title: "Architecture Study",
    detail: "Exploring Cloudflare, Cloudinary & Supabase/PostgreSQL",
    icon: Network,
  },
  {
    title: "SIJA Foundation",
    detail: "Linux, networking, ESP32 & MicroPython at SMK Telkom Sidoarjo",
    icon: Cpu,
  },
];

export function AboutSection() {
  const { about } = profileData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="container-editorial">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column — Tilted Editorial Studio Portrait + Real Signature */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <SectionLabel label={about.sectionLabel} />
                <h2
                  id="about-heading"
                  className="font-heading text-section-heading font-extrabold text-ink"
                >
                  A little <span className="text-primary">about me.</span>
                </h2>
              </div>

              {/* Photo 2: Tilted Editorial Polaroid Card ("Beyond the screen") */}
              <div className="group relative max-w-[360px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl border border-blue-soft bg-blue-pale/45 rotate-2 translate-x-1.5 translate-y-1.5 transition-transform duration-300 group-hover:rotate-3"
                />
                <figure className="relative z-10 overflow-hidden rounded-xl border border-line bg-surface p-2.5 transition-transform duration-300 -rotate-1 group-hover:rotate-0">
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-lg border border-line bg-canvas">
                    {/* Subtle cobalt cool tone harmonization */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0A0C10]/65 via-transparent to-[#3363FF]/10"
                    />
                    <Image
                      src="/images/sandy/sandy-about-editorial.jpg"
                      alt="Sandya Hafifuddin Faristyo at Puncak Cendono"
                      fill
                      sizes="(max-width: 768px) 90vw, 360px"
                      className="object-cover object-center contrast-[1.04] saturate-[0.96] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-[#0A0C10]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                      <MapPin aria-hidden="true" className="h-3 w-3 text-[#FACC15]" />
                      <span>Beyond The Screen</span>
                    </span>
                  </div>
                  <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono text-[10.5px] uppercase tracking-wider text-muted">
                    <span>SANDYA // SIJA XII</span>
                    <span className="text-primary font-semibold">2024&ndash;NOW</span>
                  </figcaption>
                </figure>
              </div>

              {/* Real Traced Animated Signature */}
              <div className="pt-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted mb-1">
                  Personal Sign-off
                </p>
                <AnimatedSignature />
              </div>
            </div>

            {/* Right Editorial Narrative + Design->Dev SVG + Discipline Grid */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4 text-[15.5px] sm:text-[17px] text-body leading-[1.72]">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Animated Design -> Development SVG Bridge (Anime.js v5) */}
              <DesignToDevLine />

              {/* 4 Tactile Discipline Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DISCIPLINE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-3.5 rounded-lg border border-line bg-surface p-4 tactile-surface"
                    >
                      <div className="rounded-md border border-blue-soft bg-blue-pale p-2 text-primary shrink-0">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-body mt-1 leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Concise Editorial Facts Ledger */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-line pt-6">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-semibold text-ink leading-snug">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
