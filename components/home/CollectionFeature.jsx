"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  imageReveal,
  transitions,
  fadeUp,
  fadeOnly,
} from "@/lib/motion-variants";
import { products, categories } from "@/components/data/products";

// Top 3 categories shown on the home page
const styleCategories = categories.styleCategories.slice(0, 3);
const textureCategories = categories.textureCategories.slice(0, 3);

// TEMPORARY (until Phase 2 / lib/catalog.js): the catalogue's image paths
// don't exist in /public yet, so show existing editorial imagery per texture.
const placeholderModelImage = {
  "Straight Hair": "/images/models/Human Hair Model 1 - Straight Hair.png",
  "Body Wave": "/images/models/Human Hair Model 2 - Wavy Hair.png",
  "Deep Wave": "/images/models/Deep Waves Hair Model.png",
};
const fallbackModelImage = "/images/models/Human Hair Model 3 - Curly Hair.png";
const placeholderProductImage = "/images/products/Deep Curls Hair Product Design.png";

const EMPTY_MESSAGE =
  "We don't have a ready-made piece in this combination right now. Reach out and we'll help you find the right match.";

const linkClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase hover:opacity-70 transition-opacity duration-200";
const labelClass = "font-sans text-sm tracking-widest uppercase mb-6 font-medium";

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-100px" },
};

/* ---------------------------------------------------------
   Shared pieces (used by both layouts)
   --------------------------------------------------------- */

const CategoryList = ({ title, items, selected, onSelect, listClassName = "" }) => (
  <div>
    <h3 className={labelClass}>{title}</h3>
    <ul className={`space-y-4 ${listClassName}`}>
      {items.map((category) => (
        <li key={category}>
          <button
            type="button"
            onClick={() => onSelect(category)}
            aria-pressed={selected === category}
            className={`text-left font-light tracking-wide transition-all duration-200 cursor-pointer ${
              selected === category
                ? "underline underline-offset-4"
                : "text-charcoal/40 hover:text-charcoal/70"
            }`}
          >
            {category}
          </button>
        </li>
      ))}
    </ul>
  </div>
);

const FeatureImages = ({ view, frameClassName, imageSizes }) => (
  <>
    <AnimatePresence mode="wait">
      <motion.div
        key={`image-${view.key}`}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={imageReveal}
        transition={transitions.page}
        className={`relative overflow-hidden ${frameClassName}`}
      >
        <Image
          fill
          sizes={imageSizes}
          src={view.modelImage}
          alt={view.imageAlt}
          className="object-cover"
        />
      </motion.div>
    </AnimatePresence>

    {/* Product Image Overlay */}
    <AnimatePresence mode="wait">
      <motion.div
        key={`product-${view.key}`}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={fadeOnly}
        transition={transitions.subtle}
        className="absolute -bottom-8 -right-8 w-32 h-40 bg-card-bg backdrop-blur-sm p-4 flex items-center justify-center"
      >
        <Image
          fill
          sizes="128px"
          src={placeholderProductImage}
          alt={view.productAlt}
          className="object-contain"
        />
      </motion.div>
    </AnimatePresence>
  </>
);

const FeatureContent = ({ view }) => (
  <AnimatePresence mode="wait">
    <motion.div
      key={`content-${view.key}`}
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={fadeUp}
      transition={transitions.section}
      className="space-y-8"
    >
      <h3 className="font-serif text-4xl lg:text-5xl leading-tight tracking-wide">
        {view.style}
      </h3>

      {view.product && (
        <p className="font-sans text-sm tracking-widest uppercase font-medium">
          {view.product.name}
        </p>
      )}

      <p className="text-base lg:text-lg font-light leading-relaxed">
        {view.product ? view.product.description : EMPTY_MESSAGE}
      </p>

      <Link href={view.product ? "/products" : "/contact"} className={linkClass}>
        {view.product ? "( View the Collection )" : "( Contact Us )"}
      </Link>
    </motion.div>
  </AnimatePresence>
);

/* ---------------------------------------------------------
   Section
   --------------------------------------------------------- */

const CollectionFeature = () => {
  const [selectedStyle, setSelectedStyle] = useState(styleCategories[0]);
  const [selectedTexture, setSelectedTexture] = useState(textureCategories[0]);

  // Product that matches BOTH filters (may be undefined)
  const product = products.find(
    (p) =>
      p.styleCategory === selectedStyle && p.textureCategory === selectedTexture
  );

  const view = {
    key: `${selectedStyle}-${selectedTexture}`,
    style: selectedStyle,
    product,
    modelImage: placeholderModelImage[selectedTexture] ?? fallbackModelImage,
    imageAlt: product
      ? `Model wearing the ${product.name}`
      : `Model with ${selectedTexture.toLowerCase()} human hair`,
    productAlt: product
      ? `${product.name}, product detail`
      : "RUTH human hair, shown in its signature packaging",
  };

  const styleList = (props) => (
    <CategoryList
      title="Shop By Style"
      items={styleCategories}
      selected={selectedStyle}
      onSelect={setSelectedStyle}
      {...props}
    />
  );
  const textureList = (props) => (
    <CategoryList
      title="Shop By Texture"
      items={textureCategories}
      selected={selectedTexture}
      onSelect={setSelectedTexture}
      {...props}
    />
  );

  return (
    <section className="py-16 md:py-20 lg:py-24 overflow-x-clip">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          <motion.div
            {...reveal}
            variants={fadeUp}
            transition={transitions.section}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-6xl md:text-7xl leading-tight tracking-wide">
              THE RUTH
            </h2>
            <h2 className="font-serif text-6xl md:text-7xl leading-tight tracking-wide mb-8">
              COLLECTION
            </h2>
          </motion.div>

          <motion.div
            {...reveal}
            variants={fadeOnly}
            transition={transitions.subtle}
            className="mx-auto max-w-xl flex justify-around gap-8 mb-16"
          >
            {styleList()}
            {textureList()}
          </motion.div>

          <div className="mx-auto max-w-md space-y-16">
            <div className="relative">
              <FeatureImages
                view={view}
                frameClassName="aspect-5/7"
                imageSizes="(min-width: 768px) 448px, 100vw"
              />
            </div>
            <FeatureContent view={view} />
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <motion.div
            {...reveal}
            variants={fadeUp}
            transition={transitions.section}
            className="text-left ml-10 mb-12"
          >
            <h2 className="font-serif text-8xl leading-tight tracking-wide">
              THE RUTH
            </h2>
            <h2 className="font-serif text-8xl leading-tight tracking-wide ml-30">
              COLLECTION
            </h2>
          </motion.div>

          <motion.div
            {...reveal}
            variants={fadeOnly}
            transition={transitions.subtle}
            className="grid grid-cols-3 gap-16 mb-8"
          >
            {styleList({ listClassName: "ml-10" })}
            {textureList({ listClassName: "ml-10" })}

            {/* Our Material */}
            <div>
              <h3 className={labelClass}>Our Material</h3>
              <ul className="space-y-1 ml-10">
                <li className="font-light tracking-wide">Virgin Hair Collections</li>
                <li className="font-light tracking-wide">Raw Hair Bundles</li>
                <li className="font-light tracking-wide">Remy Hair Extensions</li>
              </ul>
              <Link href="/products" className={`${linkClass} mt-6`}>
                ( More )
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-16 items-center">
            <div className="relative ml-30 h-125 w-87.5">
              <FeatureImages view={view} frameClassName="h-125 w-87.5" imageSizes="350px" />
            </div>
            <FeatureContent view={view} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionFeature;
