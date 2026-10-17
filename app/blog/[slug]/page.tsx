import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import CtaBanner from "@/components/CtaBanner";
import { ArrowLeft } from "@/components/icons";
import { formatDate, getPost, posts } from "@/content/blog";
import { site } from "@/content/site";
import SectionDecor from "@/components/SectionDecor";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", images: [p.image], publishedTime: p.date },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    image: `${site.url}${p.image}`,
    datePublished: p.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        {/* title + cover photo fill the first screen below the header */}
        <div className="flex min-h-[calc(100svh-7.5rem)] flex-col lg:min-h-[calc(100svh-7.75rem)]">
        <header className="bg-cream-200 pb-8 pt-6 md:pt-8">
          <div className="container-x max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-[0.9rem] text-sage-800 hover:underline" style={{ fontFamily: "var(--font-ui)" }}>
              <ArrowLeft width={16} height={16} /> The Swatma Journal
            </Link>
            <p className="eyebrow mt-6">The Swatma Journal · <time dateTime={p.date}>{formatDate(p.date)}</time></p>
            <h1 className="mt-4 animate-fade-up text-[clamp(2.2rem,5vw,3.5rem)]">{p.title}</h1>
            <span className="rule mt-6" aria-hidden />
          </div>
        </header>
        <div className="flex flex-1 flex-col bg-gradient-to-b from-cream-200 from-50% to-cream-100 to-50% pb-6 lg:pb-8">
          <div className="container-x flex max-w-5xl flex-1 flex-col">
            <div className="relative min-h-[11rem] flex-1 overflow-hidden rounded-[var(--radius-soft)] shadow-[var(--shadow-lift)]">
              <Image src={p.image} alt={p.title} fill priority sizes="(min-width:1024px) 960px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
        </div>
        <div className="container-x max-w-3xl py-14 md:py-20">
          <div className="prose-swatma" dangerouslySetInnerHTML={{ __html: p.html }} />
        </div>
      </article>

      <section className="section bg-cream-200 relative isolate overflow-clip">
        <SectionDecor variant="both" />
        <div className="container-x">
          <h2 className="text-center text-[clamp(2rem,4vw,2.8rem)]">Continue Reading</h2>
          <span className="rule mx-auto mt-5" aria-hidden />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((x, i) => (
              <BlogCard key={x.slug} post={x} index={i} />
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
