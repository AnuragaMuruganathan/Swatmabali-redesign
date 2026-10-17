import { site } from "./site";

export type ClassType = {
  name: string;
  price: string;
  image: string;
  description: string;
};

const kundalini: ClassType = {
  name: "Kundalini",
  price: "IDR 150.000",
  image: "/assets/site/1785649128_hatha_yoga2.webp",
  description:
    "Join our Kundalini Yoga classes in Ubud, Bali, where ancient yogic practices combine breathwork, kriyas, meditation, and mantra to awaken vitality, reduce stress, and deepen your connection with yourself.",
};

const yin: ClassType = {
  name: "Yin Yoga",
  price: "IDR 150.000",
  image: "/assets/site/monday-3.jpg",
  description:
    "Our Yin Yoga classes in Ubud, Bali offer a slow, meditative practice with long-held poses that gently stretch deep connective tissues, improve flexibility, release tension, calm the nervous system, and promote deep relaxation. Suitable for all levels, Yin Yoga helps restore balance, enhance mindfulness, and support overall physical and emotional well-being.",
};

export type ScheduleDay = {
  day: string;
  sessions: { time: string; cls: ClassType; bookingUrl: string }[];
};

export const weeklySchedule: ScheduleDay[] = [
  { day: "Monday", sessions: [{ time: "11:30 – 13:00", cls: kundalini, bookingUrl: site.bookingUrl }] },
  { day: "Tuesday", sessions: [{ time: "16:00 – 17:00", cls: yin, bookingUrl: site.bookingUrl }] },
  { day: "Thursday", sessions: [{ time: "11:30 – 13:00", cls: kundalini, bookingUrl: site.bookingUrl }] },
  { day: "Friday", sessions: [{ time: "16:00 – 17:00", cls: yin, bookingUrl: site.bookingUrl }] },
  { day: "Saturday", sessions: [{ time: "11:30 – 13:00", cls: kundalini, bookingUrl: site.bookingUrl }] },
];

export const studioGallery = [
  "/assets/site/wellness-1.jpg",
  "/assets/site/wellness-2.jpg",
  "/assets/site/wellness-3.jpg",
  "/assets/site/wellness-4.jpg",
];
