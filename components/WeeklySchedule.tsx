"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ScheduleDay } from "@/content/schedule";
import { Clock } from "./icons";

/** Day tabs → class cards. Keyboard: arrow keys move between days (WAI-ARIA tabs pattern). */
export default function WeeklySchedule({ days }: { days: ScheduleDay[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = days.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Days of the week"
        className="flex flex-wrap justify-center gap-2"
        style={{ fontFamily: "var(--font-ui)" }}
      >
        {days.map((d, i) => (
          <button
            key={d.day}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`tab-${d.day}`}
            aria-selected={active === i}
            aria-controls={`panel-${d.day}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-12 rounded-full px-5 text-[0.9rem] sm:px-6 transition-colors duration-300 sm:min-w-32 ${
              active === i ? "bg-sage-800 text-white shadow-[var(--shadow-soft)]" : "bg-sage-100 text-sage-900 hover:bg-sage-200"
            }`}
          >
            {d.day}
          </button>
        ))}
      </div>

      {days.map((d, i) => (
        <div
          key={d.day}
          role="tabpanel"
          id={`panel-${d.day}`}
          aria-labelledby={`tab-${d.day}`}
          hidden={active !== i}
          className="mt-10"
        >
          {d.sessions.map((s) => (
            <article key={s.time} className="card grid animate-fade-up overflow-hidden md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-80">
                <Image src={s.cls.image} alt={`${s.cls.name} class at Swatma Wellness Studio`} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col p-7 sm:p-10">
                <p className="inline-flex items-center gap-2 text-[0.9rem] text-sage-800" style={{ fontFamily: "var(--font-ui)" }}>
                  <Clock width={16} height={16} /> {d.day} · {s.time}
                </p>
                <h3 className="mt-3 text-[2rem]">{s.cls.name}</h3>
                <p className="mt-4 flex-1 text-ink-soft">{s.cls.description}</p>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <p>
                    <span className="block text-[0.75rem] uppercase tracking-[0.18em] text-muted" style={{ fontFamily: "var(--font-ui)" }}>Drop-in</span>
                    <span className="text-[1.5rem] text-sage-900">{s.cls.price}</span>
                  </p>
                  <a href={s.bookingUrl} className="btn btn-primary">Book Now</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}
