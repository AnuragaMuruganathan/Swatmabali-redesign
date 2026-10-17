import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBanner from "@/components/CtaBanner";
import { ArrowRight, Lotus, Quote } from "@/components/icons";
import LeafSprig from "@/components/LeafSprig";
import SectionDecor from "@/components/SectionDecor";
import { founders } from "@/content/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Swatma Wellness is a holistic wellbeing sanctuary in the spiritual heart of Ubud, Bali, blending yoga and energy healing with modern psychological sciences.",
  alternates: { canonical: "/about" },
};

const practices = [
  "Hatha Yoga", "Yin Yoga", "Kundalini Yoga", "Meditation", "Pranayama", "Breathwork",
  "Sound Healing", "Reiki", "Chakra Healing", "Energy Healing", "Holistic Therapies",
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Swatma Wellness" image="/assets/site/about-us-main.jpg" imageAlt="Sound healing circle at Swatma Wellness" position="center 22%" />

      {/* Mission */}
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="right" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="relative isolate mx-auto w-full max-w-lg lg:max-w-none" data-reveal>
            {/* sage blob + leaf line-art behind the photo */}
            <svg aria-hidden viewBox="0 0 600 500" preserveAspectRatio="none" className="absolute -left-[8%] -top-[6%] -z-10 h-[112%] w-[116%] text-sage-100">
              <path fill="currentColor" d="M300 18c128-10 262 44 286 168 24 122-28 250-150 288C318 512 168 502 88 432 10 364-2 254 28 162 58 70 174 28 300 18Z" />
            </svg>
            <LeafSprig className="pointer-events-none absolute -left-16 top-[30%] -z-10 hidden w-44 -rotate-[62deg] text-sage-400/55 sm:block" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem_5.5rem_2rem_4.5rem] border-4 border-white shadow-[var(--shadow-lift)]">
              <Image src="/assets/team/about-mission.jpg" alt="Our Mission" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            {/* "Holistic Living" badge, as on the homepage */}
            <div aria-hidden className="absolute -right-3 -top-8 size-32 sm:-right-8 sm:-top-10 sm:size-36">
              <svg viewBox="0 0 160 160" className="absolute inset-0 size-full overflow-visible">
                <path id="about-page-badge-arc" d="M32 128A68 68 0 0 1 80 12A68 68 0 0 1 128 128" fill="none" />
                <text className="fill-sage-800 text-[9px] uppercase tracking-[0.3em]">
                  <textPath href="#about-page-badge-arc" startOffset="50%" textAnchor="middle">Holistic Living</textPath>
                </text>
              </svg>
              <div className="absolute inset-[25%] grid place-items-center rounded-full bg-sage-700 text-white shadow-[var(--shadow-soft)] ring-4 ring-cream-100">
                <Lotus width={30} height={30} strokeWidth={1.2} />
              </div>
            </div>
          </div>
          <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <SectionHeading title="About Us" align="left" />
            <div className="mt-8 space-y-5 text-ink-soft">
              <p>
                Swatma Wellness is a holistic wellbeing sanctuary in the spiritual heart of Ubud, Bali, dedicated to guiding individuals toward complete physical, mental, emotional, and spiritual harmony. Blending the ancient traditions of yoga, and energy healing with modern psychological sciences, we offer an integrated approach to healing and self-transformation. Our team of experienced yoga teachers, wellness coaches, therapists, counsellors, and spiritual practitioners work together to create personalized, meaningful experiences that help individuals reconnect with their inner wisdom and live a more conscious, vibrant, and balanced life.
              </p>
            </div>
            {/* the sutra on the studio wall, shown in the photo */}
            <figure className="mt-8 flex items-center gap-5 rounded-[1.25rem] border border-sage-200/70 bg-sage-50/80 px-6 py-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-sage-700 shadow-[var(--shadow-soft)]" aria-hidden>
                <Quote width={18} height={18} />
              </span>
              <blockquote>
                <p lang="sa" className="text-[1.35rem] leading-tight text-sage-900">अथ योगानुशासनम्</p>
                <p className="mt-1 italic text-ink-soft">“Let’s begin the discipline of Yoga”</p>
              </blockquote>
            </figure>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/wellness-studio" className="btn btn-primary group">
                Explore the Studio <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="/team" className="btn btn-outline">Meet the Team</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars (the two the live site describes) */}
      <section className="section relative isolate overflow-clip bg-cream-200">
        <SectionDecor variant="left" />
        <div className="container-x">
          <SectionHeading title="Swatma Experiences" subtitle="At Swatma, our “Swatma Experiences” encompass four transformative pillars." />
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <article className="card p-8 sm:p-10" data-reveal>
              <p className="eyebrow">Pillar</p>
              <h3 className="mt-3 text-[1.9rem]">Physical Fitness &amp; Wellness Coaching</h3>
              <p className="mt-5 text-ink-soft">
                Physical Fitness &amp; Wellness Coaching includes yoga, posture correction, stress management, weight balancing, joint mobility work, injury and pain management, myofascial release, musculoskeletal alignment, muscle imbalance correction, body-weight training, and Ayurvedic lifestyle counselling. These programs restore bodily strength while cultivating sustainable, healthy living habits.
              </p>
            </article>
            <article className="card p-8 sm:p-10" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
              <p className="eyebrow">Pillar</p>
              <h3 className="mt-3 text-[1.9rem]">Mental &amp; Energetic Healing</h3>
              <p className="mt-5 text-ink-soft">
                Mental &amp; Energetic Healing supports emotional resilience and inner peace through meditation, pranayama, breathwork, Reiki, chakra balancing, aura cleansing, and sound healing therapies designed to harmonize the nervous system, clear energy blockages, and awaken higher awareness.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Long-form intro */}
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="right" />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
            <p className="eyebrow">Yoga, Healing &amp; Holistic Wellness in Ubud, Bali</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,2.9rem)]">A space to slow down, reconnect, heal, and grow.</h2>
            <span className="rule mt-5" aria-hidden />
            <ul className="mt-8 flex flex-wrap gap-2">
              {practices.map((p) => (
                <li key={p} className="rounded-full bg-sage-100 px-4 py-1.5 text-[0.9rem] text-sage-900">{p}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-5 text-ink-soft" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p>
              Swatma Wellness is a holistic wellness centre and yoga studio in Ubud, Bali, offering yoga classes, meditation, healing therapies, wellness coaching, and transformative mind-body experiences. Located in the spiritual heart of Ubud, Swatma is a welcoming space for anyone seeking greater physical health, mental clarity, emotional balance, inner peace, and conscious living.
            </p>
            <p>
              Our philosophy is rooted in the belief that true wellbeing comes from bringing the body, mind, emotions, energy, and spirit into balance. We combine traditional yogic and holistic healing practices with contemporary wellness approaches to create meaningful experiences that support both everyday wellbeing and deeper personal transformation.
            </p>
            <p>
              At Swatma, you can explore a diverse range of <strong className="text-ink">yoga and wellness experiences in Ubud</strong>, including Hatha Yoga, Yin Yoga, Kundalini Yoga, meditation, pranayama, breathwork, sound healing, Reiki, chakra healing, energy healing, and holistic therapies. Our sessions are suitable for beginners as well as experienced practitioners, with an emphasis on awareness, authenticity, and individual needs.
            </p>
            <p>
              Beyond yoga, our wellness approach includes stress management, mobility and flexibility, posture correction, pain and injury support, myofascial release, functional movement, bodyweight training, Ayurvedic lifestyle guidance, emotional wellbeing, and holistic wellness coaching. These experiences are designed to help you move better, breathe deeper, manage stress, reconnect with yourself, and develop healthier and more conscious ways of living.
            </p>
            <p>
              Our team of experienced yoga teachers, wellness coaches, therapists, counsellors, and holistic healing practitioners brings different areas of expertise together under one roof. Rather than following a one-size-fits-all approach, we encourage each guest to discover the practices and experiences that best support their personal wellness journey.
            </p>
            <p>
              Whether you are visiting Bali and looking for yoga classes in Ubud, searching for meditation and healing in Ubud, exploring holistic wellness in Bali, seeking stress relief and relaxation, or beginning a deeper journey of self-discovery, Swatma Wellness offers a space to slow down, reconnect, heal, and grow.
            </p>
            <p className="font-[family-name:var(--font-accent)] text-[1.35rem] italic text-sage-800">
              Swatma Wellness — Yoga, Healing &amp; Holistic Wellness in Ubud, Bali.
            </p>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="section relative isolate overflow-clip bg-cream-200">
        <SectionDecor variant="both" />
        <div className="container-x">
          <SectionHeading title="Founders & Leadership" />
          <div className="mt-16 space-y-16 lg:space-y-24">
            {founders.map((f, i) => (
              <article key={f.name} className={`grid items-center gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2 lg:grid-cols-[1.25fr_0.75fr]" : ""}`}>
                <div className="arch relative mx-auto aspect-[4/5] w-full max-w-sm !rounded-b-[2rem] shadow-[var(--shadow-lift)]" data-reveal>
                  <Image src={f.image} alt={f.name} fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-top" />
                </div>
                <div className="card relative p-8 sm:p-12" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
                  <Quote className="text-sage-300" width={40} height={40} />
                  <div className="mt-4 space-y-4 text-ink-soft">
                    {f.quote.map((q, k) => (
                      <p key={k}>{q}</p>
                    ))}
                  </div>
                  <h3 className="mt-8 text-[1.9rem]">{f.name}</h3>
                  <p className="mt-2 text-[0.92rem] text-muted">{f.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team banner */}
      <section className="relative isolate overflow-hidden">
        <Image src="/assets/site/our-team.jpg" alt="The Swatma Wellness team in the Ubud studio" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-sage-950/72" />
        <div className="container-x section text-center text-white" data-reveal>
          <h2 className="text-[clamp(2.2rem,5vw,3.4rem)] text-white">Our Team</h2>
          <span className="rule mx-auto mt-5 bg-white/70" aria-hidden />
          <p className="mx-auto mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-white/95">
            Swatma Wellness brings together a dedicated team of yoga teachers, wellness coaches, therapists, and spiritual practitioners committed to guiding individuals toward complete physical, mental, and emotional wellbeing. Through a harmonious blend of ancient healing traditions and modern therapeutic approaches, our team creates meaningful, personalized experiences that help people reconnect with their inner balance and live a more conscious, vibrant life.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/#contact" className="btn btn-light">Work With Us</Link>
            <Link href="/team" className="btn border border-white/60 text-white hover:bg-white hover:text-sage-900">Meet the Team</Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
