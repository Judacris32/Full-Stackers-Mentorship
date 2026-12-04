import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { mentors } from "@/data/mentors";
import { MentorCard } from "./MentorCard";
import { Reveal, SectionHeading } from "./Reveal";

/**
 * Three across on desktop, two on tablet, one on phones.
 * Built with flex-wrap so an uneven last row sits centred instead of
 * leaving a lone card stuck on the left, whatever the mentor count.
 */
export function MentorGrid() {
  return (
    <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-8">
      {mentors.map((m, i) => (
        <div key={m.id} className="w-full max-w-[360px] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
          <MentorCard mentor={m} index={i} />
        </div>
      ))}
    </div>
  );
}

export function Mentors() {
  return (
    <section className="bg-aurora relative overflow-hidden py-24 lg:py-32">
      <div className="dots fade-mask pointer-events-none absolute inset-0 opacity-50" />
      <div className="container relative">
        <SectionHeading
          eyebrow="The mentors"
          title="Meet the people <em>in your corner.</em>"
          body="Engineers, designers and product leads who still remember their first job hunt, and want to make that part shorter for you."
        />
        <div className="mt-14">
          <MentorGrid />
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Link href="/mentors" className="btn-ghost">
            All mentors <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
