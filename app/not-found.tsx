import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { photos } from "@/data/photos";

const shortcuts = [
  { label: "The program", href: "/program" },
  { label: "Career paths", href: "/career-paths" },
  { label: "Mentors", href: "/mentors" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/** Branded 404: same full-bleed photo header as every other page, content centred. */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ocean-deep text-white">
      <Image src={photos.heroFocus.src} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-deep/90 via-ocean-deep/75 to-ocean-deep/95" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgb(11_61_145/0.5),transparent_75%)]" />
      <div className="grid-lines fade-mask pointer-events-none absolute inset-0 opacity-30 [--ink:232_246_255]" />

      <div className="container relative z-10 flex flex-col items-center pb-20 pt-36 text-center">
        <p
          aria-hidden
          className="select-none font-display text-[9rem] font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:2px_rgb(127_231_214/0.7)] sm:text-[13rem]"
        >
          404
        </p>
        <h1 className="mt-2 max-w-3xl text-[2.4rem] font-semibold leading-[1.05] sm:text-6xl [&_em]:!text-ocean-tertiary">
          This page took a <em>wrong turn.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
          The link might be old, or the page has moved. It happens to the best of us. Here&apos;s how to get back on track.
        </p>

        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href="/" className="btn bg-ocean-tertiary px-8 py-4 text-ocean-deep hover:-translate-y-0.5 hover:bg-white">
            Back to home <ArrowRight size={18} />
          </Link>
          <Link href="/apply" className="btn border border-white/25 bg-white/10 px-8 py-4 text-white backdrop-blur-md hover:bg-white/20">
            Apply now
          </Link>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {shortcuts.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-md transition-colors duration-300 hover:border-ocean-tertiary/60 hover:text-ocean-tertiary"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
