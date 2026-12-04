import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Plus, Users } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { photos } from "@/data/photos";
import { contact, contactQuickQuestions, contactRoutes, faqGroups } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about FMP, mentoring with us or partnering on a cohort? Send us a message and a real person will reply.",
};

const heroNotes = [
  { icon: Users, text: "Read by a real person" },
  { icon: MapPin, text: contact.location },
];

const allQuestions = faqGroups.flatMap((g) => g.items);
const quickAnswers = contactQuickQuestions
  .map((q) => allQuestions.find((item) => item.q === q))
  .filter((item): item is { q: string; a: string } => Boolean(item));

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title="Talk to a <em>real person.</em>"
        body="Questions about the program, mentoring with us, or working together on a cohort? Send us a note. Someone on the team reads every message."
        photo={photos.contactHero}
        position="center 40%"
      >
        <ul className="flex flex-wrap justify-center gap-3">
          {heroNotes.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
              <Icon size={16} className="text-ocean-tertiary" />
              {text}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Form + ways to reach us */}
      <section className="bg-aurora relative overflow-hidden py-20 lg:py-28">
        <div className="dots fade-mask pointer-events-none absolute inset-0 opacity-50" />
        <div className="container relative">
          <SectionHeading
            center
            eyebrow="Send a message"
            title="Ask us <em>anything.</em>"
            body="Write the way you'd talk. Tell us what you need and we'll point you the right way."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
            {/* Left: direct contact + quick routes */}
            <Reveal className="h-full">
              <aside className="relative h-full overflow-hidden rounded-[32px] bg-ocean-deep p-7 text-white shadow-card sm:p-9">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_100%_0%,rgb(59_167_242/0.35),transparent_70%),radial-gradient(60%_50%_at_0%_100%,rgb(127_231_214/0.18),transparent_70%)]" />
                <div className="relative">
                  <h3 className="text-2xl font-semibold">Prefer email?</h3>
                  <p className="mt-2 text-white/70">Write to us directly. It lands in the same inbox as the form.</p>

                  <a
                    href={`mailto:${contact.email}`}
                    className="group mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 transition-all duration-300 hover:border-ocean-tertiary/50 hover:bg-white/[0.1]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ocean-tertiary/15 text-ocean-tertiary transition-colors duration-300 group-hover:bg-ocean-tertiary group-hover:text-ocean-deep">
                      <Mail size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-white/50">Email</span>
                      <span className="block break-all text-sm font-semibold text-white sm:text-[0.95rem]">{contact.email}</span>
                    </span>
                    <ArrowUpRight size={16} className="ml-auto shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ocean-tertiary" />
                  </a>

                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ocean-tertiary/15 text-ocean-tertiary">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-white/50">Where</span>
                      <span className="block text-sm font-semibold text-white sm:text-[0.95rem]">{contact.location}</span>
                    </span>
                  </div>

                  <div className="my-8 h-px bg-gradient-to-r from-white/0 via-white/20 to-white/0" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ocean-tertiary">You might not need to write</p>
                  <ul className="mt-4 space-y-3">
                    {contactRoutes.map((r) => (
                      <li key={r.href}>
                        <Link
                          href={r.href}
                          className="group block rounded-2xl p-3 -mx-3 transition-colors duration-300 hover:bg-white/[0.06]"
                        >
                          <span className="block font-semibold text-white">{r.title}</span>
                          <span className="mt-0.5 block text-sm text-white/65">{r.body}</span>
                          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-tertiary">
                            {r.label}
                            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </Reveal>

            {/* Right: the form */}
            <Reveal delay={0.08} className="h-full">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quick answers */}
      <section className="bg-bg-2 py-20 lg:py-28">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Before you write"
            title="The questions we <em>hear most.</em>"
            body="If yours is here, you've just saved yourself a wait."
          />

          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {quickAnswers.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.06}>
                <details className="group card overflow-hidden p-0 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold transition-colors hover:text-brand">
                    {item.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand transition-transform duration-300 group-open:rotate-45">
                      <Plus size={16} />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex justify-center">
            <Link href="/faq" className="btn border border-ink/10 bg-surface px-7 py-3.5 text-ink hover:-translate-y-0.5 hover:border-brand/40">
              See all questions <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
