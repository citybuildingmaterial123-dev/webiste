import Link from "next/link";
import { siteConfig } from "@/config/site";
import { photoSourcesLine } from "@/data/photos";
import { addressLines, formatHours, mapsUrl, phoneHref, whatsappUrl } from "@/lib/business";
import { getCategories } from "@/lib/catalog";
import { CATEGORY_COLORS } from "@/lib/colors";
import { routes } from "@/lib/routes";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { LogoMark } from "./Logo";
import { NAV_ITEMS } from "./nav-items";

export function SiteFooter() {
  const categories = getCategories();
  const creditsLine = photoSourcesLine();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-inv text-inv-ink" style={{ paddingBottom: "var(--bar)" }}>
      <div className="wrap grid gap-12 pt-16 pb-12 sm:grid-cols-2 sm:pt-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2.5 text-inv-ink">
            <LogoMark className="size-10" />
            <span className="font-display text-[22px] leading-none font-extrabold tracking-[-0.02em]">{siteConfig.name}</span>
          </Link>
          <p className="font-display mt-6 max-w-[22ch] text-[26px] leading-tight font-extrabold text-sun">
            {siteConfig.brandLine}
          </p>
          <p className="mt-3 max-w-[40ch] text-body text-inv-muted">
            Hardware, electricals, plywood, roofing, steel, pipes, cladding and doors for homes, contractors and
            projects.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="text-small font-bold text-inv-muted">Quick links</h2>
          <ul className="mt-4 grid gap-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link link-quiet font-semibold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={routes.requirements} className="link link-quiet font-semibold">
                My requirements
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Product categories" className="lg:col-span-3">
          <h2 className="text-small font-bold text-inv-muted">Product categories</h2>
          <ul className="mt-4 grid gap-2.5">
            {categories.map((category) => (
              <li key={category.slug} className="flex items-center gap-2.5">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ background: CATEGORY_COLORS[category.color].bold }}
                  aria-hidden="true"
                />
                <Link href={routes.category(category.slug)} className="link link-quiet font-semibold">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-small font-bold text-inv-muted">Visit or contact</h2>
          <address className="mt-4 not-italic">
            <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="link link-quiet font-semibold">
              {addressLines().join(", ")}
            </a>
          </address>
          <dl className="mt-4 grid gap-2">
            {siteConfig.hours.map((rule) => (
              <div key={rule.label}>
                <dt className="text-inv-muted">{rule.label}</dt>
                <dd className="tabular font-semibold">{formatHours(rule)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
              <WhatsAppIcon tone="ink" className="size-4" />
              WhatsApp
            </a>
            <a href={phoneHref()} className="btn btn-secondary btn-sm tabular">
              {siteConfig.contact.phone}
            </a>
          </div>
          {siteConfig.contact.email && (
            <p className="mt-4">
              <a href={`mailto:${siteConfig.contact.email}`} className="link link-quiet">
                {siteConfig.contact.email}
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="wrap flex flex-col gap-3 border-t border-inv-surface py-6 text-small text-inv-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteConfig.name}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <Link href={routes.privacy} className="link link-quiet">
              Privacy
            </Link>
          </li>
          {creditsLine && (
            <li>
              <Link href={routes.credits} className="link link-quiet">
                {creditsLine}
              </Link>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
