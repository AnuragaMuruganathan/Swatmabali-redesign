"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TeamMember } from "@/content/team";
import { ArrowRight, Close, Lotus } from "./icons";

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  const [active, setActive] = useState<TeamMember | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <>
      {/* phones: swipeable row; larger screens: wrapping grid with an incomplete last row centred */}
      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
        {members.map((m, i) => (
          <li
            key={m.slug}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            className="w-[78%] shrink-0 snap-center sm:w-auto sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-3.75rem)/4)]"
          >
            <button
              type="button"
              onClick={() => setActive(m)}
              className="group flex h-full w-full flex-col rounded-[1.25rem] border border-white/80 bg-cream-50 p-3.5 text-center shadow-[var(--shadow-soft)] transition-[box-shadow,transform] duration-300 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              aria-haspopup="dialog"
            >
              <span className="relative block">
                <span className="img-zoom relative block aspect-[16/15] overflow-hidden rounded-[0.85rem]">
                  <Image src={m.image} alt={m.name} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover object-top" />
                </span>
                {/* lotus medallion on the photo's lower edge */}
                <span aria-hidden className="absolute bottom-0 left-1/2 grid size-[3.6rem] -translate-x-1/2 translate-y-1/2 place-items-center rounded-full bg-sage-50 text-sage-700 shadow-[var(--shadow-soft)] ring-4 ring-cream-50">
                  <Lotus width={28} height={28} />
                </span>
              </span>
              <span className="flex flex-1 flex-col items-center px-2 pb-3 pt-11">
                <span className="text-[1.55rem] leading-tight text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>{m.name}</span>
                <span className="mt-1.5 text-[0.95rem] text-ink-soft" style={{ fontFamily: "var(--font-ui)" }}>{m.role}</span>
                <span aria-hidden className="mt-4 h-px w-9 bg-sage-400" />
                {m.summary && (
                  <span className="mt-4 text-[0.95rem] leading-relaxed text-muted" style={{ fontFamily: "var(--font-ui)" }}>{m.summary}</span>
                )}
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.95rem] text-sage-800 group-hover:text-sage-950" style={{ fontFamily: "var(--font-ui)" }}>
                  View Details <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && setActive(null)}
        className="m-auto w-[min(56rem,calc(100vw-2rem))] max-h-[min(44rem,calc(100dvh-2rem))] overflow-hidden rounded-[1.5rem] bg-cream-50 p-0 shadow-2xl backdrop:bg-sage-950/50 backdrop:backdrop-blur-sm"
        aria-labelledby="team-dialog-title"
      >
        {active && (
          <div className="grid max-h-[inherit] md:grid-cols-[0.9fr_1.1fr]">
            <div className="relative hidden md:block">
              <Image src={active.image} alt="" fill sizes="400px" className="object-cover object-top" />
            </div>
            <div className="overflow-y-auto p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{active.role}</p>
                  <h2 id="team-dialog-title" className="mt-3 text-[2.2rem]">{active.name}</h2>
                  <span className="rule mt-4" aria-hidden />
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full text-sage-800 hover:bg-sage-100"
                  aria-label="Close"
                  autoFocus
                >
                  <Close width={22} height={22} />
                </button>
              </div>
              <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl md:hidden">
                <Image src={active.image} alt="" fill sizes="90vw" className="object-cover object-top" />
              </div>
              <div className="mt-6 space-y-4 text-ink-soft">
                {active.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
