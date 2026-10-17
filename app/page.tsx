import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import TeamGrid from "@/components/TeamGrid";
import Testimonials from "@/components/Testimonials";
import JournalGrid from "@/components/JournalGrid";
import ContactSection from "@/components/ContactSection";
import CtaBanner from "@/components/CtaBanner";
import { ArrowRight } from "@/components/icons";
import LeafSprig from "@/components/LeafSprig";
import { featuredTeam } from "@/content/team";
import { testimonials } from "@/content/testimonials";
import { posts } from "@/content/blog";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-7.5rem)] items-center overflow-hidden lg:min-h-[calc(100svh-7.75rem)]">
        <Image src="/assets/site/banner-video-poster.jpg" alt="" fill priority sizes="100vw" className="-z-30 object-cover" />
        <HeroVideo src="/assets/video/hero.mp4" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(31_58_48/0.35),rgb(31_58_48/0.6))]" />
        <div className="container-x py-24 text-center text-white">
          <h1 className="mx-auto max-w-5xl text-[clamp(1.9rem,5.4vw,4.4rem)] leading-[1.1] text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.3)]">
            At Swatma, we weave the sacred teachings of India and Bali into immersive wellness experiences.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl animate-fade-up text-[clamp(1.05rem,1.6vw,1.25rem)] text-white/90 [animation-delay:150ms]">
            Whether you’re seeking detox, clarity, renewal, or celebration, Swatma is your spiritual home for healing and transformation.
          </p>
          <div className="mx-auto mt-10 flex max-w-sm animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
            <Link href="/wellness-studio#schedule" className="btn btn-primary">
              Yoga Classes in Ubud – Daily Schedule
            </Link>
            <Link href="/experiences" className="btn border border-white/60 text-white hover:bg-white hover:text-sage-900">
              Swatma Experiences
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section relative isolate overflow-hidden pb-12 pt-5 lg:pb-14 lg:pt-6">
        {/* soft organic wash + leaf line-art, bottom right */}
        <div aria-hidden className="absolute -bottom-24 -right-28 -z-10 size-[26rem] rounded-full bg-sage-100/60" />
        <LeafSprig className="pointer-events-none absolute -bottom-4 -right-6 -z-10 w-56 -rotate-[70deg] text-sage-400/45" />

        <div className="container-x">
          <div className="mt-6 grid items-center gap-14 lg:mt-8 lg:grid-cols-[1.08fr_1fr] lg:gap-12 xl:gap-14">
            <div className="relative isolate ml-9 mt-9 sm:ml-12 sm:mt-8 lg:ml-8" data-reveal>
              {/* sage blob behind the photo */}
              <svg aria-hidden viewBox="0 0 600 500" preserveAspectRatio="none" className="absolute -left-[9%] -top-[16%] -z-10 h-[124%] w-[112%] text-sage-100">
                <path fill="currentColor" d="M300 18c128-10 262 44 286 168 24 122-28 250-150 288C318 512 168 502 88 432 10 364-2 254 28 162 58 70 174 28 300 18Z" />
              </svg>
              <LeafSprig className="pointer-events-none absolute -left-24 top-[38%] -z-10 hidden w-44 sm:block -rotate-[62deg] text-sage-400/55" />

              <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[2.25rem_5.5rem_2rem_4.5rem] border-4 border-white shadow-[var(--shadow-lift)]">
                <Image src="/assets/site/103.jpg" alt="Wellness Center Ubud Bali" fill sizes="(min-width:1024px) 48vw, 100vw" className="object-cover" />
              </div>

              {/* "Holistic Living" badge on the photo's corner */}
              <div aria-hidden className="absolute -left-12 -top-12 size-32 sm:-left-16 sm:-top-14 sm:size-40">
                <svg viewBox="0 0 160 160" className="absolute inset-0 size-full overflow-visible">
                  <path id="about-badge-arc" d="M49 124A54 54 0 0 1 80 26" fill="none" />
                  <text className="fill-sage-800 text-[8.5px] uppercase tracking-[0.28em]" style={{ fontFamily: "var(--font-ui)" }}>
                    <textPath href="#about-badge-arc" startOffset="2%">Holistic Living</textPath>
                  </text>
                </svg>
                <div className="absolute inset-[25%] grid place-items-center rounded-full bg-sage-700 text-white shadow-[var(--shadow-soft)] ring-4 ring-cream-100">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" className="size-[42%]">
                    <path d="M6 21.5c1.8-6 5.2-11 11-16" />
                    <path d="M9.6 14.6C5.4 14.4 3 10.6 3.6 6c4.4.4 6.8 4.2 6 8.6Z" />
                    <path d="M9.6 14.6C7.6 12 6 9 3.6 6" />
                    <path d="M12.4 10.6c-.2-4.4 2.6-7.6 7.2-8.1.3 4.5-2.6 7.7-7.2 8.1Z" />
                    <path d="M12.4 10.6c2-2.7 4.4-5.6 7.2-8.1" />
                  </svg>
                </div>
              </div>
            </div>

            <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
              <h2 className="text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>
                A Space for Healing, Growth and Connection
              </h2>
              <p className="mt-4 text-[1.05rem] italic text-sage-800">Rooted in tradition. Inspired by nature. Dedicated to your well-being.</p>
              <div className="mt-6 space-y-4 text-ink-soft">
                <p>
                  Swatma Wellness is a holistic wellness centre and yoga studio in Ubud, Bali, offering yoga classes, meditation, healing therapies, wellness coaching, and transformative mind-body experiences. Located in the spiritual heart of Ubud, Swatma is a welcoming space for anyone seeking greater physical health, mental clarity, emotional balance, inner peace, and conscious living.
                </p>
                <p>
                  Our philosophy is rooted in the belief that true wellbeing comes from bringing the body, mind, emotions, energy, and spirit into balance. We combine traditional yogic and holistic healing practices with contemporary wellness approaches to create meaningful experiences that support both everyday wellbeing and deeper personal transformation.
                </p>
              </div>
              <Link href="/about" className="btn btn-primary group mt-8">
                Read More<span className="sr-only"> about Swatma Wellness</span>
                <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Masters of Stillness */}
      <section className="section relative isolate overflow-hidden pb-12 pt-5 lg:pb-14 lg:pt-6">
        {/* soft sage washes + leaf line-art at the edges */}
        <div aria-hidden className="absolute -left-40 top-16 -z-10 size-[28rem] rounded-full bg-sage-100/55" />
        <div aria-hidden className="absolute -right-28 top-12 -z-10 size-[17rem] rounded-full bg-sage-100/55" />
        <div aria-hidden className="absolute -bottom-40 -right-40 -z-10 size-[30rem] rounded-full bg-sage-100/40" />
        <LeafSprig className="pointer-events-none absolute -left-16 top-56 -z-10 hidden w-72 -rotate-[58deg] text-sage-400/50 md:block" />
        <LeafSprig className="pointer-events-none absolute -right-14 top-32 -z-10 hidden w-64 -scale-x-100 rotate-[28deg] text-sage-400/50 md:block" />

        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <h2 className="text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05] text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>
              The Masters of Stillness
            </h2>
            <span className="rule mx-auto mt-6 !h-px !w-12 !bg-sage-700" aria-hidden />
            <p className="mt-6 text-[1.05rem] text-ink-soft" style={{ fontFamily: "var(--font-ui)" }}>Guided by lineage, informed by science.</p>
          </div>
          <div className="mt-8 lg:mt-6">
            <TeamGrid members={featuredTeam} />
          </div>
          <div className="mt-6 text-center">
            <Link href="/team" className="btn group min-h-12 border border-sage-800 px-10 text-[0.95rem] text-sage-900 hover:bg-sage-800 hover:text-white">
              View All Instructors <ArrowRight width={17} height={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Healing Transformations */}
      <section className="section relative isolate overflow-hidden pb-12 pt-5 lg:pb-14 lg:pt-6">
        <div aria-hidden className="absolute -left-48 top-20 -z-10 size-[30rem] rounded-full bg-sage-100/50" />
        <div aria-hidden className="absolute -right-40 top-40 -z-10 size-[24rem] rounded-full bg-sage-100/45" />
        <LeafSprig className="pointer-events-none absolute -left-10 top-6 -z-10 hidden w-64 -rotate-[48deg] text-sage-400/50 md:block" />
        <LeafSprig className="pointer-events-none absolute -bottom-10 -right-8 -z-10 hidden w-80 -scale-x-100 rotate-[20deg] text-sage-400/45 md:block" />

        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <h2 className="text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05] text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>
              Healing Transformations
            </h2>
            <span className="rule mx-auto mt-5 !h-px !w-12 !bg-sage-700" aria-hidden />
            <p className="mx-auto mt-6 max-w-2xl text-[1.25rem] font-medium leading-snug text-ink-soft" style={{ fontFamily: "var(--font-accent)" }}>
              Stories of emotional recovery, inner balance, and a more mindful way of living through yoga, healing, and self-discovery.
            </p>
          </div>
          <div className="mt-8">
            <Testimonials items={testimonials} />
          </div>
          <div className="mt-6 text-center">
            <Link href="/testimonials" className="btn group min-h-12 border border-sage-800 px-9 text-[0.95rem] text-sage-900 hover:bg-sage-800 hover:text-white">
              View All Stories <ArrowRight width={17} height={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Journal */}
      <section className="section relative isolate overflow-hidden pb-12 pt-5 lg:pb-14 lg:pt-6">
        <div aria-hidden className="absolute -left-44 -top-10 -z-10 size-[30rem] rounded-full bg-sage-100/50" />
        <div aria-hidden className="absolute -right-32 top-24 -z-10 size-[22rem] rounded-full bg-sage-100/45" />
        <LeafSprig className="pointer-events-none absolute -left-8 top-6 -z-10 hidden w-60 -rotate-[40deg] text-sage-400/50 md:block" />
        <LeafSprig className="pointer-events-none absolute -bottom-6 -left-10 -z-10 hidden w-56 -rotate-[70deg] text-sage-400/45 md:block" />
        <LeafSprig className="pointer-events-none absolute -bottom-10 -right-6 -z-10 hidden w-60 -scale-x-100 rotate-[24deg] text-sage-400/45 md:block" />


        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <h2 className="text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05] text-sage-900" style={{ fontFamily: "var(--font-serif)" }}>
              The Swatma Journal
            </h2>
            <span className="rule mx-auto mt-5 !h-px !w-12 !bg-sage-700" aria-hidden />
            <p className="mx-auto mt-6 max-w-2xl text-[1.05rem] text-ink-soft" style={{ fontFamily: "var(--font-ui)" }}>
              Stories, practices, and perspectives for a more mindful, balanced life.
            </p>
          </div>
          <div className="mt-7">
            <JournalGrid posts={posts} />
          </div>
          <div className="mt-6 text-center">
            <Link href="/blog" className="btn group min-h-12 border border-sage-800 bg-cream-50/70 px-9 text-[0.95rem] text-sage-900 hover:bg-sage-800 hover:text-white">
              View All Articles <ArrowRight width={17} height={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
      <CtaBanner />
    </>
  );
}
