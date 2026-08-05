import PageHero from "@/components/shared/PageHero";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Registration Instructions",
  description: "Payment, eligibility, and registration policy for WECARE 2027.",
});

export default function RegistrationInstructionsPage() {
  return (
    <div>
      <PageHero
        title="Registration Instructions"
        description="Policy and instructions for completing registration for WECARE 2027."
      />

      <section className="bg-brand-background-alt">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Registration Policy
                </h2>
                <ul className="mt-5 space-y-3 text-body text-brand-text-body">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-secondary shrink-0" />
                    <span>
                      TODO: Add payment method(s) accepted (NEFT/UPI/card/cash).
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-secondary shrink-0" />
                    <span>
                      TODO: Add registration confirmation steps and receipt/document requirements.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-secondary shrink-0" />
                    <span>
                      TODO: Add refund/cancellation policy.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-secondary shrink-0" />
                    <span>
                      Fees are inclusive of GST (see the Registration fees table).
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-h3 font-bold text-brand-text-heading">
                  Document Checklist
                </h2>
                <ul className="mt-5 space-y-3 text-body text-brand-text-body">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                    <span>TODO: Payment acknowledgement / transaction reference.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                    <span>TODO: Identification document (as required by secretariat).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-accent shrink-0" />
                    <span>TODO: Accommodation preference form (if applicable).</span>
                  </li>
                </ul>
                <p className="mt-5 text-xs text-slate-500">
                  TODO: Replace placeholders with confirmed instructions from the organizing committee.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

