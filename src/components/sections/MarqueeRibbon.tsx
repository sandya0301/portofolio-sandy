const PRIMARY_PHRASES = [
  "DESIGN WITH INTENTION",
  "BUILD WITH PURPOSE",
  "EXPLORE NEW IDEAS",
  "LEARN • REFINE • REPEAT",
] as const;

const SECONDARY_PHRASES = [
  "UI/UX DESIGN",
  "WEB DEVELOPMENT",
  "SMK TELKOM SIDOARJO",
  "SIJA STUDIO",
  "FIGMA TO CODE",
] as const;

function PrimaryChunk({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center"
    >
      {PRIMARY_PHRASES.map((phrase) => (
        <span
          key={phrase}
          className="inline-flex items-center whitespace-nowrap"
        >
          <span className="px-4 sm:px-6 font-heading text-[12px] sm:text-[15px] md:text-[16px] font-extrabold uppercase tracking-[0.12em] text-[#111827]">
            {phrase}
          </span>
          <span
            aria-hidden="true"
            className="text-[13px] sm:text-[16px] font-bold text-[#111827]"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

function SecondaryChunk() {
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center">
      {SECONDARY_PHRASES.map((phrase) => (
        <span
          key={phrase}
          className="inline-flex items-center whitespace-nowrap"
        >
          <span className="px-4 sm:px-5 font-mono text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.18em] text-white/90">
            {phrase}
          </span>
          <span className="text-[11px] text-[#FACC15]">+</span>
        </span>
      ))}
    </div>
  );
}

export function MarqueeRibbon() {
  return (
    <section
      aria-label="Design and development principles"
      className="relative w-full overflow-hidden border-b border-line bg-electric-grid py-11 sm:py-14"
    >
      {/* Subtle depth gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/20"
      />

      {/* Counter-tilted dark studio back strip (Gen Z layered tape look) */}
      <div
        aria-hidden="true"
        className="marquee-ribbon relative z-10 -mx-6 flex h-8 sm:h-9 w-[calc(100%+3rem)] items-center overflow-hidden border-y border-white/20 bg-[#0A0C10]/90 rotate-[1.8deg]"
      >
        <div className="marquee-track-reverse">
          <div className="flex shrink-0 items-center">
            <SecondaryChunk />
            <SecondaryChunk />
          </div>
          <div className="marquee-duplicate flex shrink-0 items-center">
            <SecondaryChunk />
            <SecondaryChunk />
          </div>
        </div>
      </div>

      {/* Main Tilted Yellow Ribbon crossing over */}
      <div className="marquee-ribbon relative z-20 -mx-6 -mt-5 sm:-mt-6 flex h-11 sm:h-13 md:h-[54px] w-[calc(100%+3rem)] items-center overflow-hidden border-y-2 border-[#111827] bg-[#FACC15] -rotate-[1.9deg] shadow-[0_10px_28px_rgba(10,12,16,0.34)]">
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">
            <PrimaryChunk />
            <PrimaryChunk ariaHidden />
          </div>
          <div
            aria-hidden="true"
            className="marquee-duplicate flex shrink-0 items-center"
          >
            <PrimaryChunk ariaHidden />
            <PrimaryChunk ariaHidden />
          </div>
        </div>
      </div>
    </section>
  );
}
