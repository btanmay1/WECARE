import PageHero from "@/components/shared/PageHero";
import CommitteeGrid from "@/components/committee/CommitteeGrid";
import { committeeData } from "@/data/committee";
import { constructMetadata } from "@/lib/seo";

/**
 * Committee overview page (patrons + organizing + advisory + technical).
 */
export const metadata = constructMetadata({
  title: "Committee",
  description: "WECARE 2027 committee members and roles.",
});

export default function CommitteePage() {
  return (
    <div>
      <PageHero
        title="Committee"
        description="Patrons, organizing, advisory, and technical committee members."
      />
      <CommitteeGrid groups={committeeData} />
    </div>
  );
}

