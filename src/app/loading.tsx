import React from "react";

/**
 * Global loading UI for route transitions.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6">
        <div className="h-5 w-2/3 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-4 w-full animate-pulse rounded bg-slate-200" />
        <div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-slate-200" />
        <div className="mt-6 h-10 w-1/3 animate-pulse rounded bg-slate-200" />
      </div>
    </div>
  );
}

