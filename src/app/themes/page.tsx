import PageHero from "@/components/shared/PageHero";
import ThemeCard from "@/components/themes/ThemeCard";
import { themesData } from "@/data/themes";
import { constructMetadata } from "@/lib/seo";

/**
 * Conference themes page.
 */
export const metadata = constructMetadata({
  title: "Conference Themes",
  description: "Explore the WECARE 2027 conference themes and track descriptors.",
});

export default function ThemesPage() {
  return (
    <div>
      <PageHero
        title="Conference Themes"
        description="Fourteen focus tracks spanning water resources engineering, environment, circular economy, adaptation, resilience, and engineering structures."
      />
      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {themesData.map((theme) => (
              <ThemeCard key={theme.id} theme={theme} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

