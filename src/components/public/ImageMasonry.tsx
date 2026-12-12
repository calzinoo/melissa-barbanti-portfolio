"use client";

import { useState } from "react";
import Lightbox from "./Lightbox";

// Never more columns than images, so 1–2 photos are centered instead of leaving empty columns.
function columnsFor(count: number): string {
  if (count <= 1) return "max-w-2xl columns-1";
  if (count === 2) return "max-w-4xl columns-1 sm:columns-2";
  return "columns-1 sm:columns-2 lg:columns-3";
}

/** Responsive masonry grid (natural aspect ratios) with lightbox. */
export default function ImageMasonry({ images, alt }: { images: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className={`mx-auto gap-4 ${columnsFor(images.length)}`}>
        {images.map((src, i) => (
          <button
            key={`${src}-${i}`}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Ingrandisci immagine ${i + 1}`}
            className="mb-4 block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-sm border border-border transition-colors hover:border-accent/60 focus-visible:border-accent"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${alt} — foto ${i + 1}`} loading="lazy" className="block h-auto w-full" />
          </button>
        ))}
      </div>
      {open !== null && (
        <Lightbox images={images} alt={alt} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
      )}
    </>
  );
}
