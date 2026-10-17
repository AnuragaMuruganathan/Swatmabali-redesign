import LeafSprig from "./LeafSprig";

type Variant = "left" | "right" | "both" | "corners";

/**
 * The homepage's background language — soft sage washes and leaf line-art at the
 * section edges — for any section. The parent needs `relative isolate overflow-hidden`.
 */
export default function SectionDecor({ variant = "both" }: { variant?: Variant }) {
  const left = variant !== "right";
  const right = variant !== "left";
  return (
    <>
      {left && (
        <>
          <div aria-hidden className="pointer-events-none absolute -left-44 top-12 -z-10 size-[26rem] rounded-full bg-sage-100/50" />
          <LeafSprig className="pointer-events-none absolute -left-10 top-16 -z-10 hidden w-56 -rotate-[52deg] text-sage-400/45 md:block" />
        </>
      )}
      {right && (
        <>
          <div aria-hidden className="pointer-events-none absolute -right-36 bottom-6 -z-10 size-[22rem] rounded-full bg-sage-100/45" />
          <LeafSprig className="pointer-events-none absolute -bottom-6 -right-8 -z-10 hidden w-60 -scale-x-100 rotate-[22deg] text-sage-400/45 md:block" />
        </>
      )}
      {variant === "corners" && (
        <>
          <div aria-hidden className="pointer-events-none absolute -right-28 -top-24 -z-10 size-[18rem] rounded-full bg-sage-100/45" />
          <LeafSprig className="pointer-events-none absolute -right-10 top-4 -z-10 hidden w-48 rotate-[100deg] text-sage-400/40 lg:block" />
        </>
      )}
    </>
  );
}
