"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { ProjectGalleryItem } from "@/data/projects";

interface CaseStudyGalleryProps {
  items: ProjectGalleryItem[];
}

export function CaseStudyGallery({ items }: CaseStudyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  const gridCols =
    items.length === 1
      ? "grid-cols-1 max-w-md"
      : items.length === 2
        ? "grid-cols-1 sm:grid-cols-2 max-w-3xl"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid ${gridCols} gap-5`}>
        {items.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Perbesar gambar ${item.title}`}
            className="group text-left overflow-hidden rounded-xl border border-line bg-surface p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[4px_4px_0px_0px_var(--color-primary)] flex flex-col justify-between gap-3.5"
          >
            {/* Compact Sharp Preview — object-contain prevents upscaling blur & clipping */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-canvas bg-subtle-grid">
              <Image
                src={item.src}
                alt={item.title}
                fill
                quality={95}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />

              {/* Hover Zoom Badge */}
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0A0C10]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-[#0A0C10]/90 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider font-semibold text-white">
                  <ZoomIn aria-hidden="true" className="h-3.5 w-3.5 text-[#FACC15]" />
                  <span>Perbesar</span>
                </span>
              </span>

              <span className="pointer-events-none absolute top-2 right-2 rounded bg-surface/90 border border-line px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-muted">
                0{idx + 1}
              </span>
            </div>

            {/* Compact Caption */}
            <div className="space-y-1 px-0.5">
              <p className="font-mono text-[10px] uppercase tracking-wider font-semibold text-primary">
                {item.role}
              </p>
              <h3 className="font-heading text-base font-bold text-ink leading-snug group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-body leading-relaxed line-clamp-3">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Crisp Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-xl border border-line bg-surface p-4 sm:p-6 shadow-[8px_8px_0px_0px_var(--color-primary)]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-line">
                <div className="space-y-0.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider font-semibold text-primary">
                    {activeItem.role} &bull; {activeIndex + 1}/{items.length}
                  </p>
                  <h4 className="font-heading text-lg sm:text-xl font-extrabold text-ink">
                    {activeItem.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {items.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex(
                            (activeIndex - 1 + items.length) % items.length
                          )
                        }
                        aria-label="Gambar sebelumnya"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
                      >
                        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((activeIndex + 1) % items.length)
                        }
                        aria-label="Gambar berikutnya"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
                      >
                        <ChevronRight aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Tutup pratinjau"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Crisp Full Image Display */}
              <div className="relative mt-4 h-[56vh] sm:h-[65vh] w-full overflow-hidden rounded-lg border border-line bg-canvas">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  fill
                  quality={100}
                  sizes="(max-width: 1024px) 95vw, 960px"
                  className="object-contain p-2"
                />
              </div>

              <p className="mt-3 text-xs sm:text-sm text-body leading-relaxed">
                {activeItem.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
