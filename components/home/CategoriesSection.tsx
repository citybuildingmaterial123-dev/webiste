import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryCard } from "@/components/catalog/CategoryCard";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { routes } from "@/lib/routes";

export function CategoriesSection() {
  const categories = getActiveCategories();
  const productCount = getProducts().length;

  return (
    <section id="categories" aria-labelledby="categories-title" className="section-pad pt-10 lg:pt-16">
      <div className="wrap">
        <div className="reveal flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="sticker bg-sun-soft">
              {categories.length} categories · {productCount} products
            </p>
            <h2 id="categories-title" className="mt-4 text-h2">
              Browse by category
            </h2>
          </div>
          <Link href={routes.products} className="btn btn-secondary btn-sm self-start sm:self-auto">
            See all products
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug} className="reveal">
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
