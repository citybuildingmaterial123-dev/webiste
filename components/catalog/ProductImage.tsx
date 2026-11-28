/* eslint-disable @next/next/no-img-element -- static export: product photos are resized to WebP by the sync script. */
import type { CategoryIconName, ProductImage as ProductImageData } from "@/types/catalog";
import { CategoryIcon } from "@/components/ui/Icons";

interface ProductImageProps {
  image?: ProductImageData;
  alt: string;
  icon: CategoryIconName;
  sizes: string;
  priority?: boolean;
  /** Adds the hover zoom used inside linked cards. */
  zoom?: boolean;
}

/**
 * The product photo on white, shown whole (never cropped).
 * Without a photo: a tile in the category's colour with its icon.
 * Uses the --cat / --cat-soft / --cat-ink variables of the surrounding card.
 */
export function ProductImage({ image, alt, icon, sizes, priority, zoom }: ProductImageProps) {
  if (!image) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-(--cat-soft)" aria-hidden="true">
        <span className="absolute -top-6 -right-6 size-24 rounded-full bg-(--cat) opacity-25" />
        <span className="absolute -bottom-8 -left-4 size-20 rounded-full bg-(--cat) opacity-20" />
        <span
          className={`relative flex size-[46%] max-h-24 max-w-24 items-center justify-center rounded-full border-2 border-ink bg-paper text-(--cat-ink) ${zoom ? "zoom-img" : ""}`}
        >
          <CategoryIcon name={icon} className="size-1/2" strokeWidth={1.6} />
        </span>
      </div>
    );
  }
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      referrerPolicy={image.remote ? "no-referrer" : undefined}
      className={`h-full w-full bg-paper object-contain p-[8%] ${zoom ? "zoom-img" : ""}`}
    />
  );
}
