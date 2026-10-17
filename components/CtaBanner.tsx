import Link from "next/link";
import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { ArrowRight, Leaf, Lotus, Sun } from "./icons";

const promises: { Icon: ComponentType<SVGProps<SVGSVGElement>>; label: string }[] = [
  { Icon: Leaf, label: "Rooted in Tradition" },
  { Icon: Lotus, label: "Guided by Expertise" },
  { Icon: Sun, label: "Real, Lasting Change" },
];

/** Closing call to action: stone-bowl photo left, olive leaves right. */
export default function CtaBanner() {
  return (
    <section
      className="relative isolate overflow-hidden bg-cream-100 lg:flex lg:min-h-[var(--cta-h)] lg:flex-col lg:justify-center"
      // desktop: this banner + the footer fill exactly the last screen (below the sticky header)
      style={{ ["--cta-h" as string]: "calc(100svh - 4.25rem - var(--footer-h, 20rem))" }}
    >
      {/* imagery — on desktop sized by the banner's height so the composition holds at any screen size */}
      <Image
        src="/assets/site/cta-olive-leaves.webp"
        alt=""
        width={678}
        height={335}
        sizes="(min-width:1024px) 33vw, 14rem"
        className="pointer-events-none absolute right-0 top-0 -z-10 w-56 opacity-70 sm:w-72 lg:h-[44%] lg:w-auto lg:opacity-100"
      />
      <Image
        src="/assets/site/cta-sage-curves.webp"
        alt=""
        width={678}
        height={438}
        sizes="(min-width:1024px) 33vw, 18rem"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 w-72 opacity-70 sm:w-96 lg:h-[57%] lg:w-auto lg:opacity-100"
      />
      <Image
        src="/assets/site/cta-bowl.webp"
        alt="Stone water bowl with floating frangipani flowers"
        width={660}
        height={768}
        sizes="(min-width:1024px) 34vw, 80vw"
        className="pointer-events-none absolute bottom-0 left-0 -z-10 hidden h-full w-auto max-w-[34vw] object-cover object-[right_bottom] lg:block"
      />

      <div className="container-x relative pb-0 pt-14 text-center lg:pb-[clamp(2.5rem,calc(var(--cta-h)*0.09),5.5rem)] lg:pt-[clamp(0.75rem,calc(var(--cta-h)*0.03),5.5rem)]" data-reveal>
        <div className="flex items-center justify-center gap-5 text-sage-700 lg:[@media(max-height:820px)]:hidden" aria-hidden>
          <span className="h-px w-11 bg-sage-400" />
          <Lotus width={44} height={44} strokeWidth={1} className="lg:size-[clamp(1.75rem,calc(var(--cta-h)*0.058),2.9rem)]" />
          <span className="h-px w-11 bg-sage-400" />
        </div>

        <h2
          className="mx-auto mt-6 max-w-[16ch] text-[clamp(2.3rem,3.6vw,4.6rem)] leading-[1.12] text-sage-900 sm:max-w-none lg:mt-[clamp(0.5rem,calc(var(--cta-h)*0.035),1.75rem)] lg:text-[clamp(1.75rem,min(3.6vw,calc(var(--cta-h)*0.085)),4.6rem)]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Your healing begins{" "}
          <br className="hidden sm:block" />
          when you address the{" "}
          <span className="relative inline-block">
            root cause
            <svg aria-hidden viewBox="0 0 240 14" preserveAspectRatio="none" className="absolute -bottom-[0.32em] left-[3%] h-[0.22em] w-[92%] text-sage-500/80">
              <path d="M2 11C62 3 150 0 238 8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
        </h2>

        <p className="mx-auto mt-9 max-w-2xl text-[clamp(1.08rem,1.25vw,1.35rem)] leading-relaxed text-ink-soft lg:mt-[clamp(0.6rem,calc(var(--cta-h)*0.05),2.5rem)] lg:text-[clamp(0.95rem,min(1.25vw,calc(var(--cta-h)*0.029)),1.35rem)]">
          A single conversation can begin a lifetime of inner balance.{" "}
          <br className="hidden md:block" />
          We will hold the space with care, expertise and quiet reverence.
        </p>

        <Link
          href="/#contact"
          className="btn group mt-9 min-h-14 bg-sage-900 px-10 text-[1.1rem] !font-normal text-white shadow-[var(--shadow-lift)] hover:bg-sage-950 lg:mt-[clamp(0.6rem,calc(var(--cta-h)*0.045),2.25rem)] lg:min-h-[clamp(2.6rem,calc(var(--cta-h)*0.08),3.75rem)]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Book Your Discovery Session
          <ArrowRight width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <ul className="mx-auto mt-11 grid max-w-2xl grid-cols-3 divide-x divide-sage-200 lg:mt-[clamp(0.6rem,calc(var(--cta-h)*0.055),2.75rem)]">
          {promises.map(({ Icon, label }) => (
            <li key={label} className="flex flex-col items-center gap-3 px-2 sm:px-6 lg:gap-[clamp(0.35rem,calc(var(--cta-h)*0.016),0.75rem)]">
              <span className="grid size-14 place-items-center rounded-full bg-sage-100 text-sage-800 sm:size-16 lg:size-[clamp(2rem,calc(var(--cta-h)*0.083),4rem)]" aria-hidden>
                <Icon width={28} height={28} strokeWidth={1.2} />
              </span>
              <span className="text-[0.9rem] leading-snug text-ink-soft sm:text-[1.02rem]">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* phones & tablets: the bowl photo closes the banner */}
      <Image
        src="/assets/site/cta-bowl.webp"
        alt=""
        width={660}
        height={768}
        sizes="80vw"
        className="pointer-events-none -mt-6 block w-[78%] max-w-sm lg:hidden"
      />
    </section>
  );
}
