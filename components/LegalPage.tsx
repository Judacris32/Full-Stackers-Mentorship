import { ArrowUpRight, Mail } from "lucide-react";
import type { LegalSection } from "@/data/legal";
import { contact } from "@/data/site";
import { Reveal } from "./Reveal";

/**
 * Reading layout for long, plain-language pages (privacy, code of conduct).
 * A sticky "On this page" list on desktop, one calm reading column, and a
 * contact card at the end so nobody has to hunt for who to ask.
 */
export function LegalPage({ sections, updated, contactTitle }: { sections: LegalSection[]; updated: string; contactTitle: string }) {
  return (
    <section className="bg-aurora relative py-20 lg:py-28">
      <div className="dots fade-mask pointer-events-none absolute inset-0 opacity-40" />
      <div className="container relative grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
        {/* Table of contents */}
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">On this page</p>
            <ol className="mt-5 space-y-1 border-l border-ink/10">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted transition-colors duration-300 hover:border-brand hover:text-ink"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Content */}
        <div className="max-w-3xl">
          <p className="inline-flex rounded-full border border-ink/10 bg-surface px-4 py-1.5 text-xs font-medium text-muted">
            Last updated {updated}
          </p>

          <div className="mt-8 space-y-4">
            {sections.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i, 3) * 0.04}>
                <article id={s.id} className="card scroll-mt-28 p-6 sm:p-8">
                  <h2 className="flex items-baseline gap-3 text-xl font-semibold sm:text-2xl">
                    <span className="h-2 w-2 shrink-0 -translate-y-0.5 rounded-full bg-accent" aria-hidden />
                    {s.title}
                  </h2>
                  {s.paragraphs?.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-4 space-y-2.5">
                      {s.list.map((item) => (
                        <li key={item.slice(0, 24)} className="flex gap-3 leading-relaxed text-muted">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.after?.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <a
              href={`mailto:${contact.email}`}
              className="group relative flex items-center gap-4 overflow-hidden rounded-[28px] bg-ocean-deep p-6 text-white shadow-card sm:p-8"
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(59_167_242/0.35),transparent_70%)]" />
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ocean-tertiary/15 text-ocean-tertiary transition-colors duration-300 group-hover:bg-ocean-tertiary group-hover:text-ocean-deep">
                <Mail size={20} />
              </span>
              <span className="relative min-w-0">
                <span className="block font-semibold">{contactTitle}</span>
                <span className="block break-all text-sm text-ocean-tertiary">{contact.email}</span>
              </span>
              <ArrowUpRight size={18} className="relative ml-auto shrink-0 text-white/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ocean-tertiary" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
