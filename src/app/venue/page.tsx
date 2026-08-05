import PageHero from "@/components/shared/PageHero";
import { CONTACT_DETAILS } from "@/lib/constants";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/seo";

/**
 * Venue & travel page.
 */
export const metadata = constructMetadata({
  title: "Venue & Travel",
  description: "Location details, travel notes, and embedded map for TIET Patiala.",
});

export default function VenuePage() {
  return (
    <div>
      <PageHero
        title="Venue & Travel"
        description={siteConfig.conference.venue}
      />

      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div
                  className="w-full"
                  dangerouslySetInnerHTML={{ __html: CONTACT_DETAILS.googleMapsEmbed }}
                />
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Location
                </h2>
                <p className="mt-3 text-body-lg text-brand-text-body leading-relaxed">
                  {CONTACT_DETAILS.address}
                </p>
                <div className="mt-6 space-y-3 text-body text-brand-text-body">
                  <div>
                    <p className="text-small font-semibold text-brand-primary">
                      Venue host
                    </p>
                    <p>{siteConfig.conference.host}</p>
                  </div>
                  <div>
                    <p className="text-small font-semibold text-brand-primary">
                      Notes
                    </p>
                    <p className="text-sm">
                      TODO: Add travel guidance (rail/road/air), local transport,
                      and entry requirements if any.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

