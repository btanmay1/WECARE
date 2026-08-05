"use client";
import Link from "next/link";

/**
 * Error boundary UI for unexpected runtime errors.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex-1 px-4 py-16">
      <div className="container mx-auto max-w-2xl space-y-5 border border-slate-200 rounded-2xl p-8 bg-white">
        <h1 className="text-h2 font-bold text-brand-text-heading">Something went wrong</h1>
        <p className="text-body-lg text-brand-text-body">
          Please try again. If the issue persists, contact the conference secretariat.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-small font-semibold text-brand-primary hover:bg-slate-50 transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-brand-primary text-white px-4 py-2 text-small font-semibold hover:bg-brand-primary/90 transition-colors"
          >
            Back to Home
          </Link>
        </div>
        <p className="text-small text-slate-500 break-words">
          {error?.digest ? `Details: ${error.digest}` : null}
        </p>
      </div>
    </main>
  );
}

