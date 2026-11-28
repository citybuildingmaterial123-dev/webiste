import { getActiveCategories } from "@/lib/catalog";
import { CATEGORY_COLORS } from "@/lib/colors";

/** A tilted ribbon that scrolls through the product types (decorative; the categories are linked elsewhere). */
export function Marquee() {
  const items = getActiveCategories().flatMap((category) =>
    category.subcategories
      .filter((sub) => sub.productCount > 0)
      .map((sub) => ({ name: sub.name, color: CATEGORY_COLORS[category.color].bold })),
  );

  const row = (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li
          key={item.name}
          className="font-display flex items-center gap-4 px-4 text-[22px] font-extrabold whitespace-nowrap sm:text-[28px]"
        >
          <span className="size-3.5 shrink-0 rounded-full border-2 border-inv-ink" style={{ background: item.color }} />
          {item.name}
        </li>
      ))}
    </ul>
  );

  return (
    <div aria-hidden="true" className="relative overflow-hidden py-8">
      <div className="marquee relative left-1/2 w-[110vw] -translate-x-1/2 -rotate-[1.5deg] border-y-2 border-ink bg-ink py-4 text-inv-ink">
        <div className="marquee-track">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
