"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-4">
      <h2 className="text-2xl font-bold">Admin Dashboard Error</h2>
      <p className="text-muted-foreground">Failed to load the admin dashboard. Please try again.</p>
      <Button onClick={() => reset()}>Try again</Button>
    </div>
  );
}
