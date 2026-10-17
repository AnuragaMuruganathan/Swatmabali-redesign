import Image from "next/image";
import Link from "next/link";
import { bookingHref, type Experience } from "@/content/experiences";
import { Clock } from "./icons";

export default function ExperienceCard({ e, index = 0 }: { e: Experience; index?: number }) {
  return (
    <article
      className="card card-hover group flex h-full flex-col overflow-hidden p-3"
      data-reveal
      style={{ ["--reveal-delay" as string]: `${(index % 3) * 100}ms` }}
    >
      <Link href={`/experiences/${e.slug}`} className="img-zoom relative block aspect-[4/3] overflow-hidden rounded-[0.9rem]" tabIndex={-1} aria-hidden>
        <Image src={e.image} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-[1.55rem] leading-tight">
          <Link href={`/experiences/${e.slug}`} className="hover:text-sage-800">{e.title}</Link>
        </h3>
        {(e.price || e.duration) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9rem]" style={{ fontFamily: "var(--font-ui)" }}>
            {e.price && <span className="font-medium text-sage-900">{e.price}</span>}
            {e.duration && (
              <span className="inline-flex items-center gap-1.5 text-muted">
                <Clock width={14} height={14} /> {e.duration}
              </span>
            )}
          </p>
        )}
        <div className="mt-4 flex-1 text-[0.98rem] text-ink-soft">
          {e.tagline && <p className="text-sage-800">{e.tagline}</p>}
          {e.highlights && (
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
              {e.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="size-1.5 shrink-0 rounded-full bg-sage-400" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link href={`/experiences/${e.slug}`} className="btn btn-outline" aria-label={`Explore ${e.title}`}>Explore</Link>
          <a href={bookingHref(e)} className="btn btn-primary" aria-label={`Book ${e.title}`}>Book Now</a>
        </div>
      </div>
    </article>
  );
}
