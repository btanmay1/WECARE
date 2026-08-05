import PageHero from "@/components/shared/PageHero";
import PublicationCard from "@/components/program/PublicationCard";
import { publicationPartnersData } from "@/data/publication";
import { constructMetadata } from "@/lib/seo";

/**
 * Publication partners page.
 */
export const metadata = constructMetadata({
  title: "Publication",
  description: "Proceedings and journal partner details for WECARE 2027.",
});

export default function PublicationPage() {
  return (
    <div>
      <PageHero
        title="Publication"
        description="Proceedings/journal partner details and indexing (TODO-safe)."
      />
      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <PublicationCard partners={publicationPartnersData} />
        </div>
      </section>
    </div>
  );
}

