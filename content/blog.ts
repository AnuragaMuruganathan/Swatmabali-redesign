import articles from "./articles.json";

export type Post = {
  slug: string;
  title: string;
  image: string;
  date: string; // ISO
  excerpt: string;
  html: string;
  /** card tags, from the journal design comp */
  tags: string[];
  /** journal filter categories */
  categories: JournalCategory[];
};

export const journalCategories = ["Yoga", "Meditation", "Wellness", "Rituals", "Retreats"] as const;
export type JournalCategory = (typeof journalCategories)[number];

// Display order and publish dates follow the live blog listing / CMS upload dates.
// (The live detail pages print today's date instead of the publish date.)
const order: Record<string, { date: string; tags: string[]; categories: JournalCategory[] }> = {
  "yin-yoga-in-bali-deep-relaxation-flexibility-inner-balance": {
    date: "2026-08-03",
    tags: ["Yoga", "Mindfulness", "Bali"],
    categories: ["Yoga", "Wellness"],
  },
  "kundalini-yoga-in-bali-experience-deep-transformation-at-swa": {
    date: "2026-08-05",
    tags: ["Kundalini", "Transformation", "Bali"],
    categories: ["Yoga", "Meditation"],
  },
  "yin-yoga-benefits-deep-stretch-relaxation-mindful-wellness": {
    date: "2026-08-03",
    tags: ["Wellness", "Yin Yoga", "Mindfulness"],
    categories: ["Yoga", "Wellness", "Meditation"],
  },
  "authentic-yoga-holistic-wellness-in-ubud-bali": {
    date: "2026-08-19",
    tags: ["Ubud", "Holistic Health", "Retreats"],
    categories: ["Yoga", "Wellness", "Retreats"],
  },
};

const strip = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "’")
    .replace(/&quot;/g, "\"")
    .replace(/\s+/g, " ")
    .trim();

const excerpt = (html: string, title: string) => {
  // build from paragraph text only, so section headings don't run into the excerpt
  const paras = Array.from(html.matchAll(/<p>(.*?)<\/p>/g), (m) => m[1]).join(" ");
  let t = strip(paras);
  if (t.toLowerCase().startsWith("introduction")) t = t.slice("introduction".length).trim();
  if (t.startsWith(title)) t = t.slice(title.length).trim();
  return t.length > 150 ? t.slice(0, t.lastIndexOf(" ", 150)) + "…" : t;
};

export const posts: Post[] = Object.keys(order).map((slug) => {
  const a = articles.blogs.find((b) => b.slug === slug)!;
  return {
    slug,
    title: a.title,
    image: a.image,
    date: order[slug].date,
    excerpt: excerpt(a.html, a.title),
    html: a.html,
    tags: order[slug].tags,
    categories: order[slug].categories,
  };
});

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
