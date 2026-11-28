import Link from "next/link";
import type { Category, Product } from "@/types/catalog";
import { AddToRequirementButton } from "@/components/requirements/AddToRequirementButton";
import { getSubcategoryName, toProductRef } from "@/lib/catalog";
import { categoryStyle } from "@/lib/colors";
import { routes } from "@/lib/routes";
import { ProductImage } from "./ProductImage";

const SIZES = "(min-width: 1280px) 290px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 104px";

/**
 * Product card in its category's colour: photo, tag, name, brand, one line of
 * description and "Add to requirement". No prices anywhere.
 * Phones get a compact row (photo left); wider screens a vertical card.
 */
export function ProductCard({ product, category }: { product: Product; category?: Category }) {
  const subcategory = getSubcategoryName(product);
  return (
    <article
      className="pop-card flex h-full gap-3.5 p-2.5 sm:flex-col sm:gap-0 sm:p-0"
      style={categoryStyle(category?.color)}
    >
      <div className="zoom-frame aspect-square w-[104px] shrink-0 self-start rounded-[14px] border-2 border-ink sm:w-full sm:rounded-none sm:rounded-t-[20px] sm:border-0 sm:border-b-2">
        <ProductImage image={product.image} alt={product.name} icon={category?.icon ?? "generic"} sizes={SIZES} zoom />
      </div>
      <div className="flex min-w-0 flex-1 flex-col py-1 sm:p-4 sm:pt-4">
        <span className="tag">{subcategory ?? category?.name}</span>
        <h3 className="mt-2 line-clamp-2 font-sans text-[17px] leading-snug font-extrabold">
          <Link href={routes.product(product.slug)} className="stretched-link card-title">
            {product.name}
          </Link>
        </h3>
        {product.brand && <p className="mt-0.5 text-small font-semibold text-muted">{product.brand}</p>}
        {product.summary && <p className="mt-2 line-clamp-2 hidden text-small text-muted sm:block">{product.summary}</p>}
        <div className="mt-auto pt-3 sm:pt-4">
          <AddToRequirementButton product={toProductRef(product)} />
        </div>
      </div>
    </article>
  );
}
