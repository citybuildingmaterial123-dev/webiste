import Link from "next/link";
import { routes } from "@/lib/routes";

export default function NotFound() {
  return (
    <div className="page-pad">
      <div className="wrap py-10 text-center">
        <p className="font-display text-[110px] leading-none font-extrabold sm:text-[160px]">
          4<span className="inline-block -rotate-12 text-tangerine">0</span>4
        </p>
        <h1 className="mt-4 text-h1">This shelf is empty</h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-lead text-muted">
          The product may have been renamed or removed. Have a look around the catalogue, or send us your list.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={routes.products} className="btn btn-primary">
            Explore products
          </Link>
          <Link href={routes.home} className="btn btn-secondary">
            Back to the home page
          </Link>
        </div>
      </div>
    </div>
  );
}
