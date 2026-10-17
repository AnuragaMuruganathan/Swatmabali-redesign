export type Testimonial = {
  quote: string;
  name: string;
  practice: string;
  /** guest portrait — only with the guest's consent; cards fall back to initials */
  photo?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Breathwork, yoga, peaceful space. You get all three here, and none of it feels rushed or commercial.",
    name: "Rizky Agustian",
    practice: "Kundalini Yoga",
  },
  {
    quote:
      "Here’s what I learned in a hatha yoga class that gives me support to continue practicing when I get home. The guidance was that grounded and that simple.",
    name: "Herra Sevia",
    practice: "Hatha Yoga",
  },
  {
    quote:
      "A beautiful wellness place at Swatma Wellness Bali in Ubud. Peaceful atmosphere, nourishing food, and powerful sound healing and yoga experiences. A perfect place to relax and reconnect in Bali.",
    name: "Asa Ige",
    practice: "Yoga",
  },
];
