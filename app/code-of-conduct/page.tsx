import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PageHero } from "@/components/PageHero";
import { conduct, legalUpdated } from "@/data/legal";
import { photos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Code of conduct",
  description: "How everyone in FMP treats each other, what isn't okay, and how to report a problem.",
};

export default function CodeOfConductPage() {
  return (
    <>
      <PageHero
        crumb="Code of conduct"
        eyebrow="Code of conduct"
        title="A place where every question <em>is welcome.</em>"
        body="How mentees, mentors and the team treat each other in every FMP space, and what to do if something doesn't feel right."
        photo={photos.conductHero}
      />
      <LegalPage sections={conduct} updated={legalUpdated} contactTitle="Need to report something? Tell us here." />
    </>
  );
}
