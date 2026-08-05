import Timeline from "@/components/home/Timeline";
import { importantDatesData } from "@/data/important-dates";
import PageHero from "@/components/shared/PageHero";
import { constructMetadata } from "@/lib/seo";

/**
 * Important dates timeline page.
 */
export const metadata = constructMetadata({
  title: "Important Dates",
  description: "Abstract submission, acceptance notification, camera-ready, and registration deadlines.",
});

export default function DatesPage() {
  return (
    <div>
      <PageHero
        title="Important Dates"
        description="Full conference timeline and deadlines."
      />
      <Timeline
        items={importantDatesData}
        heading="Important Dates (Deadlines Timeline)"
      />
    </div>
  );
}

