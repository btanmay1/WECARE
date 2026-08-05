import PageHero from "@/components/shared/PageHero";
import { themesData } from "@/data/themes";
import { importantDatesData } from "@/data/important-dates";
import { constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = constructMetadata({
  title: "Call For Papers",
  description: "Scope, tracks, and submission details for WECARE 2027.",
});

function getDate(title: string): string | null {
  return importantDatesData.find((d) => d.title === title)?.date ?? null;
}

export default function CallForPapersPage() {
  const opens = getDate("Abstract Submission Opens");
  const closes = getDate("Abstract Submission Closes");
  const submissionUrl = siteConfig.conference.submissionUrl;
  const submissionConfigured =
    submissionUrl.startsWith("http://") || submissionUrl.startsWith("https://");

  return (
    <div>
      <PageHero
        title="Call for Papers"
        description="Submit original research and practice-focused work aligned with WECARE 2027 themes."
        actions={
          submissionConfigured ? (
            <a
              href={submissionUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-brand-sand text-white px-5 py-2 text-small font-semibold hover:bg-brand-sand-dark transition-colors shadow-lg shadow-black/10"
            >
              Submit via {siteConfig.conference.submissionSystem}
            </a>
          ) : (
            <span className="inline-flex items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-800 px-5 py-2 text-small font-semibold">
              TODO: Submission portal pending
            </span>
          )
        }
      />

      <section className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-h3 font-bold text-brand-text-heading">
                Scope & Themes
              </h2>
              <p className="mt-3 text-body-lg text-brand-text-body leading-relaxed">
                WECARE 2027 invites contributions across hydraulics, hydrology,
                water resources management, climate change, environment, and
                the circular economy.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {themesData.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-small font-semibold uppercase tracking-wider text-brand-secondary">
                      Track
                    </p>
                    <h3 className="mt-2 text-h4 font-bold text-brand-text-heading">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-body text-brand-text-body leading-relaxed">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Key Deadlines
                </h2>
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-slate-200 bg-brand-background-alt p-4">
                    <p className="text-small font-semibold text-brand-primary">
                      Abstract submission opens
                    </p>
                    <p className="mt-1 text-body-lg text-brand-text-body font-semibold">
                      {opens ?? "TODO"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-brand-background-alt p-4">
                    <p className="text-small font-semibold text-brand-primary">
                      Abstract submission closes
                    </p>
                    <p className="mt-1 text-body-lg text-brand-text-body font-semibold">
                      {closes ?? "TODO"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/call-for-papers/submission-guidelines"
                    className="inline-flex items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/5 text-brand-primary px-5 py-2 text-small font-semibold hover:bg-brand-primary/10 transition-colors w-full"
                  >
                    View submission guidelines
                  </a>
                  <p className="mt-3 text-xs text-slate-500">
                    Formatting rules and double-blind instructions are listed
                    on the guidelines page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

