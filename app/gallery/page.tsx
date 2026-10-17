import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "Gallery – Retreat Locations",
  description: "Explore moments from our wellness journey at Swatma Wellness, Ubud, Bali.",
  alternates: { canonical: "/gallery" },
};

// The five CMS gallery images from gallery.php, plus studio photos used elsewhere on the site.
const images = [
  "/assets/cafe/cafe-gallery-4.jpg",
  "/assets/gallery/1777475258_9805_monday.jpg",
  "/assets/gallery/1777475625_6845_friday-3.jpg",
  "/assets/gallery/1777520819_5938_saturday.jpg",
  "/assets/cafe/cafe-gallery-1.jpg",
  "/assets/site/about-us-main.jpg",
  "/assets/site/sli.jpeg",
  "/assets/site/our-team.jpg",
  "/assets/site/wellness-studio.jpg",
  "/assets/site/philosophy-center.jpg",
  "/assets/site/103.jpg",
].map((src) => ({ src, alt: "Swatma Wellness, Ubud" }));

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Swatma Gallery" subtitle="Explore moments from our wellness journey" image="/assets/site/wellness-studio.jpg" />
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <Gallery layout="tiles" images={images} label="Swatma gallery" />
        </div>
      </section>
    </>
  );
}
