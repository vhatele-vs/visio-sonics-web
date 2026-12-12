"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

import "./globals.css";

// Replaces the root layout when it fails, so it renders its own document and
// avoids anything (fonts, header, footer) that could fail the same way.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en-ZA">
      <body>
        <main className="flex min-h-screen items-center">
          <div className="site-container">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">Visio Sonics</p>
            <h1 className="mt-6 max-w-3xl text-4xl text-white md:text-6xl">Something went wrong.</h1>
            <p className="mt-8 max-w-xl text-lg">
              We couldn&apos;t load the site. Please try again, or contact the studio at hello@visiosonics.co.za.
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="mt-12 rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-black"
            >
              Try Again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
