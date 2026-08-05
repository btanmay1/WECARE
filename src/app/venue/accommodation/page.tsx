import PageHero from "@/components/shared/PageHero";
import { constructMetadata } from "@/lib/seo";

/**
 * Accommodation page.
 */
export const metadata = constructMetadata({
  title: "Accommodation",
  description: "Recommended stay options and accommodation guidance for WECARE 2027.",
});

export default function AccommodationPage() {
  return (
    <div>
      <PageHero
        title="Accommodation"
        description="Hotel and stay guidance for delegates (TODO-safe until finalized)."
      />

      <section className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-body-lg text-brand-text-body leading-relaxed">
              TODO: Add recommended hotels, booking instructions, and any
              delegate rates agreed by the organizing committee.
            </p>
            <ul className="space-y-3 text-body text-brand-text-body">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                <span>TODO: List partner hotel names and distances to TIET.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                <span>TODO: Provide booking deadlines and cancellation policy.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                <span>TODO: Add accessibility options (if any).</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

