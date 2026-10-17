import type { Post } from "@/content/blog";
import BlogCard from "./BlogCard";

/** Latest journal cards: a swipeable row on phones, a 2/4-up grid from tablets up. */
export default function JournalGrid({ posts }: { posts: Post[] }) {
  return (
    <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4" aria-label="Latest articles">
      {posts.map((p, i) => (
        <li key={p.slug} className="w-[82%] shrink-0 snap-center sm:w-auto">
          <BlogCard post={p} index={i} />
        </li>
      ))}
    </ul>
  );
}
