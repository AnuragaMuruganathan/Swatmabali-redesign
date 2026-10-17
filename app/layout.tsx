import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Rosario } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import RevealObserver from "@/components/Reveal";
import FooterHeight from "@/components/FooterHeight";
import { site } from "@/content/site";
import "./globals.css";

// One typeface site-wide: Candara, the logo's font (system). Rosario stands in where it isn't installed.
const rosario = Rosario({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-rosario", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Swatma Wellness | Yoga, Healing & Holistic Wellness in Ubud, Bali",
    template: "%s | Swatma Wellness Bali",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/assets/site/banner-video-poster.jpg", width: 1600, height: 821, alt: "Swatma Wellness, Ubud" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#faf8f3",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["HealthAndBeautyBusiness", "ExerciseGym"],
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/assets/brand/logo-full.png`,
  image: `${site.url}/assets/site/about-us-main.jpg`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Penestanan Kelod, Sayan",
    addressLocality: "Ubud",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  sameAs: Object.values(site.socials),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={rosario.variable}
      suppressHydrationWarning
    >
      <head>
        {/* enables scroll-reveal only when JS runs, so content never stays hidden */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <RevealObserver />
        <FooterHeight />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
        </Script>
      </body>
    </html>
  );
}
