"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

import { Button } from "@/components/ui";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { siteConfig } from "@/lib/config/site";

export default function SiteError({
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
    <StatusMessage
      eyebrow="Something went wrong"
      title="We couldn't load this page."
      description={`This is on our side, not yours. Please try again, or contact the studio at ${siteConfig.email} if it continues.`}
    >
      <Button onClick={() => reset()}>Try Again</Button>
      <Button href="/" variant="secondary">
        Return Home
      </Button>
    </StatusMessage>
  );
}
