import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { photos } from "@/data/photos";
import { OpenStatus } from "@/components/layout/OpenStatus";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { placeName, whatsappUrl } from "@/lib/business";
import { getActiveCategories, getProducts } from "@/lib/catalog";
import { categoryStyle } from "@/lib/colors";
import { routes } from "@/lib/routes";
import { buildHelpMessage } from "@/lib/whatsapp";

export function Hero() {
  const categories = getActiveCategories();
  const productCount = getProducts().length;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="bg-dots absolute inset-0 -z-10" aria-hidden="true" />

      <div className="wrap grid items-center gap-14 pt-10 pb-12 sm:pt-14 lg:grid-cols-12 lg:gap-8 lg:pt-16">
        <div className="lg:col-span-7">
          <p className="sticker">
            <span aria-hidden="true">👋</span> Building materials store in {placeName()}
          </p>
          <h1 id="hero-title" className="mt-6 text-display">
            Everything you need to <span className="marker">build better.</span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-lead text-muted">
            Hardware, electricals, plywood, roofing, steel, pipes, cladding and doors for homes, contractors and
            projects. Pick what you need and get a quote on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link href={routes.quoteForm} className="btn btn-primary">
              Request a quote
            </Link>
            <Link href={routes.products} className="btn btn-secondary">
              Explore products
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-small">
            <OpenStatus />
            <a
              href={whatsappUrl(buildHelpMessage(siteConfig.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-1.5 font-bold"
            >
              <WhatsAppIcon className="size-[18px]" />
              Chat with us on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroCollage productCount={productCount} />
        </div>
      </div>

      <div className="wrap pb-14 sm:pb-16">
        <p className="text-small font-bold text-muted">Jump to a category</p>
        <ul className="mt-3 flex flex-wrap gap-2 sm:gap-2.5">
          {categories.map((category) => (
            <li key={category.slug} style={categoryStyle(category.color)}>
              <Link
                href={routes.category(category.slug)}
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-(--cat-soft) px-3.5 py-1.5 text-small font-bold text-(--cat-ink) transition-transform duration-200 hover:-translate-y-0.5 hover:-rotate-1"
              >
                <span className="size-2.5 rounded-full border-2 border-ink bg-(--cat)" aria-hidden="true" />
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Two tilted photographs, a yellow "send your list" note and a sticker. */
function HeroCollage({ productCount }: { productCount: number }) {
  const main = photos.hero;
  const second = photos.project;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:max-w-[540px]">
      <div
        className="absolute inset-[6%] -z-10 rounded-[42%_58%_55%_45%/48%_42%_58%_52%] bg-sun-soft"
        aria-hidden="true"
      />
      {main && (
        <div className="absolute top-[4%] left-0 aspect-[4/5] w-[62%] -rotate-[4deg] overflow-hidden rounded-[26px] border-2 border-ink shadow-[6px_6px_0_var(--color-ink)]">
          <Photo image={main} alt="" sizes="(min-width: 1024px) 340px, 62vw" priority className="h-full w-full object-cover" />
        </div>
      )}
      {second && (
        <div className="absolute top-0 right-0 aspect-square w-[46%] rotate-[4deg] overflow-hidden rounded-[22px] border-2 border-ink shadow-[5px_5px_0_var(--color-ink)]">
          <Photo image={second} alt="" sizes="(min-width: 1024px) 250px, 46vw" priority className="h-full w-full object-cover" />
        </div>
      )}
      <div className="bob absolute right-[1%] bottom-[7%] w-[56%] -rotate-[2deg] rounded-[22px] border-2 border-ink bg-sun p-4 shadow-[5px_5px_0_var(--color-ink)] sm:p-5">
        <WhatsAppIcon tone="ink" className="size-7" />
        <p className="font-display mt-2 text-[18px] leading-tight font-extrabold sm:text-[22px]">
          Send your list. Get a quote on WhatsApp.
        </p>
      </div>
      <span className="bob-slow sticker absolute bottom-[1%] left-[4%] bg-sky-soft">{productCount} products listed</span>
    </div>
  );
}
