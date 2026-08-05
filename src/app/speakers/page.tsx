import PageHero from "@/components/shared/PageHero";
import SpeakerCard from "@/components/speakers/SpeakerCard";
import { speakersData } from "@/data/speakers";
import { constructMetadata } from "@/lib/seo";

/**
 * Speakers listing page.
 */
export const metadata = constructMetadata({
  title: "Speakers",
  description: "Keynote and invited speakers for WECARE 2027.",
});

export default function SpeakersPage() {
  return (
    <div>
      <PageHero
        title="Speakers"
        description="Keynote and invited talks for WECARE 2027."
      />
      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {speakersData.map((speaker) => (
              <SpeakerCard key={speaker.id} speaker={speaker} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

