import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExperienceCard from "@/components/ExperienceCard";
import { ArrowLeft, Clock } from "@/components/icons";
import { bookingHref, experiences, getExperience, guideFor } from "@/content/experiences";
import SectionDecor from "@/components/SectionDecor";

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getExperience((await params).slug);
  if (!e) return {};
  return {
    title: `${e.title} – Swatma Experiences`,
    description: e.tagline ?? `${e.title} at Swatma Wellness, Ubud, Bali.`,
    alternates: { canonical: `/experiences/${e.slug}` },
    openGraph: { images: [e.image] },
  };
}

export default async function ExperienceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const e = getExperience((await params).slug);
  if (!e) notFound();
  const guide = guideFor(e);
  const others = experiences.filter((x) => x.slug !== e.slug).slice(0, 3);

  return (
    <>
      <section className="bg-cream-200 pb-6 pt-5 md:pb-14 md:pt-10 relative isolate flex min-h-[calc(100svh-7.5rem)] flex-col justify-center overflow-clip lg:min-h-[calc(100svh-7.75rem)]">
        <SectionDecor variant="corners" />
        <div className="container-x">
          <Link href="/experiences" className="inline-flex items-center gap-2 text-[0.9rem] text-sage-800 hover:underline" style={{ fontFamily: "var(--font-ui)" }}>
            <ArrowLeft width={16} height={16} /> All Experiences
          </Link>
          <div className="mt-5 grid items-center gap-6 lg:mt-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-soft)] shadow-[var(--shadow-lift)] lg:aspect-auto lg:h-[min(36rem,calc(100svh-7.75rem-10.5rem))]">
              <Image src={e.image} alt={e.title} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="animate-fade-up">
              <p className="eyebrow">Swatma Experiences</p>
              <h1 className="mt-3 text-[clamp(2rem,5vw,3.6rem)] lg:mt-4">{e.title}</h1>
              <span className="rule mt-5" aria-hidden />
              {e.tagline && <p className="mt-4 text-[1.15rem] text-sage-800 lg:mt-6">{e.tagline}</p>}
              {(e.price || e.duration) && (
                <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4 lg:mt-8" style={{ fontFamily: "var(--font-ui)" }}>
                  {e.price && (
                    <div>
                      <dt className="text-[0.75rem] uppercase tracking-[0.18em] text-muted">Investment</dt>
                      <dd className="mt-1 text-[1.35rem] text-sage-900">{e.price}</dd>
                    </div>
                  )}
                  {e.duration && (
                    <div>
                      <dt className="text-[0.75rem] uppercase tracking-[0.18em] text-muted">Duration</dt>
                      <dd className="mt-1 flex items-center gap-2 text-[1.35rem] text-sage-900"><Clock width={18} height={18} />{e.duration}</dd>
                    </div>
                  )}
                </dl>
              )}
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-9">
                <a href={bookingHref(e)} className="btn btn-primary">Book Now</a>
                <Link href="/#contact" className="btn btn-outline">Ask a Question</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-16 md:pt-20 relative isolate overflow-clip">
        <SectionDecor variant="left" />
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <article className="prose-swatma max-w-3xl" dangerouslySetInnerHTML={{ __html: e.html }} />
          {guide && (
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="card overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={guide.image} alt={guide.name} fill sizes="320px" className="object-cover object-top" />
                </div>
                <div className="p-6">
                  <p className="eyebrow">Your Guide</p>
                  <h2 className="mt-2 text-[1.6rem]">{guide.name}</h2>
                  <p className="text-[0.9rem] text-muted">{guide.role}</p>
                  <p className="mt-4 line-clamp-5 text-[0.95rem] text-ink-soft">{guide.bio[0]}</p>
                  <Link href="/team" className="mt-5 inline-block text-[0.9rem] text-sage-800 underline underline-offset-4">Meet the team</Link>
                </div>
              </div>
              <a href={bookingHref(e)} className="btn btn-primary mt-5 w-full">Book {e.title}</a>
            </aside>
          )}
        </div>
      </section>

      <section className="section bg-cream-200 relative isolate overflow-clip">
        <SectionDecor variant="right" />
        <div className="container-x">
          <h2 className="text-center text-[clamp(2rem,4vw,2.8rem)]">More Experiences</h2>
          <span className="rule mx-auto mt-5" aria-hidden />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((x, i) => (
              <ExperienceCard key={x.slug} e={x} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
