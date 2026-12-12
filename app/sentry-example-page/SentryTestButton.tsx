"use client";

import * as Sentry from "@sentry/nextjs";
import { useState } from "react";

export default function SentryTestButton() {
  const [status, setStatus] = useState("");

  async function sendTestEvent() {
    setStatus("Sending test event…");
    Sentry.captureException(new Error("Visio Sonics Sentry setup verification"));
    const flushed = await Sentry.flush(3000);
    setStatus(
      flushed
        ? "Test event sent. Check the visio-sonics project in Sentry."
        : "The SDK did not confirm delivery yet. Check the project in Sentry shortly.",
    );
  }

  return (
    <div className="mt-10">
      <button
        className="rounded-full bg-(--vs-accent) px-7 py-4 text-sm font-medium uppercase tracking-[0.16em] text-(--vs-on-accent) transition hover:bg-(--vs-accent-hover) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--vs-accent)"
        onClick={sendTestEvent}
        type="button"
      >
        Send one test event
      </button>
      <p aria-live="polite" className="mt-5 min-h-6 text-sm text-muted">
        {status}
      </p>
    </div>
  );
}
