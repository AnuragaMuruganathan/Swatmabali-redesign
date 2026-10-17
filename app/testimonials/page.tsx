import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import { testimonials } from "@/content/testimonials";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "Testimonials – Real Stories from Our Wellness Journey",
  description: "Guest stories from yoga, breathwork and sound healing at Swatma Wellness, Ubud, Bali.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero title="Swatma Testimonials" subtitle="Real Stories from Our Wellness Journey" image="/assets/site/101.jpeg" position="center 60%" compact />
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <Testimonials items={testimonials} layout="grid" />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
