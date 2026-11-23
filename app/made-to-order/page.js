import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import OrderForm from "@/components/order/OrderForm";
import { categories } from "@/lib/catalog";

export const metadata = {
  title: "Made to Order",
  description:
    "Request a made-to-order human hair piece from Ma Hair: tell us the texture, length and colour you'd like and we'll confirm it with you personally.",
};

const INTRO =
  "Each made-to-order piece is crafted with care, allowing for thoughtful construction and a more personal fit.";

const STEPS = [
  { title: "Tell us what you'd like", body: "Choose a category and describe the texture, length, colour and fit you have in mind." },
  { title: "We confirm it with you", body: "We reply personally on Telegram or WhatsApp to agree the details, price and timeline." },
  // PLACEHOLDER: pickup and delivery, pending the store's confirmation
  { title: "Crafted and ready", body: "Your piece is made for you, ready to collect from our Bole store or delivered across Addis Ababa." },
];

const PORTRAIT = {
  src: "/images/products/kinky-curly-glueless-wig-model-2.jpg",
  alt: "Portrait of a model with voluminous, natural kinky curly human hair",
};

const formCategories = categories.map(({ slug, name }) => ({ slug, name }));

const Steps = ({ desktop }) => (
  <ol className={desktop ? "space-y-u-28" : "space-y-6"}>
    {STEPS.map((step, i) => (
      <li key={step.title} className="flex gap-4 lg:gap-u-20">
        <span className={`font-sans font-light leading-none tabular-nums ${desktop ? "text-u-28 pt-u-2" : "text-2xl pt-0.5"}`}>
          {String(i + 1).padStart(2, "0")}
        </span>
        <div>
          <h2 className={`font-serif uppercase ${desktop ? "text-u-24" : "text-xl"}`}>{step.title}</h2>
          <p className={`mt-1 font-light leading-relaxed ${desktop ? "text-u-18" : "text-base"}`}>{step.body}</p>
        </div>
      </li>
    ))}
  </ol>
);

export default function MadeToOrderPage() {
  return (
    <div className="luxury-container pt-10 pb-20 lg:pt-u-55 lg:pb-u-98">
      <PageHeader title="Made to Order" subline={INTRO} />

      {/* The form renders once (unique input ids); only the side column
          has separate mobile and desktop blocks. Desktop: 489-unit image
          column, as on the product page, with the form filling the rest. */}
      <div className="mx-auto mt-12 max-w-xl lg:mt-u-98 lg:flex lg:max-w-none lg:items-start">
        {/* Mobile side column */}
        <Reveal className="lg:hidden mb-12">
          <Steps />
        </Reveal>

        {/* Desktop side column */}
        <Reveal className="hidden lg:block w-u-489 shrink-0 space-y-u-56">
          <div className="relative aspect-[489/672] overflow-hidden bg-card-bg">
            <Image fill sizes="(min-width: 1280px) 489px, 38vw" src={PORTRAIT.src} alt={PORTRAIT.alt} className="object-cover" />
          </div>
          <Steps desktop />
        </Reveal>

        <Reveal className="lg:ml-u-100 lg:min-w-0 lg:flex-1">
          <OrderForm mode="custom" categories={formCategories} />
        </Reveal>
      </div>
    </div>
  );
}
