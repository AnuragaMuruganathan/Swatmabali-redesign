import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import ExperienceCard from "@/components/ExperienceCard";
import CtaBanner from "@/components/CtaBanner";
import { experiences } from "@/content/experiences";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "Swatma Experiences – Private Wellness in Ubud",
  description:
    "Discover private Bali wellness experiences in Ubud: Nervous System Reset, Private Yoga, Musculoskeletal Restoration, Mental and Physical Wellness.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero title="Curated Experiences for Mind, Body & Soul" image="/assets/site/sli.jpeg" imageAlt="Sound healing session at Swatma" position="center 40%" />

      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <SectionHeading
            title="Swatma Experiences"
            subtitle="Discover private Bali wellness experiences in Ubud, designed to help you slow down, reconnect, restore balance, and reduce stress. From therapeutic wellness and emotional healing to stress relief, self-discovery, and inner clarity, each experience is thoughtfully curated around your personal wellbeing journey."
          />
          {/* wrapping row so an incomplete last row sits centred */}
          <ul className="mt-9 flex flex-wrap justify-center gap-6">
            {experiences.map((e, i) => (
              <li key={e.slug} className="w-full sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]">
                <ExperienceCard e={e} index={i} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
