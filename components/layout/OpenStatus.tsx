"use client";

import { useSyncExternalStore } from "react";
import { getOpenStatus } from "@/lib/business";

// Re-evaluates once a minute while the page is open.
function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 60_000);
  return () => window.clearInterval(id);
}
const getMinute = () => Math.floor(Date.now() / 60_000);
const getServerMinute = () => 0;

/**
 * "Open now, until 8:30 pm" in the store's time zone, as a small pill.
 * Rendered only in the browser (the static HTML cannot know the time).
 */
export function OpenStatus({ className = "" }: { className?: string }) {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);
  if (minute === 0) return <span className={className} aria-hidden="true" />;
  const status = getOpenStatus(new Date(minute * 60_000));
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-3 py-1 font-bold ${
        status.open ? "bg-leaf-soft" : "bg-paper"
      } ${className}`}
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {status.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-60" />}
        <span className={`relative inline-flex size-2.5 rounded-full ${status.open ? "bg-leaf" : "bg-muted"}`} />
      </span>
      {status.text}
    </span>
  );
}
