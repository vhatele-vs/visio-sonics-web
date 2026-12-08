import type { Metadata } from "next";

import { Button } from "@/components/ui";
import { StatusMessage } from "@/components/ui/StatusMessage";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Visio Sonics" },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <StatusMessage
      eyebrow="Page not found"
      title="This page has quietly disappeared."
      description="The address may have changed, or the page may no longer exist. Return to the homepage or begin a conversation with the studio."
    >
      <Button href="/">Return Home</Button>
      <Button href="/contact" variant="secondary">
        Start a Conversation
      </Button>
    </StatusMessage>
  );
}
