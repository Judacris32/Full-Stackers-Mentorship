import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PageHero } from "@/components/PageHero";
import { legalUpdated, privacy } from "@/data/legal";
import { photos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What FMP collects when you apply or get in touch, how we use it, and how to ask us to change or delete it.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumb="Privacy policy"
        eyebrow="Privacy"
        title="Your details, <em>handled with care.</em>"
        body="What we collect when you apply or write to us, why we need it, and how to ask us to change or delete it. No legal maze, just plain answers."
        photo={photos.privacyHero}
      />
      <LegalPage sections={privacy} updated={legalUpdated} contactTitle="Questions about your information? Write to us." />
    </>
  );
}
