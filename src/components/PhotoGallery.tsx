"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CmsImage } from "@/types/cms";

/**
 * Photo grid for project and news pages. Photos wrap in a centred row, so
 * a few photos never leave empty columns. Clicking a photo opens a viewer
 * with previous and next controls, closed by Escape, the close button or a
 * click on the backdrop.
 */
export function PhotoGallery({ images }: { images: CmsImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? null : (i + delta + images.length) % images.length,
      ),
    [images.length],
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, close, step]);

  const current = openIndex !== null ? images[openIndex] : null;

  return (
    <>
      <ul className="flex flex-wrap justify-center gap-6">
        {images.map((image, i) => (
          <li
            key={`${image.url}-${i}`}
            className="w-full sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open photo ${i + 1} of ${images.length}`}
              className="group relative block w-full aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-md hover:shadow-2xl transition-shadow duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                unoptimized
                sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-700"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && openIndex !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-6"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            autoFocus
            className="absolute top-5 right-5 p-2 text-white/80 hover:text-white transition-colors"
          >
            <X size={28} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white transition-colors"
              >
                <ChevronLeft size={36} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight size={36} />
              </button>
            </>
          )}

          <div className="relative w-full max-w-6xl flex-1 min-h-0">
            <Image
              src={current.url}
              alt={current.alt}
              fill
              unoptimized
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <p className="mt-4 text-[12px] uppercase tracking-[0.22em] text-white/70">
            {openIndex + 1} / {images.length}
            {current.caption ? ` - ${current.caption}` : ""}
          </p>
        </div>,
        document.body,
      )}
    </>
  );
}
