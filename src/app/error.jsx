"use client";

import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ErrorPage({ retry }) {
  return (
    <EmptyState
      title="This page could not be loaded"
      description="The store is not responding right now. Try again in a moment."
      action={<Button onClick={() => retry()}>Try again</Button>}
    />
  );
}
