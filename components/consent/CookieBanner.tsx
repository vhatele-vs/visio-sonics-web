import Link from "next/link";

export default function CookieBanner({
  onAccept,
  onReject,
}: {
  onAccept: () => void;
  onReject: () => void;
}) {
  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-md rounded-2xl border border-white/10 bg-background/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl md:left-auto md:right-6 md:mx-0"
    >
      <p className="text-[10px] uppercase tracking-[0.30em] text-accent">
        Privacy
      </p>

      <h2 className="mt-3 font-display text-xl font-light text-white">
        A quieter kind of analytics.
      </h2>

      <p className="mt-3 text-sm leading-6 text-muted">
        Essential cookies keep the site working. With your permission, we also
        use our internal analytics to understand which pages are useful and how long
        visitors spend reading - never for advertising profiles. You can change
        this at any time.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onAccept}
          className="min-h-11 rounded-full bg-accent px-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--vs-on-accent)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--vs-background)]"
        >
          Accept analytics
        </button>

        <button
          type="button"
          onClick={onReject}
          className="min-h-11 rounded-full border border-white/15 px-6 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vs-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--vs-background)]"
        >
          Essential only
        </button>
      </div>

      <Link
        href="/privacy"
        className="mt-4 inline-block text-xs text-muted underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
      >
        Read the privacy notice
      </Link>
    </div>
  );
}

