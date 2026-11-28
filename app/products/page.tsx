import type { Metadata } from "next";
import { CatalogHeader } from "@/components/catalog/CatalogHeader";
import { CategoryCard } from "@/components/catalog/CategoryCard";
import { ProductListing } from "@/components/catalog/ProductListing";
import { CloseBand } from "@/components/layout/CloseBand";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { routes } from "@/lib/routes";
import { locationSuffix, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Building materials catalogue",
  description: `Browse hardware, electricals, plywood, roofing sheets, stainless steel, MS and GI pipes, cladding sheets and doors${locationSuffix()}. Add products to your list and request a quotation.`,
  path: routes.products,
});

export default function ProductsPage() {
  const categories = getActiveCategories();
  const products = getProducts();

  return (
    <>
      <div className="page-pad">
        <div className="wrap">
          <CatalogHeader
            crumbs={[
              { name: "Home", path: routes.home },
              { name: "Products", path: routes.products },
            ]}
            eyebrow="The full range"
            title="Products"
            intro="Pick a category, or search the full catalogue. Add what you need to your list and send it to us for a quotation."
            meta={`${categories.length} categories · ${products.length} products`}
          />

          <section aria-labelledby="categories-title" className="mt-12">
            <h2 id="categories-title" className="sr-only">
              Categories
            </h2>
            <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {categories.map((category, index) => (
                <li key={category.slug} className="reveal">
                  <CategoryCard category={category} priority={index < 4} />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="all-title" className="mt-20 sm:mt-24">
            <h2 id="all-title" className="mb-6 text-h2">
              All products
            </h2>
            <ProductListing products={products} scopeLabel="all products" />
          </section>
        </div>
      </div>
      <CloseBand />
    </>
  );
}
