import PageHero from "@/components/shared/PageHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { galleryData } from "@/data/gallery";
import { constructMetadata } from "@/lib/seo";

/**
 * Campus & venue gallery page.
 */
export const metadata = constructMetadata({
  title: "Gallery",
  description: "Campus and venue photographs for WECARE 2027 at TIET, Patiala.",
});

export default function GalleryPage() {
  return (
    <div>
      <PageHero
        title="Gallery"
        description="A look at the TIET, Patiala campus that will host WECARE 2027. Event photographs will be added here as the conference approaches."
      />
      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <GalleryGrid images={galleryData} />
        </div>
      </section>
    </div>
  );
}
