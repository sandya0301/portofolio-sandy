"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import { certificates, type CertificateItem } from "@/data/certificates";

const STACK_ANGLES = [0, 3.5, -3.5, 6];
const STACK_OFFSETS_X = [0, 14, -12, 22];
const STACK_OFFSETS_Y = [0, 8, 16, 24];

export function CertificatesDeck() {
  const [viewMode, setViewMode] = useState<"stack" | "grid">("stack");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(
    null
  );

  const total = certificates.length;
  const activeCert = certificates[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -65 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 65 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  // Keyboard support for Lightbox
  useEffect(() => {
    if (!lightboxCert) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxCert(null);
      } else if (e.key === "ArrowRight") {
        const idx = certificates.findIndex((c) => c.id === lightboxCert.id);
        setLightboxCert(certificates[(idx + 1) % total]);
      } else if (e.key === "ArrowLeft") {
        const idx = certificates.findIndex((c) => c.id === lightboxCert.id);
        setLightboxCert(certificates[(idx - 1 + total) % total]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxCert, total]);

  // Build visible ordered stack (top 4 cards)
  const visibleStack = Array.from({ length: Math.min(4, total) }, (_, i) => {
    const certIdx = (activeIndex + i) % total;
    return {
      cert: certificates[certIdx],
      depth: i,
    };
  });

  return (
    <div className="space-y-6 pt-10 border-t border-line">
      {/* Header + Stack/Grid Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary font-semibold">
            CREDENTIALS {"//"} 0{total} CERTIFICATES
          </p>
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold uppercase text-ink">
            Certificates &amp; Participation.
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Certificate display layout"
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-line bg-surface p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "stack"}
            onClick={() => setViewMode("stack")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              viewMode === "stack"
                ? "bg-primary text-white font-semibold"
                : "text-muted hover:text-ink"
            }`}
          >
            <Layers aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Stack</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "grid"}
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              viewMode === "grid"
                ? "bg-primary text-white font-semibold"
                : "text-muted hover:text-ink"
            }`}
          >
            <Grid2x2 aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* MODE 1: Gen Z Aesthetic Tilted Stacked Card Deck */}
      {viewMode === "stack" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Active Certificate Details & Controls */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-line bg-surface p-5 sm:p-6 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="rounded-md border border-blue-soft bg-blue-pale px-2 py-0.5 text-primary font-semibold">
                    {activeCert.category}
                  </span>
                  <span className="text-muted tabular-nums">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                </div>

                <h4 className="font-heading text-xl font-extrabold text-ink leading-snug">
                  {activeCert.title}
                </h4>

                <p className="text-sm font-semibold text-primary">
                  {activeCert.credential}
                </p>

                <div className="pt-2 border-t border-line flex items-center justify-between font-mono text-xs text-muted">
                  <span>{activeCert.issuer}</span>
                  <span>{activeCert.date}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Deck Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Sertifikat sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink tactile-surface"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Sertifikat berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink tactile-surface"
              >
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxCert(activeCert)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 font-mono text-xs uppercase tracking-wider font-semibold text-white tactile-primary"
              >
                <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Perbesar</span>
              </button>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              TIP: Geser (swipe) atau klik kartu di kanan untuk membalik tumpukan
            </p>
          </div>

          {/* Right: Interactive Tilted Card Stack ("Tumpuk Miring") */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center py-6 sm:py-8">
            <div className="relative h-[270px] sm:h-[340px] w-full max-w-[460px]">
              {visibleStack
                .slice()
                .reverse()
                .map(({ cert, depth }) => {
                  const isTop = depth === 0;
                  const rotate = STACK_ANGLES[depth] ?? 0;
                  const offsetX = STACK_OFFSETS_X[depth] ?? 0;
                  const offsetY = STACK_OFFSETS_Y[depth] ?? 0;
                  const scale = 1 - depth * 0.04;

                  return (
                    <motion.div
                      key={cert.id}
                      style={{ zIndex: 20 - depth }}
                      animate={{
                        rotate,
                        x: offsetX,
                        y: offsetY,
                        scale,
                        opacity: 1 - depth * 0.14,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 26,
                      }}
                      drag={isTop ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.45}
                      onDragEnd={isTop ? handleDragEnd : undefined}
                      whileDrag={isTop ? { scale: 1.03, rotate: -2 } : undefined}
                      onClick={isTop ? handleNext : undefined}
                      className={`absolute inset-0 rounded-xl border bg-surface p-3 shadow-[0_14px_34px_-12px_rgba(10,12,16,0.4)] select-none ${
                        isTop
                          ? "border-primary cursor-grab active:cursor-grabbing"
                          : "border-line pointer-events-none"
                      }`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-lg border border-line bg-canvas">
                        <Image
                          src={cert.imagePath}
                          alt={cert.title}
                          fill
                          sizes="(max-width: 768px) 92vw, 460px"
                          draggable={false}
                          className="object-contain p-1.5 pointer-events-none"
                        />
                        {isTop && (
                          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md border border-blue-soft bg-surface/92 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider font-semibold text-primary">
                            Swipe / Click &rarr;
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        /* MODE 2: Compact Aesthetic Grid with Subtle Playful Tilt */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setLightboxCert(cert)}
              className={`group text-left rounded-xl border border-line bg-surface p-3.5 transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-1 hover:border-primary hover:shadow-[4px_4px_0px_0px_var(--color-primary)] ${
                idx % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-canvas mb-3">
                <Image
                  src={cert.imagePath}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-navy/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
                    <Maximize2 aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                    Perbesar
                  </span>
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-muted">
                  <span className="truncate">{cert.issuer}</span>
                  <span className="shrink-0 text-primary font-semibold">
                    {cert.date}
                  </span>
                </div>
                <h4 className="font-heading text-sm font-bold text-ink leading-snug line-clamp-2">
                  {cert.title}
                </h4>
                <p className="text-xs text-body line-clamp-1">
                  {cert.credential}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Full-Screen Accessible Certificate Lightbox */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-xl border border-line bg-surface p-4 sm:p-6 shadow-[8px_8px_0px_0px_var(--color-primary)]"
            >
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-line">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
                    {lightboxCert.issuer} &bull; {lightboxCert.date}
                  </p>
                  <h4 className="font-heading text-lg sm:text-xl font-extrabold text-ink">
                    {lightboxCert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-body">
                    {lightboxCert.credential}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Tutup pratinjau sertifikat"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>

              <div className="relative mt-4 h-[55vh] sm:h-[66vh] w-full overflow-hidden rounded-lg border border-line bg-canvas">
                <Image
                  src={lightboxCert.imagePath}
                  alt={lightboxCert.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
