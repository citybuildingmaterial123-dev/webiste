import Link from "next/link";
import { ArrowRight, ClipboardList, MessageSquareText, Search, Send } from "lucide-react";
import { routes } from "@/lib/routes";

const STEPS = [
  {
    icon: Search,
    color: "bg-sun",
    title: "Choose your products",
    text: "Browse by category, or search by name, size or brand.",
  },
  {
    icon: ClipboardList,
    color: "bg-sky-soft",
    title: "Add quantities",
    text: "Add each product to your list with the quantity, unit and any notes.",
  },
  {
    icon: Send,
    color: "bg-leaf-soft",
    title: "Send it on WhatsApp",
    text: "Enter your name, phone and site location. WhatsApp opens with the full list.",
  },
  {
    icon: MessageSquareText,
    color: "bg-berry-soft",
    title: "Get prices and availability",
    text: "Our team replies with a quotation and helps you adjust grades or quantities.",
  },
];

export function QuoteSteps() {
  return (
    <section aria-labelledby="steps-title" className="section-pad border-y-2 border-ink bg-sky-soft">
      <div className="wrap">
        <div className="reveal grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="sticker">Easy as 1, 2, 3, 4</p>
            <h2 id="steps-title" className="mt-4 text-h2">
              How to get a quotation
            </h2>
          </div>
          <p className="max-w-[44ch] text-lead text-muted lg:col-span-5">
            No account and no online payment. You send us a list and we reply with prices.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, color, title, text }, index) => (
            <li
              key={title}
              className={`reveal relative rounded-[22px] border-2 border-ink bg-paper p-6 pt-9 shadow-[4px_4px_0_var(--color-ink)] ${
                index % 2 ? "lg:rotate-[1deg]" : "lg:-rotate-[1deg]"
              }`}
            >
              <span
                className="font-display absolute -top-5 left-6 flex size-11 items-center justify-center rounded-full border-2 border-ink bg-ink text-[20px] font-extrabold text-sun"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <span className={`flex size-12 items-center justify-center rounded-2xl border-2 border-ink ${color}`}>
                <Icon className="size-6" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-name">
                <span className="sr-only">Step {index + 1}: </span>
                {title}
              </h3>
              <p className="mt-2 text-body text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-12 flex justify-center">
          <Link href={routes.products} className="btn btn-primary">
            Start with the catalogue
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
