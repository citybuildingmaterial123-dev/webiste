import Link from "next/link";
import type { Category } from "@/types/catalog";
import { categoryStyle } from "@/lib/colors";
import { routes } from "@/lib/routes";

/** Subcategory pills (real pages, so each has its own URL and search listing). */
export function SubcategoryNav({ category, activeSlug }: { category: Category; activeSlug?: string }) {
  const items = [
    { href: routes.category(category.slug), label: "All", count: category.productCount, active: !activeSlug },
    ...category.subcategories.map((sub) => ({
      href: routes.subcategory(category.slug, sub.slug),
      label: sub.name,
      count: sub.productCount,
      active: sub.slug === activeSlug,
    })),
  ];

  return (
    <nav aria-label={`${category.name} subcategories`} style={categoryStyle(category.color)}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink px-4 font-bold transition-transform duration-200 hover:-translate-y-0.5 ${
                item.active ? "bg-ink text-inv-ink" : "bg-paper text-ink hover:bg-(--cat-soft)"
              }`}
            >
              {item.label}
              <span
                className={`rounded-full px-2 text-label tabular ${
                  item.active ? "bg-(--cat) text-ink" : "bg-(--cat-soft) text-(--cat-ink)"
                }`}
              >
                {item.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
