import PageHero from "@/components/shared/PageHero";
import RegistrationTable from "@/components/registration/RegistrationTable";
import { feesData } from "@/data/fees";
import { importantDatesData } from "@/data/important-dates";
import { constructMetadata } from "@/lib/seo";

function getDate(title: string): string | null {
  return importantDatesData.find((d) => d.title === title)?.date ?? null;
}

export const metadata = constructMetadata({
  title: "Registration",
  description: "Registration fees and payment details for WECARE 2027.",
});

export default function RegistrationPage() {
  const earlyBirdDeadline = getDate("Early-Bird Registration Deadline");
  const regularClose = getDate("Regular Registration Closes");

  return (
    <div>
      <PageHero
        title="Registration"
        description="Registration is open for WECARE 2027. Fees are inclusive of GST."
      />

      <section className="bg-brand-background">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <RegistrationTable fees={feesData} />
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Deadlines
                </h2>
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-slate-200 bg-brand-background-alt p-4">
                    <p className="text-small font-semibold text-brand-primary">
                      Early-bird deadline
                    </p>
                    <p className="mt-1 text-body-lg text-brand-text-body font-semibold">
                      {earlyBirdDeadline ?? "TODO"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-brand-background-alt p-4">
                    <p className="text-small font-semibold text-brand-primary">
                      Regular closes
                    </p>
                    <p className="mt-1 text-body-lg text-brand-text-body font-semibold">
                      {regularClose ?? "TODO"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/registration/instructions"
                    className="inline-flex items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/5 text-brand-primary px-5 py-2 text-small font-semibold hover:bg-brand-primary/10 transition-colors w-full"
                  >
                    View registration instructions
                  </a>
                  <p className="mt-3 text-xs text-slate-500">
                    Payment modes and document requirements will be published
                    here (TODO).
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

