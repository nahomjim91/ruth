import Image from "next/image";
import Link from "next/link";
import Reveal, { RevealItem } from "@/components/ui/Reveal";
import SansDigits from "@/components/ui/SansDigits";
import { business } from "@/lib/business";
import { categories } from "@/lib/catalog";

export const metadata = {
  title: "About",
  description:
    "RUTH was founded by Ruth Michael, an Eritrean actress and model based in Winnipeg, Canada: human hair, carefully chosen and customised, ready to wear from the first day.",
};

/* ---------------------------------------------------------
   Content
   --------------------------------------------------------- */

// PLACEHOLDER: founder copy, pending Ruth's approval
const FOUNDER = {
  eyebrow: "The Founder",
  name: "Ruth Michael",
  roles: "Actress · Model · Founder",
  bio: "RUTH was founded by Ruth Michael, an Eritrean actress and model based in Winnipeg, Canada. Known to her community online for the hair she wears on camera, she started RUTH to offer that same quality to every woman: human hair, carefully chosen and customised, ready to wear from the first day.",
};

const QUOTE = "Hair that adapts to you — never the other way around.";

// PLACEHOLDER: follower counts, pending Ruth's approval
const STATS = [
  { value: "70K+", label: "Instagram community" },
  { value: "55K+", label: "TikTok community" },
  { value: String(categories.length), label: "Collections" },
  { value: "1:1", label: "Every order personal" },
];

const STANDARDS = [
  {
    title: "Sourced With Care",
    body: "Every piece starts with carefully selected human hair, chosen for its softness, movement and longevity.",
  },
  {
    title: "Ready To Wear",
    body: "Our units arrive already customised, so they feel effortless from the first day you wear them.",
  },
  {
    title: "Ordered Personally",
    body: "There is no checkout. Every order is a conversation with RUTH, so each piece is right for you.",
  },
];

// PLACEHOLDER images: swap for Ruth's own photos when they arrive
const PORTRAIT = {
  src: "/images/products/body-wave-lace-front-wig-model-2.jpg",
  alt: "Portrait of a model with long, soft body wave human hair",
};
const MOSAIC = [
  { src: "/images/products/water-wave-closure-wig-model-2.jpg", alt: "Model smiling, wearing water wave human hair" },
  { src: "/images/products/straight-full-lace-wig-model-2.jpg", alt: "Model wearing a sleek straight human hair unit" },
  { src: "/images/products/loose-wave-glueless-wig-model-2.jpg", alt: "Model wearing soft, loose wave human hair" },
];

/* ---------------------------------------------------------
   Shared styles
   --------------------------------------------------------- */

const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase hover:opacity-70 transition-opacity duration-200";
const eyebrowClass = "font-sans font-medium uppercase tracking-[0.3em]";

const instagramLink = (
  <a
    href={business.socials.instagram}
    target="_blank"
    rel="noopener noreferrer"
    className={ctaClass}
  >
    ( Follow on Instagram )
  </a>
);

const collectionLink = (
  <Link href="/products" className={ctaClass}>
    ( View the Collection )
  </Link>
);

const madeToOrderLink = (
  <Link href="/made-to-order" className={ctaClass}>
    ( Made to Order )
  </Link>
);

// Image in a sized frame; the frame sets the shape
const Photo = ({ src, alt, sizes, className = "", priority = false }) => (
  <Reveal variant="imageReveal" className={`relative overflow-hidden bg-card-bg ${className}`}>
    <Image fill priority={priority} sizes={sizes} src={src} alt={alt} className="object-cover" />
  </Reveal>
);

/* ---------------------------------------------------------
   Mobile
   --------------------------------------------------------- */

const MobileAbout = () => (
  <div className="lg:hidden luxury-container">
    <div className="mx-auto max-w-xl">
      {/* 1. Founder intro */}
      <section className="pt-6">
        <Photo
          src={PORTRAIT.src}
          alt={PORTRAIT.alt}
          sizes="(min-width: 640px) 576px, 100vw"
          className="aspect-[4/5]"
          priority
        />
        <Reveal variant="stagger" className="mt-10">
          <RevealItem as="p" className={`${eyebrowClass} text-xs`}>
            {FOUNDER.eyebrow}
          </RevealItem>
          <RevealItem as="h1" className="mt-4 font-serif text-5xl leading-tight">
            <SansDigits>{FOUNDER.name}</SansDigits>
          </RevealItem>
          <RevealItem as="p" className="mt-2 text-sm font-light tracking-wide text-stone">
            {FOUNDER.roles}
          </RevealItem>
          <RevealItem as="p" className="mt-6 text-base font-light leading-relaxed">
            {FOUNDER.bio}
          </RevealItem>
        </Reveal>
      </section>

      {/* 2. Pull quote */}
      <section className="pt-20 pb-20">
        <Reveal as="blockquote" className="border-y border-line py-10 text-center">
          <p className="font-serif text-3xl leading-snug">
            <SansDigits>{QUOTE}</SansDigits>
          </p>
        </Reveal>
      </section>

      {/* 3. Numbers strip — 2×2 */}
      <section>
        <Reveal variant="stagger" as="dl" className="grid grid-cols-2">
          {STATS.map((stat, i) => (
            <RevealItem
              key={stat.label}
              className={`flex flex-col-reverse justify-end items-center px-3 py-7 text-center ${
                i % 2 === 0 ? "border-r border-line" : ""
              } ${i < 2 ? "border-b border-line" : ""}`}
            >
              <dt className="mt-2 text-[11px] leading-snug tracking-[0.15em] uppercase">{stat.label}</dt>
              <dd className="font-sans text-5xl font-light leading-none">{stat.value}</dd>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* 4. Our Standard */}
      <section className="pt-20">
        <Reveal as="h2" className="font-serif text-5xl leading-tight">
          Our Standard
        </Reveal>
        <Reveal variant="stagger" as="ol" className="mt-8 border-b border-line">
          {STANDARDS.map((item, i) => (
            <RevealItem as="li" key={item.title} className="flex gap-5 border-t border-line py-7">
              <span className="w-10 shrink-0 font-sans text-3xl font-light leading-none tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-serif text-2xl leading-tight">
                  <SansDigits>{item.title}</SansDigits>
                </h3>
                <p className="mt-2 text-base font-light leading-relaxed">{item.body}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* 5. Worn by Ruth */}
      <section className="pt-20">
        <Reveal as="h2" className="text-center font-serif text-5xl leading-tight">
          Worn by Ruth
        </Reveal>
        <div className="mt-8 grid h-[440px] grid-cols-[1.2fr_1fr] grid-rows-2 gap-3">
          <Photo src={MOSAIC[0].src} alt={MOSAIC[0].alt} sizes="55vw" className="row-span-2" />
          <Photo src={MOSAIC[1].src} alt={MOSAIC[1].alt} sizes="45vw" />
          <Photo src={MOSAIC[2].src} alt={MOSAIC[2].alt} sizes="45vw" />
        </div>
        <Reveal variant="fadeOnly" className="mt-8 text-center">
          {instagramLink}
        </Reveal>
      </section>

      {/* 6. Closing CTA */}
      <section className="pt-24 pb-24 text-center">
        <Reveal variant="stagger">
          <RevealItem as="h2" className="font-serif text-5xl leading-tight">
            Find Your Piece
          </RevealItem>
          <RevealItem className="mt-8 flex flex-col items-center gap-5">
            {collectionLink}
            {madeToOrderLink}
          </RevealItem>
        </Reveal>
      </section>
    </div>
  </div>
);

/* ---------------------------------------------------------
   Desktop — design units (--u), exact at 1280, proportional
   down to 1024. Content width at 1280 is 1180 units.
   --------------------------------------------------------- */

const DesktopAbout = () => (
  <div className="hidden lg:block luxury-container">
    {/* 1. Founder intro: 45% portrait, text vertically centred */}
    <section className="flex items-center pt-u-56">
      <Photo
        src={PORTRAIT.src}
        alt={PORTRAIT.alt}
        sizes="(min-width: 1280px) 531px, 45vw"
        className="aspect-[489/672] w-[45%] shrink-0"
        priority
      />
      <Reveal variant="stagger" className="pl-u-100">
        <RevealItem as="p" className={`${eyebrowClass} text-u-14`}>
          {FOUNDER.eyebrow}
        </RevealItem>
        <RevealItem as="h1" className="mt-u-24 font-serif text-u-93 leading-none">
          <SansDigits>{FOUNDER.name}</SansDigits>
        </RevealItem>
        <RevealItem as="p" className="mt-u-20 text-u-18 font-light tracking-wide text-stone">
          {FOUNDER.roles}
        </RevealItem>
        <RevealItem as="p" className="mt-u-39 max-w-u-480 text-u-22 leading-u-35 font-light">
          {FOUNDER.bio}
        </RevealItem>
      </Reveal>
    </section>

    {/* 2. Pull quote between two hairlines */}
    <section className="pt-u-140 pb-u-140">
      <Reveal as="blockquote" className="border-y border-line pt-u-70 pb-u-70 text-center">
        <p className="mx-auto max-w-u-900 font-serif text-u-56 leading-u-70">
          <SansDigits>{QUOTE}</SansDigits>
        </p>
      </Reveal>
    </section>

    {/* 3. Numbers strip — four columns, hairline dividers */}
    <section>
      <Reveal variant="stagger" as="dl" className="grid grid-cols-4 divide-x divide-line">
        {STATS.map((stat) => (
          <RevealItem
            key={stat.label}
            className="flex flex-col-reverse justify-end items-center pt-u-20 pb-u-20 text-center"
          >
            <dt className="mt-u-16 text-u-14 tracking-[0.25em] uppercase">{stat.label}</dt>
            <dd className="font-sans text-u-72 font-light leading-none">{stat.value}</dd>
          </RevealItem>
        ))}
      </Reveal>
    </section>

    {/* 4. Our Standard — heading sticks below the 106px header */}
    <section className="grid grid-cols-[1fr_1.45fr] gap-x-u-76 pt-u-140">
      <div>
        <Reveal as="h2" className="sticky top-[154px] font-serif text-u-80 leading-none">
          Our Standard
        </Reveal>
      </div>
      <Reveal variant="stagger" as="ol" className="border-b border-line">
        {STANDARDS.map((item, i) => (
          <RevealItem
            as="li"
            key={item.title}
            className="flex gap-u-40 border-t border-line pt-u-48 pb-u-48"
          >
            <span className="w-u-90 shrink-0 font-sans text-u-56 font-light leading-none tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-u-4">
              <h3 className="font-serif text-u-37 leading-none">
                <SansDigits>{item.title}</SansDigits>
              </h3>
              <p className="mt-u-16 max-w-u-480 text-u-20 leading-u-32 font-light">{item.body}</p>
            </div>
          </RevealItem>
        ))}
      </Reveal>
    </section>

    {/* 5. Worn by Ruth — tall image left, two stacked right */}
    <section className="pt-u-140">
      <Reveal as="h2" className="text-center font-serif text-u-80 leading-none">
        Worn by Ruth
      </Reveal>
      <div className="mt-u-70 grid h-u-760 grid-cols-[1.3fr_1fr] grid-rows-2 gap-u-30">
        <Photo
          src={MOSAIC[0].src}
          alt={MOSAIC[0].alt}
          sizes="(min-width: 1280px) 650px, 50vw"
          className="row-span-2"
        />
        <Photo src={MOSAIC[1].src} alt={MOSAIC[1].alt} sizes="(min-width: 1280px) 500px, 40vw" />
        <Photo src={MOSAIC[2].src} alt={MOSAIC[2].alt} sizes="(min-width: 1280px) 500px, 40vw" />
      </div>
      <Reveal variant="fadeOnly" className="mt-u-56 text-center">
        {instagramLink}
      </Reveal>
    </section>

    {/* 6. Closing CTA */}
    <section className="pt-u-140 pb-u-140 text-center">
      <Reveal variant="stagger">
        <RevealItem as="h2" className="font-serif text-u-80 leading-none">
          Find Your Piece
        </RevealItem>
        <RevealItem className="mt-u-48 flex items-center justify-center gap-u-60">
          {collectionLink}
          {madeToOrderLink}
        </RevealItem>
      </Reveal>
    </section>
  </div>
);

export default function AboutPage() {
  return (
    <>
      <MobileAbout />
      <DesktopAbout />
    </>
  );
}
