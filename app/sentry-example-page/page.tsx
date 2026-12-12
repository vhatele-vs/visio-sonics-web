import { notFound } from "next/navigation";
import SentryTestButton from "./SentryTestButton";

export const dynamic = "force-dynamic";

export default function SentryExamplePage() {
  if (process.env.VERCEL_ENV !== "preview") {
    notFound();
  }

  return (
    <main className="site-container min-h-screen max-w-3xl py-32">
      <p className="text-xs uppercase tracking-[0.25em] text-accent">
        Preview verification
      </p>
      <h1 className="mt-5 font-display text-4xl font-light text-white md:text-5xl">
        Sentry test event
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
        This page is available only in a Vercel Preview deployment. Click once
        to send a clearly labeled test exception to the Visio Sonics Sentry
        project.
      </p>
      <SentryTestButton />
    </main>
  );
}
