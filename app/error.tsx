"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { siteConfig } from "@/lib/config/site";

export default function SiteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Single hook for error reporting (for example Sentry) once it is added.
    console.error(error);
  }, [error]);

  return (
    <StatusMessage
      eyebrow="Something went wrong"
      title="We couldn’t load this page."
      description={`This is on our side, not yours. Please try again, or contact the studio at ${siteConfig.email} if it continues.`}
    >
      <Button onClick={() => retry()}>Try Again</Button>
      <Button href="/" variant="secondary">
        Return Home
      </Button>
    </StatusMessage>
  );
}
