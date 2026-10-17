import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/content/blog";
import { ArrowRight } from "./icons";

export default function BlogCard({ post, index = 0 }: { post: Post; index?: number }) {
  return (
    <article
      className="group relative flex h-full flex-col rounded-[1.1rem] border border-white/80 bg-cream-50 p-2.5 shadow-[var(--shadow-soft)] transition-[box-shadow,transform] duration-300 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
      data-reveal
      style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
    >
      <div className="relative">
        <div className="img-zoom relative aspect-[8/5] overflow-hidden rounded-[0.8rem]">
          <Image src={post.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 90vw" className="object-cover" />
        </div>
        <time
          dateTime={post.date}
          className="absolute bottom-3 left-3 rounded-full bg-cream-50/95 px-3.5 py-1 text-[0.75rem] uppercase tracking-[0.12em] text-ink-soft shadow-[var(--shadow-soft)]"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          {formatDate(post.date)}
        </time>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="line-clamp-3 min-h-[3.6em] text-[1.4rem] leading-[1.2] text-sage-900" style={{ fontFamily: "var(--font-accent)" }}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:rounded-[1.1rem]">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 min-h-[4.65em] text-[0.92rem] leading-[1.55] text-muted" style={{ fontFamily: "var(--font-ui)" }}>
          {post.excerpt}
        </p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
          {post.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-sage-200 px-2.5 py-0.5 text-[0.75rem] text-ink-soft"
              style={{ fontFamily: "var(--font-ui)" }}
            >
              {t}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-3 pt-5 text-[0.92rem] text-sage-900" style={{ fontFamily: "var(--font-ui)" }}>
          Read More
          <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
