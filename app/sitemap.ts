import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { posts } from "@/content/blog";
import { experiences } from "@/content/experiences";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/wellness-studio", "/experiences", "/cafe", "/team", "/testimonials", "/blog", "/gallery", "/privacy-policy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...experiences.map((e) => ({ url: `${site.url}/experiences/${e.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.5 })),
  ];
}
