"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  fadeUp,
  imageHover,
  staggerContainer,
  transitions,
} from "@/lib/motion-variants";

const PAGE_SIZE = 9;

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-100px" },
};

/**
 * One tile: image, serif title, underlined text link.
 * `item` = { key, href, name, image, alt }
 */
const Tile = ({ item, linkLabel, sizes, titleClass, linkClass }) => (
  // flex column so the link sits at the bottom when a row mixes 1- and 2-line titles
  <motion.li
    variants={fadeUp}
    transition={transitions.section}
    className="flex flex-col text-center"
  >
    <Link href={item.href} tabIndex={-1} aria-hidden="true" className="block">
      <div className="relative aspect-[343/400] overflow-hidden bg-card-bg">
        <motion.div {...imageHover} className="absolute inset-0">
          <Image fill sizes={sizes} src={item.image} alt={item.alt} className="object-cover" />
        </motion.div>
      </div>
    </Link>
    <h2 className={titleClass}>{item.name}</h2>
    <div className="mt-auto">
      <Link href={item.href} className={linkClass} aria-label={`${linkLabel} ${item.name}`}>
        {linkLabel}
      </Link>
    </div>
  </motion.li>
);

// All tile titles share one size: 37 design units (the designs use 40, which
// let "TAPE-IN EXTENSIONS" spill past its 343-unit column). Category names fit
// one line; product names are longer, so they wrap onto balanced lines.
const TITLE_WRAP = {
  nowrap: "whitespace-nowrap",
  balance: "text-balance",
};

/**
 * Category / product grid shared by /products and /products/[category].
 * Shows 9 tiles at a time; ( MORE ) reveals the next 9 and is hidden
 * once everything is visible.
 */
const TileGrid = ({ items, linkLabel, titleWrap = "balance", desktopGridClass = "" }) => {
  const wrapClass = TITLE_WRAP[titleWrap];
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visible = items.slice(0, visibleCount);
  const hasMore = visibleCount < items.length;

  const moreButton = hasMore ? (
    <div className="text-center">
      <button
        type="button"
        onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
        className="font-serif uppercase hover:opacity-70 transition-opacity duration-200"
      >
        ( More )
      </button>
    </div>
  ) : null;

  return (
    <>
      {/* Mobile Layout — single column */}
      <div className="lg:hidden mx-auto max-w-xl">
        <motion.ul {...reveal} variants={staggerContainer} className="space-y-14">
          {visible.map((item) => (
            <Tile
              key={item.key}
              item={item}
              linkLabel={linkLabel}
              sizes="(min-width: 640px) 576px, 100vw"
              titleClass={`mt-5 font-serif text-u-28 leading-[1.15] uppercase text-balance`}
              linkClass="mt-4 inline-block text-lg font-light uppercase text-stone underline decoration-1 underline-offset-[6px] hover:opacity-70 transition-opacity duration-200"
            />
          ))}
        </motion.ul>
        {moreButton && <div className="mt-14 [&_button]:text-3xl">{moreButton}</div>}
      </div>

      {/* Desktop Layout — 3 columns, 343px images, 76px gutters at 1280 */}
      {/* Bottom spacing: with ( MORE ) 92px above it + 54px below (design);
          without it, the 98px row gap */}
      <div className={`hidden lg:block ${hasMore ? "pb-u-54" : "pb-u-98"}`}>
        <motion.ul
          {...reveal}
          variants={staggerContainer}
          className={`grid grid-cols-3 gap-x-u-76 ${desktopGridClass}`}
        >
          {visible.map((item) => (
            <Tile
              key={item.key}
              item={item}
              linkLabel={linkLabel}
              sizes="(min-width: 1280px) 343px, 30vw"
              titleClass={`mt-u-21 font-serif text-u-37 leading-[1.15] uppercase ${wrapClass}`}
              linkClass="mt-u-16 inline-block text-u-26 leading-none font-light uppercase text-stone underline decoration-1 underline-offset-[7px] hover:opacity-70 transition-opacity duration-200"
            />
          ))}
        </motion.ul>
        {moreButton && <div className="mt-u-92 [&_button]:text-u-38">{moreButton}</div>}
      </div>
    </>
  );
};

export default TileGrid;
