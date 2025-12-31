import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  imageReveal,
  transitions,
  fadeUp,
  fadeOnly,
} from "@/lib/motion-variants";
import Image from "next/image";
import { products as bons, categories } from "../data/products";
const products = [
  {
    id: "001",
    name: "Brazilian Straight Lace Front Wig",
    modelImage: [
      "/images/models/Human Hair Model 3 - Curly Hair.png",
      "https://images.unsplash.com/photo-1583291821959-cc6f5c04e5d3?w=1200&q=80",
    ],
    productImage: [
      "/images/products/Deep Curls Hair Product Design.png",
    ],
    styleCategory: "Lace Front Wigs",
    textureCategory: "Straight Hair",
    description:
      "Our signature collection is crafted from carefully sourced human hair, selected for its natural texture, softness, and longevity. Designed to feel effortless, each piece reflects quiet refinement and lasting quality.",
  },
];

const CollectionFeature = () => {
  const [selectedStyle, setSelectedStyle] = useState("Lace Front Wigs");
  const [selectedTexture, setSelectedTexture] = useState("Straight Hair");

  // Top 3 categories
  const styleCategories = categories.styleCategories.slice(0, 3);
  const textureCategories = categories.textureCategories.slice(0, 3);

  // Find current product based on selection
  const currentProduct =
    products.find((p) => p.styleCategory === selectedStyle) || products[0];

  return (
    <section className=" py-16 md:py-20 lg:py-24 overflow-x-clip">
      <div className="luxury-container">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={transitions.section}
          className="text-center md:text-left md:ml-10 mb-16 md:mb-12"
        >
          <h2 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-tight tracking-wide mb-">
            THE RUTH
          </h2>
          <h2 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-tight tracking-wide mb-8 md:mb-0 md:ml-30">
            COLLECTION
          </h2>
        </motion.div>

        {/* Categories Navigation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeOnly}
          transition={transitions.subtle}
          className=" flex justify-around md:grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16 mb-16 md:mb-8"
        >
          {/* Shop By Style */}
          <div>
            <h3 className="font-sans text-sm tracking-widest uppercase mb-6 font-medium">
              Shop By Style
            </h3>
            <ul className="space-y-4 md:ml-10">
              {styleCategories.map((category, index) => (
                <li key={category}>
                  <button
                    onClick={() => setSelectedStyle(category)}
                    className={`text-left font-light tracking-wide transition-all duration-200 cursor-pointer ${
                      selectedStyle === category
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

          {/* Shop By Texture */}
          <div>
            <h3 className="font-sans text-sm tracking-widest uppercase mb-6 font-medium">
              Shop By Texture
            </h3>
            <ul className="space-y-4 md:ml-10">
              {textureCategories.map((category, index) => (
                <li key={category}>
                  <button
                    onClick={() => setSelectedTexture(category)}
                    className={`text-left font-light tracking-wide transition-all duration-200 cursor-pointer ${
                      selectedTexture === category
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

          {/* Our Material */}
          <div className="hidden md:block">
            <h3 className="font-sans text-sm tracking-widest uppercase mb-6 font-medium">
              Our Material
            </h3>
            <ul className="space-y-1 md:ml-10">
              <li className="font-light tracking-wide">
                Virgin Hair Collections
              </li>
              <li className=" font-light tracking-wide">Raw Hair Bundles</li>
              <li className="font-light tracking-wide">Remy Hair Extensions</li>
            </ul>
            <a
              href="#materials"
              className="inline-block mt-6 text-sm tracking-[0.25em] font-light uppercase hover:opacity-70 transition-opacity duration-200"
            >
              ( More )
            </a>
          </div>
        </motion.div>

        {/* Product Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Left - Images */}
          <div className="relative md:ml-30 md:h-125 md:w-87.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.id}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={imageReveal}
                transition={transitions.page}
                className="relative aspect-5/7 md:h-125 md:w-87.5  overflow-hidden"
              >
                <Image
                  fill
                  loading="eager"
                  src={currentProduct.modelImage[0]}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Product Image Overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`product-${currentProduct.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transitions.subtle}
                className="absolute -bottom-8 -right-8 w-32 h-40 bg-card-bg backdrop-blur-sm p-4 flex items-center justify-center"
              >
                <Image
                  fill
                  loading="eager"
                  src={currentProduct.productImage[0]}
                  alt="Product detail"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right - Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentProduct.id}`}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={fadeUp}
              transition={transitions.section}
              className="space-y-8"
            >
              <h3 className="font-serif text-4xl lg:text-5xl leading-tight tracking-wide">
                {currentProduct.styleCategory.replace(" Wigs", " Wings")}
              </h3>

              <p className="text-base lg:text-lg font-light leading-relaxed">
                {currentProduct.description}
              </p>

              <a
                href="#collection"
                className="inline-block text-sm tracking-[0.25em] font-light uppercase hover:opacity-70 transition-opacity duration-200"
              >
                ( View the Collection )
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CollectionFeature;
