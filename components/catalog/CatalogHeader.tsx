import type { CategoryColor, CategoryIconName, CategoryImage } from "@/types/catalog";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { CategoryIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { categoryStyle } from "@/lib/colors";

interface CatalogHeaderProps {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: string;
  meta?: string;
  image?: CategoryImage;
  color?: CategoryColor;
  icon?: CategoryIconName;
}

/** A colourful banner with the title and introduction; the photo sits tilted on the right. */
export function CatalogHeader({ crumbs, eyebrow, title, intro, meta, image, color, icon }: CatalogHeaderProps) {
  return (
    <header style={color ? categoryStyle(color) : undefined}>
      <Breadcrumbs items={crumbs} />
      <div
        className={`mt-5 grid items-center gap-8 overflow-hidden rounded-[28px] border-2 border-ink p-6 sm:p-10 lg:grid-cols-12 lg:gap-8 ${
          color ? "bg-(--cat-soft)" : "bg-sun-soft"
        }`}
      >
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          {(eyebrow || icon) && (
            <p className="flex items-center gap-2.5">
              {icon && (
                <span className="flex size-10 items-center justify-center rounded-full border-2 border-ink bg-(--cat)">
                  <CategoryIcon name={icon} className="size-5 text-ink" strokeWidth={2} />
                </span>
              )}
              {eyebrow && <span className="sticker">{eyebrow}</span>}
            </p>
          )}
          <h1 className={`${eyebrow || icon ? "mt-4" : ""} text-h1`}>{title}</h1>
          {intro && <p className="mt-4 max-w-[56ch] text-lead text-[var(--cat-ink,var(--color-muted))]">{intro}</p>}
          {meta && <p className="sticker mt-6 tabular">{meta}</p>}
        </div>
        {image && (
          <div className="hidden lg:col-span-5 lg:block">
            <div className="aspect-[4/3] rotate-[2.5deg] overflow-hidden rounded-[22px] border-2 border-ink shadow-[6px_6px_0_var(--color-ink)]">
              <Photo image={image} alt="" sizes="(min-width: 1280px) 460px, 40vw" priority className="h-full w-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
