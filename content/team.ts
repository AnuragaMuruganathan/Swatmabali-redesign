export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  image: string;
  /** short card line, from the homepage design comp */
  summary?: string;
  bio: string[];
};

export const team: TeamMember[] = [
  {
    slug: "scarlet",
    name: "Scarlet",
    role: "Yin Yoga Expert",
    image: "/assets/team/1785935246_whatsapp-image-2026-08-05-at-11.00.53.jpeg",
    summary: "Guiding deeply restful practices that cultivate flexibility, inner balance, and self-awareness.",
    bio: [
      "With over three years of dedicated teaching experience, Scarlett brings a grounded, soulful approach to the mat. She specializes in Yin Yoga, Hatha yoga and stretching and mobility practices designed specifically to counter sedentary lifestyles.",
      "Her relationship with yoga is built on the understanding that the practice is not a separate subject to be studied, but a quiet, natural rhythm already existing within everyday life. In the modern wellness space, Yin Yoga is frequently categorized simply as “gentle yoga”. However, drawing from her East Asian background, Scarlett approaches Yin as something much more profound. It was never a concept that needed to be explicitly talked about or analyzed; instead, it is recognized as an innate, subtle balance already seamlessly woven into everything we do.",
      "This living philosophy is brought to life during her classes, which are defined by mindful alignment, intuitive hands-on adjustments, and a safe, grounding environment.",
    ],
  },
  {
    slug: "karan-chhabra",
    name: "Karan Chhabra",
    role: "Founder, Swatma Wellness",
    image: "/assets/team/1785580076_gt.jpeg",
    summary: "Blending ancient wisdom with modern understanding to create transformative healing experiences.",
    bio: [
      "For over two decades, Karan Chhabra has built a life around creating experiences that nurture people—first through world-class hospitality and travel, and now, through holistic wellness. His story weaves together leadership, creativity, and an enduring passion for human connection.",
      // The live site cuts the next sentence off mid-way ("…Sales Promotion, and Public").
      // Full bio to be supplied by the client.
    ],
  },
  {
    slug: "cameron",
    name: "Cameron",
    role: "Kundalini Yoga Expert",
    image: "/assets/team/1785672709_102.jpeg",
    summary: "Sharing the powerful tools of Kundalini Yoga to awaken energy and inner transformation.",
    bio: [
      "Discover the transformative power of Kundalini Yoga with expert guidance designed to awaken your inner energy, improve mindfulness, and create balance between your body, mind, and spirit. Through a combination of yoga postures, breathing techniques, meditation, and mindful practices, our Kundalini Yoga sessions help promote inner peace, emotional well-being, flexibility, and a deeper connection with yourself.",
    ],
  },
  {
    slug: "gaurav-negi",
    name: "Gaurav Negi",
    role: "Therapeutic Yoga Expert",
    image: "/assets/team/about-gaurav.jpg",
    summary: "Integrating therapeutic practices to support healing, balance, and holistic well-being.",
    bio: [
      "Gaurav Negi’s story is one of movement—of body, mind, and purpose. What began as a personal fascination with human performance evolved into a mission to help people move, heal, and live better. Today, as the Co-Founder of Swatma Wellness, Gaurav brings over a decade of global experience in fitness education, yoga therapy, and rehabilitation training to empower individuals and professionals to embrace holistic wellness.",
    ],
  },
  {
    slug: "shishir-palsapure",
    name: "Dr. Shishir Palsapure",
    role: "Co-Founder",
    image: "/assets/team/about-shishir.jpg",
    bio: [
      "Dr. Shishir Palsapure’s journey into mental wellness began with a deep curiosity about the human mind and a passion for helping people find meaning, balance, and strength in their lives. Trained as both a psychotherapist and homeopathic physician, he bridges science, empathy, and education to create impactful transformations in individuals and organizations worldwide.",
    ],
  },
];

/** Homepage shows the first four, matching the live site. */
export const featuredTeam = team.slice(0, 4);

export const founders = [
  {
    name: "Karan Chhabra",
    title: "Founder, Swatma Wellness | Entrepreneur | Holistic Hospitality & Travel Visionary | Wellness Coach",
    image: "/assets/team/about-karan.jpeg",
    quote: [
      "For over two decades, Karan Chhabra has built a life around creating experiences that nurture people—first through world-class hospitality and travel, and now, through holistic wellness. His story weaves together leadership, creativity, and an enduring passion for human connection.",
    ],
  },
  {
    name: "Gaurav Negi",
    title: "Co-Founder, Swatma Wellness | Fitness & Yoga Professional | Rehab Specialist | Educator",
    image: "/assets/team/about-gaurav.jpg",
    quote: [
      "Gaurav Negi’s story is one of movement—of body, mind, and purpose. What began as a personal fascination with human performance evolved into a mission to help people move, heal, and live better. Today, as the Co-Founder of Swatma Wellness, Gaurav brings over a decade of global experience in fitness education, yoga therapy, and rehabilitation training to empower individuals and professionals to embrace holistic wellness.",
    ],
  },
  {
    name: "Dr. Shishir Palsapure",
    title: "Co-Founder, Swatma Wellness | Psychotherapist | CBT-REBT Supervisor | Trainer | Speaker",
    image: "/assets/team/about-shishir.jpg",
    quote: [
      "Dr. Shishir Palsapure’s journey into mental wellness began with a deep curiosity about the human mind and a passion for helping people find meaning, balance, and strength in their lives. Trained as both a psychotherapist and homeopathic physician, he bridges science, empathy, and education to create impactful transformations in individuals and organizations worldwide.",
    ],
  },
];
