import PageHero from "@/components/shared/PageHero";
import CommitteeGrid from "@/components/committee/CommitteeGrid";
import { committeeData } from "@/data/committee";
import { constructMetadata } from "@/lib/seo";

/**
 * Technical committee page.
 */
export const metadata = constructMetadata({
  title: "Technical Committee",
  description: "Technical program committee members for WECARE 2027.",
});

export default function TechnicalCommitteePage() {
  const groups = committeeData.filter((g) => g.category === "technical");

  return (
    <div>
      <PageHero
        title="Technical Committee"
        description="Technical program committee members for WECARE 2027."
      />
      <CommitteeGrid
        groups={groups}
        heading="Technical Program Committee"
      />
    </div>
  );
}

