import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types/catalog";
import { CategoryIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { categoryStyle } from "@/lib/colors";
import { routes } from "@/lib/routes";

const SIZES = "(min-width: 1024px) 290px, 48vw";

/** A colourful category tile. The whole tile is the link. */
export function CategoryCard({ category, priority }: { category: Category; priority?: boolean }) {
  return (
    <article
      className="pop-card group flex h-full flex-col overflow-hidden bg-(--cat-soft)"
      style={categoryStyle(category.color)}
    >
      <div className="p-2 pb-0 sm:p-3 sm:pb-0">
        <div className="zoom-frame aspect-[4/3] rounded-[14px] border-2 border-ink bg-paper">
          {category.image ? (
            <Photo image={category.image} alt="" sizes={SIZES} priority={priority} className="zoom-img h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-(--cat-ink)" aria-hidden="true">
              <CategoryIcon name={category.icon} className="size-12" strokeWidth={1.5} />
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-(--cat)">
            <CategoryIcon name={category.icon} className="size-[18px] text-ink" strokeWidth={2} />
          </span>
          <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 text-label font-bold tabular">
            {category.productCount === 1 ? "1 product" : `${category.productCount} products`}
          </span>
        </div>
        <h3 className="mt-3 text-name text-ink">
          <Link href={routes.category(category.slug)} className="stretched-link card-title">
            {category.name}
          </Link>
        </h3>
        <p className="mt-1.5 hidden text-body text-(--cat-ink) sm:block">{category.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small font-bold text-(--cat-ink)">
          Explore
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
