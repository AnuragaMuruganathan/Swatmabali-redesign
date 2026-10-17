import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BlogCard from "@/components/BlogCard";
import { posts } from "@/content/blog";
import SectionDecor from "@/components/SectionDecor";

export const metadata: Metadata = {
  title: "The Swatma Journal – Yoga & Wellness Blog",
  description: "Insights and rituals on Yin Yoga, Kundalini Yoga and holistic wellness in Ubud, Bali.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero title="The Swatma Journal" subtitle="Insights & Rituals" image="/assets/blog/1785750018_101.jpg" position="center 40%" compact />
      <section className="section relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p, i) => (
              <BlogCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
