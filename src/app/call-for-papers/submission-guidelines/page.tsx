import PageHero from "@/components/shared/PageHero";
import { GUIDELINES_DETAILS, SUBMISSION_DETAILS } from "@/lib/constants";
import { constructMetadata } from "@/lib/seo";

/**
 * Submission guidelines page.
 */
export const metadata = constructMetadata({
  title: "Submission Guidelines",
  description: "Abstract scope, formatting rules, and double-blind submission instructions.",
});

export default function SubmissionGuidelinesPage() {
  return (
    <div>
      <PageHero
        title="Submission Guidelines"
        description="Abstract preparation and formatting rules for WECARE 2027."
      />
      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Submission Instructions
                </h2>
                <ul className="mt-5 space-y-3 text-body text-brand-text-body">
                  {SUBMISSION_DETAILS.instructions.map((ins) => (
                    <li key={ins} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-secondary shrink-0" />
                      <span>{ins}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Formatting Rules
                </h2>
                <ul className="mt-5 space-y-3 text-body text-brand-text-body">
                  {GUIDELINES_DETAILS.formatting.map((rule) => (
                    <li key={rule} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-small font-semibold uppercase tracking-wider text-brand-secondary">
                Double-blind review policy (summary)
              </p>
              <p className="mt-3 text-body-lg text-brand-text-body leading-relaxed">
                Self-identification of authors within the abstract body or
                document properties is strictly prohibited to ensure double-blind
                review.
              </p>
              <p className="mt-4 text-small text-slate-500">
                Submissions must be made through the online {SUBMISSION_DETAILS.system}
                by the closing deadline.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

