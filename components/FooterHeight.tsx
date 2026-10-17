"use client";

import { useEffect } from "react";

/** Publishes the footer's rendered height as --footer-h, so the closing banner can fill the last screen exactly. */
export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);
  return null;
}
