import PageHero from "@/components/shared/PageHero";
import AboutSection from "@/components/home/AboutSection";
import PatronMessages from "@/components/about/PatronMessages";
import { aboutIntroText, hostInstitute } from "@/data/about";
import { patronMessages } from "@/data/messages";
import { constructMetadata } from "@/lib/seo";

/**
 * About page.
 */
export const metadata = constructMetadata({
  title: "About",
  description: "Conference overview and host institute details.",
});

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="About WECARE 2027"
        description="A conference bringing together water resources engineers, environmental professionals, researchers, and academicians to share research and ideas across hydraulics, hydrology, climate change, environment, and the circular economy."
      />
      <AboutSection intro={aboutIntroText} host={hostInstitute} />
      <PatronMessages messages={patronMessages} />
    </div>
  );
}

