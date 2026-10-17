import articles from "./articles.json";
import { team } from "./team";

export type Experience = {
  slug: string;
  title: string;
  price?: string; // omitted while the client confirms it
  duration?: string;
  image: string;
  tagline?: string;
  highlights?: string[];
  bookingId: number;
  guide: string; // team slug
  date: string;
  html: string;
};

type Base = Omit<Experience, "html" | "date">;

// Order, prices and durations exactly as listed on swatma_exp.php.
// Mental Wellness ("IDR 0.000 (1)") and Physical Wellness ("IDR 14.000 (2 days / 3 nights)")
// look like CMS data-entry errors, so their price/duration are hidden until the client confirms them.
const base: Base[] = [
  {
    slug: "nervous-system-reset",
    title: "Nervous System Reset",
    price: "IDR 500.000",
    duration: "90 mins",
    image: "/assets/site/1785649128_hatha_yoga2.webp",
    tagline: "Restore Calm • Regulate Stress • Reconnect with Yourself",
    bookingId: 13,
    guide: "gaurav-negi",
  },
  {
    slug: "private-yoga-sessions",
    title: "Private Yoga Sessions",
    price: "IDR 350.000",
    duration: "60 mins",
    image: "/assets/site/1786092055_6a759a17e5c55.jpg",
    highlights: ["Hatha Yoga", "Vinyasa Flow", "Yin Yoga", "Kundalini Yoga"],
    bookingId: 6,
    guide: "scarlet",
  },
  {
    slug: "musculoskeletal-restoration",
    title: "Musculoskeletal Restoration",
    price: "IDR 500.000",
    duration: "90 mins",
    image: "/assets/blog/1787142842_whatsapp-image-2026-08-12-at-10.50.40.jpeg",
    tagline: "Move Better • Reduce Pain • Restore Function",
    bookingId: 5,
    guide: "gaurav-negi",
  },
  {
    slug: "mental-wellness",
    title: "Mental Wellness",
    image: "/assets/site/1786091555_6a75982300cb4.webp",
    highlights: ["Guided Meditation", "Mindfulness Practice", "Breathwork (Pranayama)", "Sound Healing"],
    bookingId: 4,
    guide: "cameron",
  },
  {
    slug: "physical-wellness",
    title: "Physical Wellness",
    image: "/assets/site/1786091122_6a75967238358.webp",
    highlights: ["Hatha Yoga", "Vinyasa Flow", "Yin Yoga", "Power Yoga"],
    bookingId: 3,
    guide: "karan-chhabra",
  },
];

export const experiences: Experience[] = base.map((e) => {
  const a = articles.experiences.find((x) => x.slug === e.slug);
  return { ...e, date: a?.date ?? "", html: a?.html ?? "" };
});

export const getExperience = (slug: string) => experiences.find((e) => e.slug === slug);
export const guideFor = (e: Experience) => team.find((t) => t.slug === e.guide);
export const bookingHref = (e: Experience) => `https://swatmabali.com/booking.php?id=${e.bookingId}`;
