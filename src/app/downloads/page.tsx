import PageHero from "@/components/shared/PageHero";
import DownloadCard from "@/components/gallery/DownloadCard";
import { downloadsData } from "@/data/downloads";
import { constructMetadata } from "@/lib/seo";

/**
 * Downloads page.
 */
export const metadata = constructMetadata({
  title: "Downloads",
  description: "Brochure, paper templates, and registration/declaration forms.",
});

export default function DownloadsPage() {
  return (
    <div>
      <PageHero
        title="Downloads"
        description="Official brochure, templates, and registration-related forms."
      />
      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <DownloadCard items={downloadsData} />
        </div>
      </section>
    </div>
  );
}

