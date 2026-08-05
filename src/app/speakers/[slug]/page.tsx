import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/shared/PageHero";
import AnimatedCard from "@/components/shared/AnimatedCard";
import type { Speaker } from "@/types/speaker";
import { speakersData } from "@/data/speakers";
import { constructMetadata } from "@/lib/seo";

function getSpeakerBySlug(slug: string): Speaker | undefined {
  return speakersData.find((s) => s.slug === slug);
}

/**
 * Speaker profile page.
 */
export default function SpeakerProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  const speaker = getSpeakerBySlug(params.slug);
  if (!speaker) notFound();

  return (
    <div>
      <PageHero
        title={speaker.name}
        description={`${speaker.designation} • ${speaker.affiliation}`}
      />

      <section className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <AnimatedCard className="p-6 border border-slate-200 rounded-2xl">
                <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white h-72">
                  <Image
                    src={speaker.image ?? "/images/speakers/placeholder.svg"}
                    alt={`Portrait of ${speaker.name}`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
                <div className="mt-4 space-y-2">
                  <p className="text-small font-semibold text-brand-primary">
                    {speaker.designation}
                  </p>
                  <p className="text-body text-brand-text-body">
                    {speaker.affiliation}
                  </p>
                </div>
              </AnimatedCard>
            </div>
            <div className="lg:col-span-7">
              <AnimatedCard className="p-6 border border-slate-200 rounded-2xl">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Speaker Bio
                </h2>
                <p className="mt-4 text-body-lg text-brand-text-body leading-relaxed">
                  {speaker.bio}
                </p>
                {speaker.talkTitle ? (
                  <div className="mt-8">
                    <h3 className="text-h4 font-bold text-brand-text-heading">
                      Talk
                    </h3>
                    <p className="mt-2 text-body-lg text-brand-text-body font-semibold">
                      {speaker.talkTitle}
                    </p>
                    {speaker.talkAbstract ? (
                      <p className="mt-3 text-body text-brand-text-body leading-relaxed">
                        {speaker.talkAbstract}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </AnimatedCard>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export const metadata = constructMetadata({
  title: "Speaker",
  description: "Speaker profile for WECARE 2027.",
});

