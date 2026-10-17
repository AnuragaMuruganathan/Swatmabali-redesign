import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  subtitle?: ReactNode;
  image?: string;
  imageAlt?: string;
  position?: string;
  /** kept for existing callers; every photo hero now fills the first screen below the header */
  compact?: boolean;
  children?: ReactNode;
};

/** Full-bleed photo banner with centred white title — the inner-page hero of the original site. */
export default function PageHero({ title, subtitle, image, imageAlt = "", position = "center", compact = false, children }: Props) {
  if (!image) {
    // text-only hero (legal pages)
    return (
      <section className="bg-cream-200 pb-12 pt-14 text-center md:pb-16 md:pt-20">
        <div className="container-x">
          <h1 className="animate-fade-up text-[clamp(2.2rem,5vw,3.5rem)] text-sage-900">{title}</h1>
          <span className="rule mx-auto mt-5" aria-hidden />
          {subtitle && <p className="mx-auto mt-5 max-w-2xl text-[1.1rem] text-ink-soft">{subtitle}</p>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section
      // fills exactly the first screen below the top bar + header, like the homepage hero
      className="relative isolate flex items-end overflow-hidden min-h-[calc(100svh-7.5rem)] lg:min-h-[calc(100svh-7.75rem)]"
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sage-950/20 via-sage-950/30 to-sage-950/70" />
      <div className={`container-x pt-24 text-center text-white ${compact ? "pb-10 md:pb-12" : "pb-14 md:pb-20"}`}>
        <h1 className="animate-fade-up text-[clamp(2.2rem,6vw,4.25rem)] text-white drop-shadow-[0_2px_18px_rgb(0_0_0/0.3)]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl animate-fade-up text-[1.15rem] text-white/90 [animation-delay:120ms]">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}
