"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "@phosphor-icons/react";
import { fadeOnly, fadeUp, imageHover, transitions } from "@/lib/motion-variants";
import { policies } from "@/lib/business";
import { categoryPath } from "@/lib/catalog";

/* ---------------------------------------------------------
   Option groups, in display order. Chip sizing per group is
   taken from design/product-details.png (desktop).
   --------------------------------------------------------- */

const OPTION_GROUPS = [
  { key: "length", label: "Length", desktop: "flex gap-u-10", chip: "w-u-69" },
  { key: "density", label: "Density", desktop: "grid grid-cols-4 gap-u-10", chip: "w-full" },
  { key: "color", label: "Color" },
  { key: "capSize", label: "Cap Size", desktop: "flex gap-u-10", chip: "flex-auto px-u-38" },
];

const optionValue = (option) => (typeof option === "string" ? option : option.name);

const formatPrice = (price) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(price);

const chipBase =
  "flex items-center justify-center rounded-[5px] border transition-colors duration-200 cursor-pointer";
const chipState = (selected) =>
  selected
    ? "bg-charcoal border-charcoal text-ivory"
    : "bg-ivory border-line text-charcoal hover:border-charcoal/40";

/* ---------------------------------------------------------
   Pieces
   --------------------------------------------------------- */

const Breadcrumb = ({ category, product, className = "" }) => (
  <nav aria-label="Breadcrumb" className={className}>
    <ol className="flex flex-wrap items-baseline gap-x-u-17 gap-y-1 font-serif uppercase">
      <li>
        <Link href="/products" className="hover:opacity-70 transition-opacity duration-200">
          Products
        </Link>{" "}
        /
      </li>
      <li>
        <Link
          href={categoryPath(category.slug)}
          className="hover:opacity-70 transition-opacity duration-200"
        >
          {category.name}
        </Link>{" "}
        /
      </li>
      <li aria-current="page">{product.name}</li>
    </ol>
  </nav>
);

const OptionGroup = ({ group, options, selected, onSelect, variant }) => {
  const isDesktop = variant === "desktop";
  const labelClass = isDesktop
    ? "font-serif text-u-41 leading-none"
    : "font-serif text-u-28 leading-none";
  const chipText = isDesktop ? "h-u-45 text-u-24 font-light" : "h-11 px-4 text-base font-light";

  if (group.key === "color") {
    return (
      <fieldset>
        <legend className={labelClass}>{group.label}</legend>
        <div className={isDesktop ? "mt-u-17 space-y-u-10" : "mt-4 space-y-2"}>
          {options.map((option, i) => {
            const isSelected = selected === option.name;
            return (
              <div key={option.name} className="flex items-center gap-u-10">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelect(option.name)}
                  className={`${chipBase} ${chipState(isSelected)} ${chipText} ${
                    isDesktop ? "px-u-36" : ""
                  }`}
                >
                  {option.name}
                </button>
                <span
                  aria-hidden="true"
                  className={`rounded-[5px] ${isDesktop ? "h-u-45 w-u-51" : "h-11 w-11"}`}
                  style={{ backgroundColor: option.hex }}
                />
                {i < options.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`font-serif uppercase ${isDesktop ? "ml-u-1 text-u-22" : "text-base"}`}
                  >
                    or
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </fieldset>
    );
  }

  return (
    <fieldset>
      <legend className={labelClass}>{group.label}</legend>
      <div className={isDesktop ? `mt-u-17 ${group.desktop}` : "mt-4 flex flex-wrap gap-2"}>
        {options.map((option) => {
          const value = optionValue(option);
          const isSelected = selected === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(value)}
              className={`${chipBase} ${chipState(isSelected)} ${chipText} ${
                isDesktop ? group.chip : ""
              }`}
            >
              {value}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};

const AccordionItem = ({ title, items, variant }) => {
  const [open, setOpen] = useState(false);
  const isDesktop = variant === "desktop";
  const Icon = open ? Minus : Plus;
  return (
    <div className="border-y border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between text-left uppercase ${
          isDesktop ? "h-u-63 pl-u-15 pr-u-13 text-u-25" : "h-14 px-3 text-lg"
        }`}
      >
        {title}
        {/* size 25 → 18px glyph, matching the design */}
        <Icon size={isDesktop ? 25 : 22} weight="thin" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={fadeOnly}
            transition={transitions.subtle}
            className={`list-disc space-y-2 pb-6 pl-10 pr-4 font-light ${
              isDesktop ? "text-lg" : "text-base"
            }`}
          >
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ---------------------------------------------------------
   Product detail
   --------------------------------------------------------- */

const ProductDetail = ({ product, category }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [selection, setSelection] = useState(product.defaults);
  const carouselRef = useRef(null);

  const groups = OPTION_GROUPS.filter((g) => product.options[g.key]);
  const select = (key) => (value) => setSelection((s) => ({ ...s, [key]: value }));

  const accordions = [
    { title: "Product Details", items: product.details },
    { title: "Shipping", items: policies.shipping },
    { title: "Care", items: policies.care },
  ];

  const imageAlt = (i) =>
    i === 0 ? `Model wearing the ${product.name}` : `${product.name}, view ${i + 1}`;

  const scrollToSlide = (i) => {
    const el = carouselRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  const onCarouselScroll = () => {
    const el = carouselRef.current;
    if (el) setActiveImage(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Phase 4 wires this button to the order sheet
  const contactButton = (className) => (
    <button
      type="button"
      className={`w-full rounded-[3px] border border-sand-line bg-sand font-serif uppercase hover:opacity-80 transition-opacity duration-200 ${className}`}
    >
      Contact for Order
    </button>
  );

  const info = (variant) => {
    const isDesktop = variant === "desktop";
    return (
      <>
        <h1
          className={
            isDesktop
              ? "max-w-u-420 font-serif text-u-64 leading-u-70"
              : "font-serif text-u-40 leading-[1.1]"
          }
        >
          {product.name}
        </h1>

        {product.price !== null && (
          <p className={isDesktop ? "mt-4 text-u-22" : "mt-3 text-lg"}>
            {formatPrice(product.price)}
          </p>
        )}

        <p
          className={
            isDesktop
              ? "mt-u-39 max-w-u-430 text-u-24 leading-u-35 font-light"
              : "mt-5 text-base leading-relaxed font-light"
          }
        >
          {product.description}
        </p>

        <div className={isDesktop ? "mt-u-30 space-y-u-39" : "mt-8 space-y-7"}>
          {groups.map((group) => (
            <OptionGroup
              key={group.key}
              group={group}
              options={product.options[group.key]}
              selected={selection[group.key]}
              onSelect={select(group.key)}
              variant={variant}
            />
          ))}
        </div>

        {contactButton(isDesktop ? "mt-u-38 h-u-65 text-u-30" : "mt-8 h-14 text-2xl")}

        <div className={isDesktop ? "mt-u-38" : "mt-8"}>
          {accordions.map((a) => (
            <AccordionItem key={a.title} title={a.title} items={a.items} variant={variant} />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="luxury-container pt-6 pb-20 lg:pt-u-56 lg:pb-u-46">
      {/* Mobile Layout */}
      <div className="lg:hidden mx-auto max-w-xl">
        <Breadcrumb category={category} product={product} className="text-sm" />

        {/* Swipe carousel */}
        <div className="mt-5 -mx-6 sm:mx-0">
          <div
            ref={carouselRef}
            onScroll={onCarouselScroll}
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label={`${product.name} images`}
          >
            {product.images.map((src, i) => (
              <div key={`${src}-${i}`} className="relative aspect-[489/672] w-full shrink-0 snap-center bg-card-bg">
                <Image
                  fill
                  priority={i === 0}
                  sizes="(min-width: 640px) 576px, 100vw"
                  src={src}
                  alt={imageAlt(i)}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex justify-center gap-3">
              {product.images.map((src, i) => (
                <button
                  key={`dot-${src}-${i}`}
                  type="button"
                  onClick={() => scrollToSlide(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={activeImage === i}
                  className={`h-2 w-2 rounded-full border border-charcoal transition-colors duration-200 ${
                    activeImage === i ? "bg-charcoal" : "bg-transparent"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={transitions.section}
          className="mt-8"
        >
          {info("mobile")}
        </motion.div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <Breadcrumb category={category} product={product} className="text-u-21 leading-none" />

        <div className="mt-u-52 flex items-start">
          {/* Thumbnail rail */}
          <div className="flex w-u-135 shrink-0 flex-col gap-u-30">
            {product.images.map((src, i) => (
              <button
                key={`thumb-${src}-${i}`}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={activeImage === i}
                className="relative h-u-158 w-u-135 overflow-hidden bg-card-bg"
              >
                <Image fill sizes="135px" src={src} alt="" className="object-cover" />
              </button>
            ))}
          </div>

          {/* Main image with crossfade */}
          <div className="relative ml-u-30 h-u-672 w-u-489 shrink-0 overflow-hidden bg-card-bg">
            <AnimatePresence initial={false}>
              <motion.div
                key={activeImage}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={fadeOnly}
                transition={transitions.page}
                className="absolute inset-0"
              >
                <motion.div {...imageHover} className="absolute inset-0">
                  <Image
                    fill
                    priority={activeImage === 0}
                    sizes="489px"
                    src={product.images[activeImage]}
                    alt={imageAlt(activeImage)}
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Info column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={transitions.section}
            className="ml-u-57 w-u-451 shrink-0"
          >
            {info("desktop")}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
