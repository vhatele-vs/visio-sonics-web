"use client";

import { useEffect } from "react";

import "./globals.css";

// Replaces the root layout when it fails, so it renders its own document and
// avoids anything (fonts, header, footer) that could fail the same way.
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-ZA">
      <body>
        <main className="flex min-h-screen items-center">
          <div className="site-container">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">Visio Sonics</p>
            <h1 className="mt-6 max-w-3xl text-4xl text-white md:text-6xl">Something went wrong.</h1>
            <p className="mt-8 max-w-xl text-lg">
              We couldn’t load the site. Please try again, or contact the studio at hello@visiosonics.co.za.
            </p>
            <button
              type="button"
              onClick={() => retry()}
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
