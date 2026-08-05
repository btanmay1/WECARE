import PageHero from "@/components/shared/PageHero";
import CommitteeGrid from "@/components/committee/CommitteeGrid";
import { committeeData } from "@/data/committee";
import { constructMetadata } from "@/lib/seo";

/**
 * Advisory committee page.
 */
export const metadata = constructMetadata({
  title: "Advisory Committee",
  description: "National & International advisory committee members for WECARE 2027.",
});

export default function AdvisoryCommitteePage() {
  const groups = committeeData.filter((g) => g.category === "advisory");

  return (
    <div>
      <PageHero
        title="Advisory Committee"
        description="National & International advisory committee members for WECARE 2027."
      />
      <CommitteeGrid groups={groups} heading="Advisory Committee" />
    </div>
  );
}

