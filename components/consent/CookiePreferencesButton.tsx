"use client";

import { useConsent } from "./ConsentProvider";

export default function CookiePreferencesButton() {
  const { setOpen } = useConsent();

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="text-left underline decoration-white/30 underline-offset-4 transition-colors hover:text-[var(--vs-accent)]"
    >
      Cookie preferences
    </button>
  );
}
