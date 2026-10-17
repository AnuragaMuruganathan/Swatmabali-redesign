"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Close } from "./icons";

type Props = {
  images: { src: string; alt?: string }[];
  layout?: "masonry" | "grid" | "strip" | "tiles";
  /** tile shape for the "tiles" layout */
  ratio?: string;
  label?: string;
};

export default function Gallery({ images, layout = "masonry", ratio = "aspect-[4/3]", label = "Photo gallery" }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const n = images.length;

  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) el.showModal();
    if (index === null && el.open) el.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const wrap =
    layout === "masonry"
      ? "columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 [&>li]:mb-3 sm:[&>li]:mb-4"
      : layout === "strip"
        ? "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
        : layout === "tiles"
          ? // equal tiles, 2 / 3 / 4 across; an incomplete last row is centred
            "flex flex-wrap justify-center gap-3 sm:gap-4 [&>li]:basis-[calc(50%-0.375rem)] sm:[&>li]:basis-[calc(50%-0.5rem)] md:[&>li]:basis-[calc((100%-2rem)/3)] lg:[&>li]:basis-[calc((100%-3rem)/4)]"
          : "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3";

  return (
    <>
      <ul className={wrap} aria-label={label}>
        {images.map((img, i) => (
          <li key={img.src + i} className="break-inside-avoid" data-reveal style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="img-zoom group relative block w-full overflow-hidden rounded-[1rem] bg-sage-100"
              aria-label={`Open image ${i + 1} of ${n}${img.alt ? `: ${img.alt}` : ""}`}
            >
              <Image
                src={img.src}
                alt={img.alt ?? ""}
                width={800}
                height={layout === "masonry" ? (i % 3 === 1 ? 1000 : 640) : 600}
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                className={`w-full object-cover ${layout === "masonry" ? "h-auto" : layout === "tiles" ? ratio : "aspect-[4/3]"}`}
              />
              <span className="absolute inset-0 bg-sage-950/0 transition-colors duration-500 group-hover:bg-sage-950/10" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-sage-950/90"
        aria-label="Image viewer"
      >
        {index !== null && (
          <div className="flex h-full items-center justify-center p-4 sm:p-12" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
            <Image
              key={images[index].src}
              src={images[index].src}
              alt={images[index].alt ?? ""}
              width={1600}
              height={1200}
              sizes="100vw"
              className="max-h-full w-auto max-w-full animate-fade-up rounded-xl object-contain"
            />
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-1 text-[0.85rem] text-white" aria-live="polite">
              {index + 1} / {n}
            </p>
            <button type="button" onClick={() => setIndex(null)} className="lb-btn right-4 top-4" aria-label="Close viewer" autoFocus>
              <Close width={22} height={22} />
            </button>
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} className="lb-btn left-3 top-1/2 -translate-y-1/2" aria-label="Previous image">
                  <ChevronLeft width={24} height={24} />
                </button>
                <button type="button" onClick={() => go(1)} className="lb-btn right-3 top-1/2 -translate-y-1/2" aria-label="Next image">
                  <ChevronRight width={24} height={24} />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
