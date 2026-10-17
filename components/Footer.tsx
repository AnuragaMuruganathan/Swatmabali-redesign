import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { footerNav, site } from "@/content/site";
import LeafSprig from "./LeafSprig";
import { Instagram, Linkedin, Youtube } from "./icons";
import Newsletter from "./Newsletter";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const socials: { href: string; label: string; Icon: Icon }[] = [
  { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
  { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.socials.youtube, label: "YouTube", Icon: Youtube },
];

// footer green from the design comp — a step between sage-800 and sage-900
const FOOTER_BG = "#316f5a";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden text-white" style={{ background: FOOTER_BG }}>
      {/* decoration: leaf line-art + soft wave bottom left, stacked stones bottom right */}
      <svg aria-hidden viewBox="0 0 600 160" preserveAspectRatio="none" className="absolute bottom-[5.3rem] left-0 -z-10 h-20 w-[30rem] max-w-[60vw] lg:bottom-[3.25rem] text-white/[0.07]">
        <path fill="currentColor" d="M0 80C90 40 200 20 300 50s180 80 300 110H0Z" />
      </svg>
      <LeafSprig className="pointer-events-none absolute -bottom-14 -left-20 -z-10 hidden w-52 -rotate-[62deg] text-white/30 2xl:block" />
      <LeafSprig className="pointer-events-none absolute -right-16 -top-6 -z-10 hidden w-40 rotate-[100deg] text-white/10 lg:block" />
      <svg aria-hidden viewBox="0 0 260 260" className="absolute bottom-[3.25rem] right-0 -z-10 hidden w-44 text-white/[0.08] lg:block">
        <g fill="currentColor">
          <ellipse cx="170" cy="58" rx="52" ry="36" transform="rotate(18 170 58)" />
          <ellipse cx="190" cy="134" rx="80" ry="38" transform="rotate(-6 190 134)" />
          <path d="M40 260c10-50 70-86 150-92 50-4 76 12 76 40v52Z" />
        </g>
      </svg>

      <div className="container-x grid gap-9 py-9 md:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_0.7fr_1.65fr] lg:gap-10 lg:py-9 lg:[@media(max-height:820px)]:py-6">
        {/* brand */}
        <div>
          <Link href="/" className="inline-flex items-center gap-4" aria-label="Swatma Wellness — home">
            <span
              aria-hidden
              className="block h-14 w-9 bg-[#f4f0e6]"
              style={{
                WebkitMask: "url(/assets/brand/logo-mark.png) center / contain no-repeat",
                mask: "url(/assets/brand/logo-mark.png) center / contain no-repeat",
              }}
            />
            <span className="leading-none text-[#f4f0e6]">
              <span className="block text-[1.65rem] tracking-[0.3em]">SWATMA</span>
              <span className="mt-1 block text-[1.02rem] tracking-[0.02em]">{site.tagline}</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-[1.05rem] leading-[1.55] text-white/90">{site.footerBlurb}</p>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Swatma Wellness on ${label}`}
                  className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-[#316f5a]"
                >
                  <Icon width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Explore" links={footerNav.explore} />
        <FooterCol title="Support" links={footerNav.support} />

        {/* newsletter */}
        <div className="lg:border-l lg:border-white/15 lg:pl-14">
          <p className="footer-title !text-[0.78rem] !tracking-[0.34em]">Join Our Circle</p>
          <span aria-hidden className="mt-3 block h-px w-10 bg-white/70" />
          <p className="mt-4 max-w-sm text-[1.05rem] leading-snug text-white/90">
            Receive exclusive insights, wellness tips and retreat invitations.
          </p>
          <Newsletter />
        </div>
      </div>

      <div className="border-t border-white/15">
        <div
          className="container-x py-4 text-center text-[0.85rem] text-white/90 lg:[@media(max-height:820px)]:py-2.5"
          style={{ fontFamily: "var(--font-ui)" }}
        >
          <p>© {year} Swatma Wellness. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <p className="footer-title !text-[0.78rem] !tracking-[0.34em]">{title}</p>
      <span aria-hidden className="mt-3 block h-px w-10 bg-white/70" />
      <ul className="mt-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-1.5 text-[1.15rem] text-white/90 underline-offset-[6px] transition-colors hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
