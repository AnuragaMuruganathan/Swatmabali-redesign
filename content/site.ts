export const site = {
  name: "Swatma Wellness",
  shortName: "Swatma",
  tagline: "The soul of wellness",
  url: "https://swatmabali.com",
  description:
    "Swatma Wellness is a holistic wellness centre and yoga studio in Ubud, Bali, offering yoga classes, meditation, healing therapies, wellness coaching, and transformative mind-body experiences.",
  footerBlurb:
    "High-end therapeutic wellness sanctuary dedicated to holistic healing and inner peace.",
  phone: "+62 878-4506-0251",
  phoneHref: "tel:+6287845060251",
  email: "sales@swatma.com",
  altEmail: "swatmawellness@gmail.com",
  // NOTE: the live site's WhatsApp link points to +94 6287845060251, which does not
  // match the published phone number. Using the published Indonesian number here —
  // confirm with the client before launch.
  whatsapp: "https://wa.me/6287845060251?text=Send%20Enquiry%20now",
  address: "Penestanan Kelod, Sayan, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571, Indonesia",
  mapUrl: "https://maps.app.goo.gl/whuprnFqwgazVzj87",
  bookingUrl: "https://swatmabali.com/booking.php",
  menuPdf:
    "https://761143b7-b1a2-4016-a01f-e16efc70b309.filesusr.com/ugd/890f00_3691f9cc91b847d2ba73fa913e49c0bc.pdf",
  gaId: "G-75BG3QNQWW",
  socials: {
    instagram: "https://www.instagram.com/swatmawellness.studio",
    linkedin: "https://www.linkedin.com/company/swatmawellness/",
    youtube: "https://www.youtube.com/@swatmawellness",
  },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Wellness Studio", href: "/wellness-studio" },
  { label: "Swatma Experiences", href: "/experiences" },
  { label: "Swatma Cafe", href: "/cafe" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export const footerNav = {
  explore: [
    { label: "Our Story", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Our Team", href: "/team" },
    { label: "Testimonials", href: "/testimonials" },
  ],
  support: [
    { label: "Contact Us", href: "/#contact" },
    { label: "Blog", href: "/blog" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

export const seekingOptions = ["Yoga", "Healing", "Retreat", "Consultation", "Other"] as const;
