"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/content/testimonials";
import LeafSprig from "./LeafSprig";
import { ChevronLeft, ChevronRight, Quote } from "./icons";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

/**
 * Testimonial cards: 3-up on desktop, swipeable snap row on smaller screens. No autoplay.
 * Arrows and dots move between cards; on desktop, where all cards fit, they mark the active one.
 */
export default function Testimonials({ items, layout = "carousel" }: { items: Testimonial[]; layout?: "carousel" | "grid" }) {
  const grid = layout === "grid";
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // keep the active dot in step with swipes on smaller screens
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const card = c as HTMLElement;
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        if (d < dist) [best, dist] = [i, d];
      });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    const el = track.current;
    const card = el?.children[n] as HTMLElement | undefined;
    if (el && card && el.scrollWidth > el.clientWidth + 2) {
      el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  return (
    <div>
      <ul
        ref={track}
        className={
          grid
            ? "grid gap-5 pb-2 md:grid-cols-2 lg:grid-cols-3"
            : "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-1 md:-mx-6 md:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0"
        }
        aria-label="Guest testimonials"
      >
        {items.map((t, i) => (
          <li
            key={t.name}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
            className={grid ? "" : "w-[86%] shrink-0 snap-center sm:w-[60%] md:w-[46%] lg:w-auto"}
          >
            <figure
              className={`relative flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-white/80 bg-cream-50 px-7 pt-7 transition-shadow duration-500 sm:px-8 ${
                !grid && active === i ? "shadow-[var(--shadow-lift)]" : "shadow-[var(--shadow-soft)]"
              }`}
            >
              {/* soft hills + leaf line-art along the card's foot */}
              <svg aria-hidden viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-28 w-full text-sage-100">
                <path fill="currentColor" opacity="0.55" d="M0 70c60-28 120-34 190-14s140 22 210-18v82H0Z" />
                <path fill="currentColor" d="M0 96c70-30 150-30 220-8s120 14 180-14v46H0Z" />
              </svg>
              <LeafSprig className="pointer-events-none absolute -bottom-10 -right-14 w-40 -rotate-[72deg] text-sage-400/50" />

              <span className="relative grid size-11 place-items-center rounded-full border border-sage-200 bg-white text-sage-800">
                <Quote width={17} height={17} />
              </span>
              <blockquote
                className="relative mt-6 text-[1.28rem] font-medium italic leading-[1.45] text-ink-soft"
                style={{ fontFamily: "var(--font-accent)" }}
              >
                <p className="-indent-[0.45em]">“{t.quote}”</p>
              </blockquote>

              <figcaption className="relative mt-auto flex items-center gap-4 pb-6 pt-6">
                <span className="relative block size-14 shrink-0 overflow-hidden rounded-full bg-sage-200 shadow-[var(--shadow-soft)] ring-4 ring-white">
                  {t.photo ? (
                    <Image src={t.photo} alt="" fill sizes="56px" className="object-cover" />
                  ) : (
                    <span aria-hidden className="grid size-full place-items-center text-[1.2rem] text-sage-800" style={{ fontFamily: "var(--font-serif)" }}>
                      {initials(t.name)}
                    </span>
                  )}
                </span>
                <span>
                  <span className="block text-[1.08rem] font-medium text-sage-900" style={{ fontFamily: "var(--font-ui)" }}>
                    {t.name}
                  </span>
                  <span className="mt-0.5 block text-[0.95rem] text-ink-soft" style={{ fontFamily: "var(--font-accent)" }}>
                    {t.practice}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {!grid && items.length > 1 && (
        <div className="mt-2 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous testimonial"
            className="grid size-11 place-items-center rounded-full border border-sage-300 text-sage-600 transition-colors hover:border-sage-800 hover:text-sage-800"
          >
            <ChevronLeft width={18} height={18} />
          </button>
          <div className="flex items-center">
            {items.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={active === i}
                className="grid size-11 place-items-center"
              >
                <span className={`block size-2 rounded-full transition-colors ${active === i ? "bg-sage-800" : "bg-sage-200"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next testimonial"
            className="grid size-11 place-items-center rounded-full border border-sage-800 text-sage-800 transition-colors hover:bg-sage-800 hover:text-white"
          >
            <ChevronRight width={18} height={18} />
          </button>
        </div>
      )}
    </div>
  );
}
