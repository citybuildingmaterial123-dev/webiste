/* eslint-disable @next/next/no-img-element -- optional client logo file from /public. */
import Link from "next/link";
import { siteConfig } from "@/config/site";

/** Three stacked boards in the brand colours. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="32" height="32" rx="10" fill="var(--color-ink)" />
      <rect x="7" y="8" width="22" height="5" rx="2.5" fill="var(--color-sun)" />
      <rect x="11" y="15.5" width="18" height="5" rx="2.5" fill="var(--color-tangerine)" />
      <rect x="7" y="23" width="22" height="5" rx="2.5" fill="var(--color-sky)" />
    </svg>
  );
}

export function Logo({ tone = "ink" }: { tone?: "ink" | "inv" }) {
  return (
    <Link
      href="/"
      className={`flex min-w-0 items-center gap-2.5 ${tone === "inv" ? "text-inv-ink" : "text-ink"}`}
      aria-label={`${siteConfig.name}, home`}
    >
      {siteConfig.logo ? (
        <img src={siteConfig.logo} alt="" className="h-9 w-auto" />
      ) : (
        <LogoMark className="size-9 shrink-0" />
      )}
      <span className="font-display line-clamp-2 max-w-[13ch] text-[17px] leading-[1.05] font-extrabold tracking-[-0.02em] sm:max-w-none sm:text-[21px] sm:leading-none">
        {siteConfig.name}
      </span>
    </Link>
  );
}
