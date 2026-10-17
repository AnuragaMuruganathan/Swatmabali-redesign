import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x flex flex-col items-center text-center">
        <Image src="/assets/brand/logo-mark.png" alt="" width={391} height={599} className="h-24 w-auto opacity-80" />
        <p className="eyebrow mt-8">Page not found</p>
        <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)]">This path has drifted away</h1>
        <span className="rule mx-auto mt-5" aria-hidden />
        <p className="mt-6 max-w-md text-muted">The page you are looking for may have moved. Take a breath and begin again.</p>
        <Link href="/" className="btn btn-primary mt-9">Return Home</Link>
      </div>
    </section>
  );
}
