"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "./icons";

type Dish = { title: string; desc: string; image: string };

/** Cafe signature dishes — one at a time with prev/next, like the original thali slider. */
export default function DishCarousel({ dishes }: { dishes: Dish[] }) {
  const [i, setI] = useState(0);
  const n = dishes.length;
  const d = dishes[i];
  const go = (step: number) => setI((v) => (v + step + n) % n);

  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr] lg:gap-20" aria-roledescription="carousel" aria-label="Signature dishes">
      <div className="relative mx-auto aspect-square w-full max-w-md md:mx-0">
        <div className="absolute inset-[-12%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(166_203_189/0.55),transparent_65%)]" aria-hidden />
        <Image
          key={d.image}
          src={d.image}
          alt={d.title}
          fill
          sizes="(min-width:768px) 40vw, 90vw"
          className="animate-fade-up rounded-[2rem] object-cover shadow-[var(--shadow-lift)]"
        />
      </div>
      <div>
        <p className="eyebrow" aria-live="polite">
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <h3 key={d.title} className="mt-4 animate-fade-up text-[clamp(2rem,4vw,3rem)] text-sage-900" style={{ fontFamily: "var(--font-ui)" }}>
          {d.title}
        </h3>
        <p key={d.desc} className="mt-4 max-w-md animate-fade-up text-[1.1rem] text-ink-soft">{d.desc}</p>
        <div className="mt-8 flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} className="grid size-12 place-items-center rounded-full border border-sage-300 text-sage-800 transition-colors hover:bg-sage-800 hover:text-white" aria-label="Previous dish">
            <ChevronLeft />
          </button>
          <button type="button" onClick={() => go(1)} className="grid size-12 place-items-center rounded-full border border-sage-300 text-sage-800 transition-colors hover:bg-sage-800 hover:text-white" aria-label="Next dish">
            <ChevronRight />
          </button>
          <div className="ml-3 flex gap-2" aria-hidden>
            {dishes.map((x, k) => (
              <span key={x.title} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-sage-600" : "w-1.5 bg-sage-200"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
