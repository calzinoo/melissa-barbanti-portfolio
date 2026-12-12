import { Fragment } from "react";
import { buildEditorialLayout } from "@/lib/editorial";
import ImageMasonry from "./ImageMasonry";

type Props = { text: string; images: string[]; alt?: string };

function Paragraph({ children }: { children: string }) {
  return <p className="whitespace-pre-line break-words text-base leading-[1.85] text-fg/90 sm:text-lg">{children}</p>;
}

/**
 * Editorial layout: the first two images sit at the start of the first two
 * paragraphs and the text wraps around them (floated right, then left, from
 * tablet up; stacked full-width on phones). All paragraphs share one readable
 * column; remaining images land in a masonry grid with lightbox.
 */
export default function SmartEditorialLayout({ text, images, alt = "Immagine" }: Props) {
  const { rows, rest, gridImages } = buildEditorialLayout(text, images);
  const hasText = rows.length > 0;

  return (
    <div className="space-y-16 md:space-y-24">
      {hasText && (
        // flow-root contains the floats, so the grid below never overlaps them.
        <div className="mx-auto flow-root max-w-4xl space-y-6">
          {rows.map((row, i) => (
            <Fragment key={i}>
              {row.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={row.image}
                  alt={`${alt} — foto ${i + 1}`}
                  loading="lazy"
                  className={`mb-6 block h-auto w-full rounded-sm border border-border md:clear-both md:mb-4 md:w-[42%] ${
                    row.imageSide === "left" ? "md:float-left md:mr-10" : "md:float-right md:ml-10"
                  }`}
                />
              )}
              <Paragraph>{row.text}</Paragraph>
            </Fragment>
          ))}
          {rest.map((p, i) => (
            <Paragraph key={`rest-${i}`}>{p}</Paragraph>
          ))}
        </div>
      )}

      {gridImages.length > 0 && <ImageMasonry images={gridImages} alt={alt} />}
    </div>
  );
}
