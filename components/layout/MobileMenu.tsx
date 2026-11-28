"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { CategoryColor } from "@/types/catalog";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CATEGORY_COLORS } from "@/lib/colors";
import { routes } from "@/lib/routes";
import { useRequirements } from "@/lib/requirements-store";
import { NAV_ITEMS, isCurrent } from "./nav-items";

interface MobileMenuProps {
  categories: { name: string; href: string; color: CategoryColor }[];
  addressLines: string[];
  hours: { label: string; value: string }[];
  phone: string;
  phoneHref: string;
  whatsappHref: string;
}

/** Full-screen menu below 1024px. Closes on any link tap, on Escape and on navigation. */
export function MobileMenu({ categories, addressLines, hours, phone, phoneHref, whatsappHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const pathname = usePathname();
  const count = useRequirements().length;
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close after a client-side navigation (state derived from the path it was opened on).
  const isOpen = open && openedOn === pathname;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      // Keep keyboard focus inside the menu.
      if (event.key === "Tab" && panelRef.current) {
        const focusable = [...panelRef.current.querySelectorAll<HTMLElement>("a, button")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if ((event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
          event.preventDefault();
          buttonRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const toggle = () => {
    setOpenedOn(pathname);
    setOpen((value) => !(value && openedOn === pathname));
  };
  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className={`flex size-11 items-center justify-center rounded-full border-2 border-ink lg:hidden ${isOpen ? "bg-sun" : "bg-paper"}`}
      >
        {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!isOpen}
        className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-ground lg:hidden"
        style={{ top: "var(--nav)" }}
      >
        <nav aria-label="Menu" className="wrap pt-4 pb-12">
          <ul className="grid gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className="font-display flex h-14 items-center justify-between rounded-2xl border-2 border-ink bg-paper px-5 text-[20px] font-extrabold aria-[current=page]:bg-sun"
                >
                  {item.label}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={routes.requirements}
                onClick={close}
                className="font-display flex h-14 items-center justify-between rounded-2xl border-2 border-ink bg-tangerine px-5 text-[20px] font-extrabold"
              >
                My requirements
                <span className="rounded-full border-2 border-ink bg-paper px-2.5 text-small font-bold tabular">
                  {count === 1 ? "1 product" : `${count} products`}
                </span>
              </Link>
            </li>
          </ul>

          <p className="mt-8 mb-3 text-small font-bold text-muted">Product categories</p>
          <ul className="grid grid-cols-2 gap-2">
            {categories.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  onClick={close}
                  className="flex min-h-12 items-center gap-2.5 rounded-xl px-3 py-2 font-bold leading-snug"
                  style={{ background: CATEGORY_COLORS[category.color].soft, color: CATEGORY_COLORS[category.color].ink }}
                >
                  <span
                    className="size-3 shrink-0 rounded-full border-2 border-ink"
                    style={{ background: CATEGORY_COLORS[category.color].bold }}
                    aria-hidden="true"
                  />
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
              <WhatsAppIcon tone="ink" />
              Chat with us on WhatsApp
            </a>
            <a href={phoneHref} className="btn btn-secondary w-full">
              <Phone className="size-4" aria-hidden="true" />
              Call {phone}
            </a>
          </div>

          <div className="mt-8 grid gap-1 rounded-2xl bg-sun-soft p-5 text-body">
            {addressLines.map((line) => (
              <p key={line} className="font-bold">
                {line}
              </p>
            ))}
            <dl className="mt-3 grid gap-1">
              {hours.map((row) => (
                <div key={row.label} className="flex justify-between gap-4">
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="tabular font-bold">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </nav>
      </div>
    </>
  );
}
