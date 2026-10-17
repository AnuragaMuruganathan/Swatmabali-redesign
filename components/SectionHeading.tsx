import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  className?: string;
};

/** Swatma heading: sage Candara title + short rule, as on the original site. */
export default function SectionHeading({ eyebrow, title, subtitle, align = "center", as: Tag = "h2", className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`} data-reveal>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className="text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05] text-sage-900">{title}</Tag>
      <span className={`mt-5 block h-px w-12 bg-sage-700 ${center ? "mx-auto" : ""}`} aria-hidden />
      {subtitle && <p className="mt-4 text-[1.1rem] text-ink-soft">{subtitle}</p>}
    </div>
  );
}
