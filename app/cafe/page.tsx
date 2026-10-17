import type { Metadata } from "next";
import Image from "next/image";
import DishCarousel from "@/components/DishCarousel";
import Gallery from "@/components/Gallery";
import { ArrowRight, Check, MapPin, Play } from "@/components/icons";
import { cafe } from "@/content/cafe";
import { site } from "@/content/site";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "Swatma Cafe – Healthy Cafe in Ubud, Bali",
  description:
    "Healthy, wholesome vegetarian meals in Ubud: 100% gluten free, vegan friendly and nutrient dense Indian-inspired food at Swatma Cafe.",
  alternates: { canonical: "/cafe" },
};

export default function CafePage() {
  return (
    <div className="overflow-x-clip">
      {/* Hero — split layout as on the original cafe page */}
      <section className="relative overflow-hidden bg-cream-50">
        <div className="flex min-h-[calc(100svh-7.5rem)] flex-col lg:grid lg:min-h-[calc(100svh-7.75rem)] lg:grid-cols-2">
          <div className="container-x flex flex-col justify-center py-16 lg:py-20 lg:pl-[max(1.5rem,calc((100vw-92rem)/2+2rem))] xl:pl-[max(2rem,calc((100vw-92rem)/2+2rem))] lg:pr-12">
            <h1 className="animate-fade-up whitespace-nowrap text-[clamp(2.8rem,5.2vw,5rem)] leading-none text-sage-900">
              Swatma Cafe
            </h1>
            <p className="mt-5 animate-fade-up text-[1.35rem] text-ink-soft [animation-delay:120ms]">{cafe.tagline}</p>
            <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <MapPin width={16} height={16} /> Our Location
              </a>
              <a href={site.menuPdf} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Explore Menu <ArrowRight width={16} height={16} />
              </a>
            </div>
          </div>
          <div className="relative min-h-[14rem] flex-1 lg:min-h-0">
            <Image src={cafe.hero} alt="Inside Swatma Cafe, Ubud" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover lg:rounded-bl-[3rem]" />
          </div>
        </div>
      </section>

      {/* Food intro */}
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="left" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="grid grid-cols-2 gap-4" data-reveal>
            {cafe.foodStrip.map((src, i) => (
              <div key={src} className={`img-zoom relative overflow-hidden rounded-[1.5rem] shadow-[var(--shadow-soft)] aspect-square`}>
                <Image src={src} alt="" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] leading-tight text-sage-900">{cafe.introHeading}</h2>
            <ul className="mt-8 space-y-3">
              {cafe.tags.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[1.1rem] text-ink-soft">
                  <span className="grid size-7 place-items-center rounded-full bg-sage-100 text-sage-800"><Check width={15} height={15} /></span>
                  {t}
                </li>
              ))}
            </ul>
            <a href={site.menuPdf} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-9">
              Explore Menu <ArrowRight width={16} height={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Soul */}
      <section className="pb-[clamp(4rem,9vw,7.5rem)] relative isolate overflow-clip">
        <SectionDecor variant="right" />
        <div className="container-x text-center" data-reveal>
          <h2 className="mx-auto max-w-3xl text-[clamp(2rem,4.4vw,3.2rem)] leading-tight text-sage-900">{cafe.soulHeading}</h2>
          <p className="mx-auto mt-6 max-w-3xl text-[1.1rem] leading-relaxed text-ink-soft">{cafe.soulText}</p>
        </div>
      </section>

      {/* Dishes */}
      <section className="section bg-sage-50 relative isolate overflow-clip">
        <SectionDecor variant="corners" />
        <div className="container-x">
          <DishCarousel dishes={cafe.dishes} />
        </div>
      </section>

      {/* Vibes */}
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="right" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="img-zoom group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-soft)] shadow-[var(--shadow-lift)]"
            aria-label="Watch Swatma Cafe on Instagram"
            data-reveal
          >
            <Image src={cafe.vibesImage} alt="Guests at Swatma Cafe" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 pl-1 text-sage-800 shadow-xl transition-transform duration-500 group-hover:scale-110">
              <Play width={26} height={26} />
            </span>
          </a>
          <h2 className="text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.08] text-sage-900" data-reveal>
            {cafe.vibesHeading.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </h2>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-[clamp(4rem,9vw,7.5rem)] relative isolate overflow-clip">
        <SectionDecor variant="left" />
        <div className="container-x">
          <Gallery images={cafe.gallery.map((src) => ({ src, alt: "Swatma Cafe" }))} label="Swatma Cafe gallery" />
        </div>
      </section>
    </div>
  );
}
