"use client";

import { useEffect, useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import Lightbox from "./Lightbox";

/** Main artwork viewer + detail thumbnails + zoom lightbox. */
export default function PaintingViewer({
  title,
  mainImageUrl,
  detailImages,
}: {
  title: string;
  mainImageUrl: string;
  detailImages: string[];
}) {
  const images = [mainImageUrl, ...detailImages];
  const [current, setCurrent] = useState(0);
  const [zoom, setZoom] = useState(false);
  // Aspect ratio of the main artwork: once known, the stage keeps that size for
  // every image, so switching to a detail never moves the content below.
  const [ratio, setRatio] = useState<number | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  function readRatio(img: HTMLImageElement | null) {
    if (img && img.naturalWidth && img.naturalHeight && img.getAttribute("src") === mainImageUrl) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  }

  // The main image may finish loading before hydration, when onLoad never fires.
  useEffect(() => {
    if (imgRef.current?.complete) readRatio(imgRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <button
        type="button"
        onClick={() => setZoom(true)}
        aria-label="Ingrandisci immagine"
        style={ratio ? { aspectRatio: ratio } : undefined}
        // svh: unlike vh it does not change while the mobile address bar shows/hides.
        className="group relative block max-h-[70svh] w-full cursor-zoom-in overflow-hidden rounded-sm border border-border bg-surface lg:max-h-[calc(100svh-14rem)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={images[current]}
          alt={current === 0 ? title : `${title} — dettaglio ${current}`}
          onLoad={(e) => !ratio && readRatio(e.currentTarget)}
          className={
            ratio
              ? "absolute inset-0 size-full object-contain"
              : "mx-auto block h-auto max-h-[70svh] w-full object-contain lg:max-h-[calc(100svh-14rem)]"
          }
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-fg opacity-80 transition-opacity group-hover:opacity-100">
          <ZoomIn size={18} aria-hidden />
        </span>
      </button>

      {images.length > 1 && (
        <ul className="mt-4 flex flex-wrap gap-3">
          {images.map((src, i) => (
            <li key={`${src}-${i}`}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={i === 0 ? "Immagine principale" : `Dettaglio ${i}`}
                aria-current={current === i}
                className={`block overflow-hidden rounded-sm border-2 transition-colors ${
                  current === i ? "border-accent" : "border-border hover:border-accent/60"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" className="size-20 object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {zoom && (
        <Lightbox
          images={images}
          alt={title}
          index={current}
          onClose={() => setZoom(false)}
          onChange={setCurrent}
        />
      )}
    </div>
  );
}
