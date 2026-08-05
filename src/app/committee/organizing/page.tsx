import PageHero from "@/components/shared/PageHero";
import CommitteeGrid from "@/components/committee/CommitteeGrid";
import { committeeData } from "@/data/committee";
import { constructMetadata } from "@/lib/seo";

/**
 * Organizing committee page.
 */
export const metadata = constructMetadata({
  title: "Organizing Committee",
  description: "Organizing committee members for WECARE 2027.",
});

export default function OrganizingCommitteePage() {
  const groups = committeeData.filter((g) => g.category === "organizing");
  return (
    <div>
      <PageHero
        title="Organizing Committee"
        description="Organizing committee members for WECARE 2027."
      />
      <CommitteeGrid groups={groups} />
    </div>
  );
}

