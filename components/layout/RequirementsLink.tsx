"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList } from "lucide-react";
import { routes } from "@/lib/routes";
import { useAddedPulse, useRequirements } from "@/lib/requirements-store";

/** "My requirements" with the number of products in the list. */
export function RequirementsLink({ variant }: { variant: "full" | "icon" }) {
  const count = useRequirements().length;
  const pulse = useAddedPulse();
  const pathname = usePathname();
  const current = pathname.startsWith(routes.requirements);
  const label = count === 1 ? "My requirements, 1 product" : `My requirements, ${count} products`;

  const badge = (
    <span
      // A new key replays the pulse animation each time a product is added.
      key={pulse}
      className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-ink px-1.5 text-label font-extrabold tabular ${
        count > 0 ? "bg-tangerine text-ink" : "bg-paper text-muted"
      } ${pulse ? "badge-bump" : ""}`}
      aria-hidden="true"
    >
      {count}
    </span>
  );

  if (variant === "icon") {
    return (
      <Link
        href={routes.requirements}
        aria-label={label}
        aria-current={current ? "page" : undefined}
        className="relative flex size-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink"
      >
        <ClipboardList className="size-5" strokeWidth={2} aria-hidden="true" />
        <span className="absolute -top-2 -right-2">{badge}</span>
      </Link>
    );
  }

  return (
    <Link
      href={routes.requirements}
      aria-label={label}
      aria-current={current ? "page" : undefined}
      className="nav-link flex items-center gap-2 border-2 border-ink bg-paper py-1.5 pr-1.5 pl-3.5 text-[15px] font-bold whitespace-nowrap text-ink aria-[current=page]:bg-sun"
    >
      <ClipboardList className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
      <span>My requirements</span>
      {badge}
    </Link>
  );
}
