import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappUrl } from "@/lib/business";
import { routes } from "@/lib/routes";
import { buildHelpMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

/** Yellow closing band above the footer: project lists on the left, help choosing on the right. */
export function CloseBand() {
  return (
    <section aria-labelledby="close-title" className="relative bg-sun text-ink">
      <div className="stripes" aria-hidden="true" />
      <div className="wrap grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="reveal lg:col-span-7">
          <p className="sticker">Building a home or a commercial project?</p>
          <h2 id="close-title" className="mt-5 text-h2">
            Got a material list? Send it over.
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead">
            Send your complete list in one go and our team will prepare a quotation with prices and availability.
          </p>
          <Link href={routes.requirements} className="btn btn-dark mt-8 w-full sm:w-auto">
            Send your requirements
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
        <div className="reveal lg:col-span-5">
          <div className="rotate-[1.5deg] rounded-[24px] border-2 border-ink bg-paper p-6 shadow-[6px_6px_0_var(--color-ink)] sm:p-8">
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-sky-soft">
              <Lightbulb className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-name">Not sure which material to pick?</h3>
            <p className="mt-2 text-body text-muted">
              Tell us about your work and our team will help you choose the right grade, size and quantity.
            </p>
            <a
              href={whatsappUrl(buildHelpMessage(siteConfig.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-6 w-full"
            >
              <WhatsAppIcon tone="ink" />
              Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="stripes" aria-hidden="true" />
    </section>
  );
}
