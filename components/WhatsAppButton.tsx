"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Whatsapp } from "./icons";

/** Floating WhatsApp link. Steps aside while the footer is on screen so it never covers the newsletter form. */
export default function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting), { rootMargin: "0px 0px -40px 0px" });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-4 right-4 z-40 grid size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.35)] transition-[transform,opacity] duration-300 hover:scale-105 active:scale-95 md:bottom-8 md:right-8 md:size-14 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : ""
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <Whatsapp />
    </a>
  );
}
