import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import BioSection from "@/components/home/BioSection";
import MadeToOrderSection from "@/components/home/MadeToOrderSection";

export const metadata = {
  title: "About",
  description:
    "RUTH is a Winnipeg-based luxury human hair brand: meticulously sourced, ready-made pieces, ordered personally online.",
};

// PLACEHOLDER copy until Ruth provides her About story
const VALUES = [
  {
    title: "Sourced with care",
    body: "Every piece starts with carefully selected human hair, chosen for its softness, movement and longevity.",
  },
  {
    title: "Ready to wear",
    body: "Our units arrive already customised, so they feel effortless from the first day you wear them.",
  },
  {
    title: "Ordered personally",
    body: "There is no checkout. Every order is a conversation with RUTH, so each piece is right for you.",
  },
];

const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase hover:opacity-70 transition-opacity duration-200";

export default function AboutPage() {
  return (
    <>
      <div className="luxury-container pt-10 lg:pt-u-55">
        <PageHeader title="About" subline="The story behind RUTH, from Winnipeg, Canada." />
      </div>

      <BioSection showCta={false} />

      {/* Values */}
      <section className="py-16 md:py-20 lg:py-24">
        <div className="luxury-container">
          {/* Mobile Layout */}
          <div className="lg:hidden mx-auto max-w-xl space-y-10 text-center">
            {VALUES.map((v) => (
              <Reveal key={v.title}>
                <h2 className="font-serif text-[28px] leading-tight uppercase">{v.title}</h2>
                <p className="mt-3 text-base font-light leading-relaxed">{v.body}</p>
              </Reveal>
            ))}
            <Reveal variant="fadeOnly">
              <Link href="/products" className={ctaClass}>
                ( View the Collection )
              </Link>
            </Reveal>
          </div>

          {/* Desktop Layout — same 3-column grid as the product tiles */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 gap-x-u-76 text-center">
              {VALUES.map((v) => (
                <Reveal key={v.title}>
                  <h2 className="font-serif text-u-37 leading-tight uppercase">{v.title}</h2>
                  <p className="mt-u-16 text-u-20 font-light leading-relaxed">{v.body}</p>
                </Reveal>
              ))}
            </div>
            <Reveal variant="fadeOnly" className="mt-u-56 text-center">
              <Link href="/products" className={ctaClass}>
                ( View the Collection )
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <MadeToOrderSection />
    </>
  );
}
