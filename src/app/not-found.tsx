import Link from "next/link";

/**
 * Rendered for unmatched routes.
 */
export default function NotFound() {
  return (
    <main className="flex-1 px-4 py-16">
      <div className="container mx-auto max-w-2xl text-center space-y-6 border border-slate-200 rounded-2xl p-8 bg-white">
        <div className="text-h1 text-brand-primary font-bold">404</div>
        <p className="text-body-lg text-brand-text-body">
          The page you’re looking for doesn’t exist (or hasn’t been published yet).
        </p>
        <div className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-brand-primary text-white px-4 py-2 text-small font-semibold hover:bg-brand-primary/90 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

