"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, site } from "@/content/site";
import { ArrowRight, Close, Instagram, Linkedin, Mail, Menu, Phone, Youtube } from "./icons";
import LeafSprig from "./LeafSprig";

export function Socials({ className = "", divided = false }: { className?: string; divided?: boolean }) {
  const items = [
    { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
    { href: site.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: site.socials.youtube, label: "YouTube", Icon: Youtube },
  ];
  return (
    <ul className={`flex items-center ${divided ? "" : "gap-1"} ${className}`}>
      {items.map(({ href, label, Icon }, i) => (
        <li key={label} className={divided && i > 0 ? "flex items-center before:mx-1.5 before:h-4 before:w-px before:bg-white/35" : undefined}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Swatma Wellness on ${label}`}
            className="grid size-9 place-items-center rounded-full transition-colors hover:bg-white/15"
          >
            <Icon width={16} height={16} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.startsWith("/#") && pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* top bar — socials + contact, as on the original site */}
      <div className="relative overflow-hidden bg-sage-700 text-white">
        <LeafSprig className="pointer-events-none absolute -left-6 -top-10 w-44 text-white/15" />
        <LeafSprig className="pointer-events-none absolute -right-4 -top-12 w-44 -scale-x-100 -rotate-12 text-white/15" />
        <div className="container-x relative flex h-10 items-center justify-between text-[0.8rem]" style={{ fontFamily: "var(--font-ui)" }}>
          <Socials divided className="-ml-2" />
          <div className="flex items-center">
            <a href={site.phoneHref} className="flex items-center gap-2.5 py-2 hover:underline underline-offset-4">
              <Phone width={15} height={15} />
              <span>{site.phone}</span>
            </a>
            <span aria-hidden className="mx-6 hidden h-4 w-px bg-white/35 sm:block" />
            <a href={`mailto:${site.email}`} className="hidden items-center gap-2.5 py-2 hover:underline underline-offset-4 sm:flex">
              <Mail width={15} height={15} />
              <span>{site.email}</span>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 overflow-hidden transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled ? "bg-cream-50/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-cream-100"
        }`}
      >
        <LeafSprig className="pointer-events-none absolute -bottom-6 -left-8 hidden w-48 -scale-x-100 rotate-[-8deg] text-sage-400/20 2xl:block" />
        <LeafSprig className="pointer-events-none absolute -bottom-10 -right-6 hidden w-48 rotate-[-18deg] text-sage-400/20 2xl:block" />
        <div
          className={`container-x relative flex items-center justify-between gap-6 transition-[height] duration-500 ${
            scrolled ? "h-[4.25rem]" : "h-20 lg:h-[5.25rem]"
          }`}
        >
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Image
              src="/assets/brand/logo-mark.png"
              alt=""
              width={391}
              height={599}
              priority
              className={`w-auto transition-[height] duration-500 ${scrolled ? "h-10" : "h-12 lg:h-[3.4rem]"}`}
            />
            <span className="leading-none">
              <span className="block text-[1.5rem] tracking-[0.28em] text-sage-700 lg:text-[1.65rem]">SWATMA</span>
              <span className="mt-1.5 block text-[0.74rem] tracking-[0.06em] text-ink-soft">{site.tagline}</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-6" style={{ fontFamily: "var(--font-ui)" }}>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative block whitespace-nowrap py-2 text-[1rem] [-webkit-text-stroke:0.55px_currentColor] transition-colors hover:text-sage-800 ${
                      isActive(item.href) ? "text-sage-800" : "text-ink"
                    } after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:origin-left after:bg-sage-700 after:transition-transform after:duration-300 ${
                      isActive(item.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.bookingUrl}
              className="btn btn-primary group hidden whitespace-nowrap !min-h-12 !px-6 !text-[0.9rem] !font-normal sm:inline-flex"
            >
              Book a Session
              <ArrowRight width={17} height={17} className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="-mr-2 grid size-11 place-items-center rounded-full text-sage-800 hover:bg-sage-100 xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu width={24} height={24} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] xl:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-sage-950/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-cream-50 shadow-2xl transition-transform duration-500 ease-[var(--ease-calm)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-line px-6">
            <span className="text-lg tracking-[0.22em] text-sage-600">MENU</span>
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 grid size-11 place-items-center rounded-full text-sage-800 hover:bg-sage-100"
              aria-label="Close menu"
              tabIndex={open ? 0 : -1}
            >
              <Close width={22} height={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex min-h-12 items-center rounded-xl px-4 text-[1.2rem] [-webkit-text-stroke:0.55px_currentColor] transition-colors hover:bg-sage-100 ${
                      isActive(item.href) ? "text-sage-800" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-line px-7 py-6 text-[0.95rem] text-ink-soft">
            <a href={site.bookingUrl} tabIndex={open ? 0 : -1} className="btn btn-primary mb-3 w-full">
              Book a Session <ArrowRight width={17} height={17} />
            </a>
            <a href={site.phoneHref} tabIndex={open ? 0 : -1} className="flex items-center gap-3">
              <Phone width={16} height={16} className="text-sage-600" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="flex items-center gap-3">
              <Mail width={16} height={16} className="text-sage-600" /> {site.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
