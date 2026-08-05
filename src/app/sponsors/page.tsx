import PageHero from "@/components/shared/PageHero";
import SponsorLogos from "@/components/sponsorship/SponsorLogos";
import {
  confirmedSponsorsData,
  sponsorshipTiersData,
} from "@/data/sponsorship-tiers";
import { constructMetadata } from "@/lib/seo";

/**
 * Sponsors page.
 */
export const metadata = constructMetadata({
  title: "Sponsors",
  description: "Sponsorship tiers and confirmed sponsor logos for WECARE 2027.",
});

export default function SponsorsPage() {
  return (
    <div>
      <PageHero
        title="Sponsors"
        description="Explore sponsorship tiers and view confirmed sponsor logos."
      />
      <section className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <SponsorLogos
            tiers={sponsorshipTiersData}
            confirmedSponsors={confirmedSponsorsData}
          />
        </div>
      </section>
    </div>
  );
}

