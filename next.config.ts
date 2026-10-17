import type { NextConfig } from "next";

// Keep every old .php URL working (and its search ranking) with permanent redirects.
const nextConfig: NextConfig = {
  // One output format and no 2048/3840 widths: fewer optimized variants for Vercel to generate and cache.
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    minimumCacheTTL: 2678400, // 31 days; rename a file to bust it
  },
  async redirects() {
    const map: [string, string][] = [
      ["/index.php", "/"],
      ["/swatma_about.php", "/about"],
      ["/wellnesstudio.php", "/wellness-studio"],
      ["/swatma_exp.php", "/experiences"],
      ["/swatma_cafe.php", "/cafe"],
      ["/team.php", "/team"],
      ["/testimonials.php", "/testimonials"],
      ["/blog.php", "/blog"],
      ["/gallery.php", "/gallery"],
      ["/privacy-policy.php", "/privacy-policy"],
      ["/terms-conditions.php", "/terms"],
    ];
    return [
      ...map.map(([source, destination]) => ({ source, destination, permanent: true })),
      {
        source: "/single-blog.php",
        has: [{ type: "query", key: "blog_id", value: "(?<slug>.*)" }],
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/swatma_exp_detail.php",
        has: [{ type: "query", key: "id", value: "(?<id>.*)" }],
        destination: "/experiences/:id",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
