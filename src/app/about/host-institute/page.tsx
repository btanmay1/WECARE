import PageHero from "@/components/shared/PageHero";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { hostInstitute } from "@/data/about";
import { constructMetadata } from "@/lib/seo";

/**
 * Host institute (TIET) page.
 */
export const metadata = constructMetadata({
  title: "Host Institute (TIET)",
  description: "About Thapar Institute of Engineering and Technology (TIET).",
});

export default function HostInstitutePage() {
  return (
    <div>
      <PageHero
        title="Host Institute (TIET)"
        description={hostInstitute.overview}
      />
      <section className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="max-w-3xl">
            <AnimatedCard className="p-6 border border-slate-200 rounded-2xl">
              <h2 className="text-h3 font-bold text-brand-text-heading">
                {hostInstitute.name}
              </h2>
              <p className="mt-4 text-body-lg text-brand-text-body leading-relaxed">
                {hostInstitute.overview}
              </p>
              <div className="mt-6">
                <p className="text-small font-semibold tracking-wider uppercase text-brand-secondary">
                  Highlights
                </p>
                <ul className="mt-3 space-y-2 text-body text-brand-text-body">
                  {hostInstitute.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>
    </div>
  );
}

