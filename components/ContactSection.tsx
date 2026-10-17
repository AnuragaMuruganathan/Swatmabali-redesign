import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { site } from "@/content/site";
import ContactForm from "./ContactForm";
import LeafSprig from "./LeafSprig";
import { Leaf, Lotus, Mail, MapPin, Phone } from "./icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

// photo frame: rounded top, tall arched right edge that flares out at the foot
const FRAME = "M0,0.16 C0,0.06 0.06,0 0.17,0 L0.55,0 C0.7,0 0.8,0.1 0.8,0.27 L0.8,0.7 C0.8,0.88 0.88,0.985 1,1 L0,1 Z";

const reasons: { Icon: Icon; title: string; text: string; href: string; external?: boolean }[] = [
  { Icon: Phone, title: "Talk to Us", text: "We’re here to help with bookings, classes, and inquiries.", href: site.phoneHref },
  { Icon: Lotus, title: "Visit Our Space", text: "Experience wellness in the heart of Ubud, Bali.", href: site.mapUrl, external: true },
  { Icon: Mail, title: "Send a Message", text: "We usually reply within 24 hours.", href: `mailto:${site.email}` },
];

/** "Contact Us": arched photo, ways to reach us, and the enquiry form card. */
export default function ContactSection({ image = "/assets/site/swatma-contact-yoga.jpg" }: { image?: string }) {
  return (
    <section id="contact" className="relative isolate scroll-mt-28 overflow-hidden">
      {/* soft sage washes + leaf line-art */}
      <div aria-hidden className="absolute -left-40 top-10 -z-10 size-[26rem] rounded-full bg-sage-100/55" />
      <div aria-hidden className="absolute -top-56 left-1/2 -z-10 h-[22rem] w-[34rem] rounded-full bg-sage-100/55" />
      <div aria-hidden className="absolute -right-44 top-1/3 -z-10 size-[24rem] rounded-full bg-sage-100/45" />
      <div aria-hidden className="absolute -bottom-32 left-[45%] -z-10 h-[16rem] w-[40rem] rounded-full bg-sage-100/45" />
      <LeafSprig className="pointer-events-none absolute -right-16 top-[42%] -z-10 hidden w-64 rotate-[78deg] text-sage-400/45 lg:block" />

      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id="contact-frame" clipPathUnits="objectBoundingBox">
          <path d={FRAME} />
        </clipPath>
      </svg>

      <div className="container-x grid gap-x-14 gap-y-10 pb-14 pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pb-20 lg:pt-12">
        {/* photo */}
        <div className="relative mx-auto w-full max-w-md self-start lg:sticky lg:top-28 lg:max-w-none" data-reveal>
          <LeafSprig className="pointer-events-none absolute -left-12 -top-12 z-10 w-40 -rotate-[58deg] text-sage-500/60 sm:w-44" />
          <div className="relative aspect-[3/4]">
            <div className="absolute inset-0 [clip-path:url(#contact-frame)]">
              <Image src={image} alt="Yoga practice at Swatma Wellness, Ubud" fill sizes="(min-width:1024px) 38vw, 90vw" className="object-cover object-[30%_center]" />
            </div>
            <svg aria-hidden viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
              <path d={FRAME} fill="none" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <p
              className="absolute bottom-[6%] left-[8%] flex items-center gap-2.5 rounded-full border border-white/70 bg-white/55 px-4 py-2 text-[0.9rem] italic text-ink shadow-[var(--shadow-soft)] backdrop-blur-md sm:text-[0.98rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              <Leaf width={18} height={18} strokeWidth={1.3} className="text-sage-700" />
              <span>Move</span>
              <span aria-hidden className="size-1 rounded-full bg-ink/60" />
              <span>Breathe</span>
              <span aria-hidden className="size-1 rounded-full bg-ink/60" />
              <span>Heal</span>
              <span aria-hidden className="size-1 rounded-full bg-ink/60" />
              <span>Belong</span>
            </p>
          </div>

          {/* the studio itself — fills the column beside the form on desktop */}
          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="img-zoom group relative mt-8 hidden aspect-[3/2] overflow-hidden rounded-[1.4rem] border-4 border-white shadow-[var(--shadow-lift)] lg:block"
            aria-label="Swatma Wellness studio in Penestanan, Ubud — open in Google Maps"
          >
            <Image src="/assets/site/philosophy-center.jpg" alt="" fill sizes="(min-width:1024px) 38vw, 1px" className="object-cover" />
            <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-[0.9rem] text-ink shadow-[var(--shadow-soft)] backdrop-blur-md transition-colors group-hover:bg-white">
              <MapPin width={16} height={16} className="text-sage-700" />
              Penestanan, Ubud
            </span>
          </a>
        </div>

        {/* intro, ways to reach us, form */}
        <div className="min-w-0" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
          <h2 className="text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05] text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>
            Contact Us
          </h2>
          <span className="mt-5 block h-0.5 w-12 rounded-full bg-sage-700" aria-hidden />
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
            Have a question, want to join a retreat, or simply want to say hello? We’d love to hear from you. Our team will get back to you as soon as possible.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {reasons.map(({ Icon, title, text, href, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-800 transition-colors group-hover:bg-sage-200">
                    <Icon width={24} height={24} strokeWidth={1.4} />
                  </span>
                  <span>
                    <span className="block text-[1.12rem] text-sage-950 group-hover:text-sage-800" style={{ fontFamily: "var(--font-serif)" }}>{title}</span>
                    <span className="mt-0.5 block text-[0.95rem] leading-snug text-ink-soft">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* form card */}
          <div className="mt-10 rounded-[1.4rem] border border-white/80 bg-cream-50 p-6 shadow-[var(--shadow-lift)] sm:p-8 2xl:p-9">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
              <div>
                <h3 className="whitespace-nowrap text-[clamp(1.7rem,2vw,2.1rem)] leading-tight text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>
                  Send Us a Message
                </h3>
                <span className="mt-3 block h-0.5 w-12 rounded-full bg-sage-700" aria-hidden />
              </div>
              <p className="hidden items-center gap-3 pt-1 text-sage-700 sm:flex" aria-hidden>
                <Leaf width={32} height={32} strokeWidth={1} className="-rotate-12 text-sage-400" />
                <span className="whitespace-nowrap text-[1rem] italic leading-tight" style={{ fontFamily: "var(--font-accent)" }}>
                  Your journey
                  <br />
                  matters to us.
                </span>
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
