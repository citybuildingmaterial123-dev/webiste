import { Award, BadgeCheck, Boxes, HardHat, Headset, MessageSquareText } from "lucide-react";

const POINTS = [
  {
    icon: Boxes,
    color: "bg-sun",
    title: "Wide range under one roof",
    text: "Hardware, electricals, plywood, roofing, steel, pipes, cladding and doors from one counter.",
  },
  {
    icon: BadgeCheck,
    color: "bg-leaf-soft",
    title: "Quality products",
    text: "Grades, sizes and specifications stated clearly, so you get the material your work needs.",
  },
  {
    icon: Award,
    color: "bg-grape-soft",
    title: "Trusted brands",
    text: "Brands that contractors, carpenters and fabricators already know and ask for by name.",
  },
  {
    icon: HardHat,
    color: "bg-[#ffe1d5]",
    title: "Expert assistance",
    text: "Help with choosing the right grade, thickness and quantity for your project.",
  },
  {
    icon: MessageSquareText,
    color: "bg-sky-soft",
    title: "Easy quotations",
    text: "Send your list on WhatsApp and get prices and availability before you visit.",
  },
  {
    icon: Headset,
    color: "bg-berry-soft",
    title: "Reliable support",
    text: "One friendly team to talk to before, during and after your purchase.",
  },
];

export function TrustSection() {
  return (
    <section aria-labelledby="trust-title" className="section-pad">
      <div className="wrap">
        <div className="reveal max-w-[720px]">
          <p className="sticker bg-leaf-soft">Homeowners, contractors, builders, architects and fabricators</p>
          <h2 id="trust-title" className="mt-4 text-h2">
            Why choose us
          </h2>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map(({ icon: Icon, color, title, text }) => (
            <li
              key={title}
              className="reveal rounded-[22px] border-2 border-ink bg-paper p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className={`flex size-14 items-center justify-center rounded-[18px] border-2 border-ink ${color}`}>
                <Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-name">{title}</h3>
              <p className="mt-2 text-body text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
