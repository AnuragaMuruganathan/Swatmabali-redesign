import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import WeeklySchedule from "@/components/WeeklySchedule";
import Gallery from "@/components/Gallery";
import ContactSection from "@/components/ContactSection";
import { Leaf } from "@/components/icons";
import { studioGallery, weeklySchedule } from "@/content/schedule";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "Wellness Studio – Kundalini & Yin Yoga Classes in Ubud",
  description:
    "Weekly Kundalini and Yin Yoga classes at Swatma Wellness Studio, Ubud, Bali. View the schedule and book your class.",
  alternates: { canonical: "/wellness-studio" },
};

export default function WellnessStudioPage() {
  return (
    <>
      <PageHero title="Swatma Wellness Studio, Ubud, Bali" image="/assets/site/wellness-main.jpg" imageAlt="Meditation beneath the Sanskrit wall at Swatma studio" position="center 100%" />

      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="right" />
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[var(--radius-soft)] shadow-[var(--shadow-lift)]" data-reveal>
            <Image src="/assets/blog/101.jpg" alt="Yoga Classes Ubud Bali" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <SectionHeading title="Welcome To Swatma Wellness Studio" align="left" />
            <p className="mt-8 text-ink-soft">
              Swatma Wellness is a holistic wellbeing sanctuary in the spiritual heart of Ubud, Bali, dedicated to guiding individuals toward complete physical, mental, emotional, and spiritual harmony. Blending the ancient traditions of yoga, and energy healing with modern psychological sciences, we offer an integrated approach to healing and self-transformation. Our team of experienced yoga teachers, wellness coaches, therapists, counsellors, and spiritual practitioners work together to create personalized, meaningful experiences that help individuals reconnect with their inner wisdom and live a more conscious, vibrant, and balanced life.
            </p>
          </div>
        </div>
      </section>

      <section id="schedule" className="section scroll-mt-24 bg-cream-200 relative isolate overflow-clip">
        <SectionDecor variant="left" />
        <div className="container-x">
          <div className="mb-6 flex justify-center text-sage-400" aria-hidden>
            <Leaf width={34} height={34} />
          </div>
          <SectionHeading
            eyebrow="Ubud, Bali Studio"
            title="Find Your Balance: Our Weekly Schedule"
            subtitle="Ready to commit to your well-being? Our schedule is designed to offer a diverse range of classes and sessions that fit your week."
          />
          <div className="mt-8">
            <WeeklySchedule days={weeklySchedule} />
          </div>
        </div>
      </section>

      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <SectionHeading title="A Glimpse Into Wellness Journeys" />
          <div className="mt-12">
            <Gallery layout="strip" images={studioGallery.map((src) => ({ src, alt: "Class at Swatma Wellness Studio" }))} label="Studio photos" />
          </div>
        </div>
      </section>

      <ContactSection image="/assets/site/swatma-contact-yoga.jpg" />
    </>
  );
}
