"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ambient hero video, loaded only on larger screens without reduced-motion or data-saver
 * (the 8 MB file would otherwise dominate mobile load). The poster image underneath is the LCP.
 */
export default function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => setEnabled(wide.matches && !calm.matches && !saveData);
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (enabled) ref.current?.play().catch(() => {});
    else ref.current?.pause();
  }, [enabled]);

  if (!enabled) return null;
  return (
    <video
      ref={ref}
      className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onPlaying={() => setPlaying(true)}
      aria-hidden
    />
  );
}
