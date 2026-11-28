import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { OpenStatus } from "@/components/layout/OpenStatus";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { addressLines, formatHours, mapsUrl, phoneHref, whatsappUrl } from "@/lib/business";

/** Address, hours and contact as three colourful cards. */
export function VisitSection({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const lines = addressLines();

  return (
    <section id="visit" aria-labelledby="visit-title" className={headingLevel === 1 ? "page-pad" : "section-pad pt-0 lg:pt-0"}>
      <div className="wrap">
        <div className="reveal">
          <p className="sticker bg-[#ffe1d5]">Come and see the range</p>
          <Heading id="visit-title" className={`mt-4 ${headingLevel === 1 ? "text-h1" : "text-h2"}`}>
            Visit the store
          </Heading>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="reveal flex flex-col rounded-[24px] border-2 border-ink bg-sun-soft p-6 sm:p-7">
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-sun">
              <MapPin className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-small font-bold text-muted">Address</h3>
            <address className="font-display mt-1 text-[24px] leading-tight font-extrabold not-italic">
              {lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-auto pt-6">
              <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                Get directions
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reveal rounded-[24px] border-2 border-ink bg-sky-soft p-6 sm:p-7">
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-paper">
              <Clock className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-small font-bold text-muted">Opening hours</h3>
            <dl className="mt-2 grid gap-2 text-body">
              {siteConfig.hours.map((rule) => (
                <div key={rule.label} className="flex justify-between gap-4 border-b-2 border-dashed border-ink/20 pb-2">
                  <dt className="font-semibold">{rule.label}</dt>
                  <dd className="tabular font-bold">{formatHours(rule)}</dd>
                </div>
              ))}
            </dl>
            <OpenStatus className="mt-5 text-small" />
          </div>

          <div className="reveal flex flex-col rounded-[24px] border-2 border-ink bg-leaf-soft p-6 sm:p-7">
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-ink bg-paper">
              <Phone className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-small font-bold text-muted">Talk to our team</h3>
            <p className="mt-1">
              <a href={phoneHref()} className="link font-display text-[24px] font-extrabold tabular">
                {siteConfig.contact.phone}
              </a>
            </p>
            {siteConfig.contact.email && (
              <p className="mt-1">
                <a href={`mailto:${siteConfig.contact.email}`} className="link">
                  {siteConfig.contact.email}
                </a>
              </p>
            )}
            <div className="mt-auto pt-6">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
                <WhatsAppIcon tone="ink" className="size-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
