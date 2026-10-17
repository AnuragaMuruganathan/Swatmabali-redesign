import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TeamGrid from "@/components/TeamGrid";
import CtaBanner from "@/components/CtaBanner";
import { team } from "@/content/team";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "Our Team – Yoga Teachers in Ubud",
  description: "Meet the yoga teachers, therapists and founders guiding you at Swatma Wellness, Ubud, Bali.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <PageHero title="Our Team" image="/assets/site/our-team.jpg" imageAlt="The Swatma Wellness team" position="center 15%" />
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <SectionHeading title="The Masters of Stillness" subtitle="Guided by lineage, informed by science." />
          <div className="mt-9">
            <TeamGrid members={team} />
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
