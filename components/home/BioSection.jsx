"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  imageReveal,
  transitions,
  fadeUp,
  fadeOnly,
} from "@/lib/motion-variants";

const PORTRAIT_SRC = "/images/products/kinky-curly-lace-front-wig-model-2.jpg";
const PORTRAIT_ALT = "Portrait of a model with voluminous, natural kinky curly human hair";
const PRODUCT_SRC = "/images/products/deep-wave-raw-hair-bundle-product.jpg";
const PRODUCT_ALT = "Three Ma Hair deep wave raw hair bundles";

const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase text-lavender-deep hover:text-lavender-dark transition-colors duration-200";

// showCta: hide the ( About Us ) link when this section is used on /about
const BioSection = ({ showCta = true }) => {
  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="lg:hidden mx-auto max-w-xl space-y-10">
          {/* Heading */}
          <div className="space-y-2">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              transition={transitions.section}
              className="font-serif text-4xl leading-tight tracking-wider text-center px-4"
            >
              TIMELESS BEAUTY,
            </motion.h2>
            <motion.h3
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              transition={transitions.section}
              className="font-serif text-xl leading-tight text-center px-4"
            >
              Luxury human hair, crafted with intention.
            </motion.h3>
          </div>

          {/* Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={imageReveal}
            transition={transitions.page}
            className="relative aspect-3/4 overflow-hidden"
          >
            <Image
              fill
              sizes="(min-width: 640px) 576px, 100vw"
              src={PORTRAIT_SRC}
              alt={PORTRAIT_ALT}
              className="object-cover"
            />
          </motion.div>

          {/* Product Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeOnly}
            transition={transitions.subtle}
            className="flex justify-center"
          >
            <div className="w-32 py-5 flex justify-center items-center bg-card-bg">
              <div className="w-28 h-38 relative">
                <Image
                  fill
                  sizes="112px"
                  src={PRODUCT_SRC}
                  alt={PRODUCT_ALT}
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={transitions.section}
            className="space-y-6 px-4"
          >
            <h3 className="font-serif text-xl tracking-widest uppercase">
              About the Brand
            </h3>

            <p className="text-base font-light leading-relaxed">
              Ma Hair offers meticulously sourced human hair, crafted to feel
              effortless and natural. Designed for longevity, softness, and
              movement, each piece reflects a refined balance of beauty and
              intention. Hair that adapts to you — never the other way around.
            </p>

            {showCta && (

              <Link href="/about" className={ctaClass}>

                ( About Us )

              </Link>

            )}
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block relative">
          <div className="flex items-end gap-16 xl:gap-24">
            {/* Left Content */}
            <div className="shrink-0 space-y-12 pt-8">
              {/* Product Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeOnly}
                transition={transitions.subtle}
                className="flex justify-start"
              >
                <div className="w-32 py-6 px-8 flex justify-center items-center bg-card-bg">
                  <div className="w-28 h-38 relative">
                    <Image
                      fill
                      sizes="112px"
                      src={PRODUCT_SRC}
                      alt={PRODUCT_ALT}
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUp}
                transition={transitions.section}
                className="space-y-8 max-w-sm xl:max-w-md"
              >
                <h3 className="font-serif text-2xl tracking-widest uppercase">
                  About the Brand
                </h3>

                <p className="text-lg font-light leading-relaxed">
                  Ma Hair offers meticulously sourced human hair, crafted to feel
                  effortless and natural. Designed for longevity, softness, and
                  movement, each piece reflects a refined balance of beauty and
                  intention. Hair that adapts to you — never the other way
                  around.
                </p>

                {showCta && (

                  <Link href="/about" className={ctaClass}>

                    ( About Us )

                  </Link>

                )}
              </motion.div>
            </div>

            {/* Right Content - Image with Overlapping Heading */}
            <div className="flex-1 min-w-0 relative min-h-150 xl:min-h-175">
              {/* Heading - Absolutely positioned at top right, overlapping image */}
              <div className="absolute top-0 right-0 z-10 pr-12 max-w-2xl">
                <motion.h2
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  transition={transitions.section}
                  className="font-serif text-5xl xl:text-6xl leading-tight tracking-wide text-right"
                >
                  TIMELESS BEAUTY,
                </motion.h2>
                <motion.h3
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  transition={transitions.section}
                  className="font-serif text-3xl xl:text-4xl leading-tight tracking-wide text-right"
                >
                  Luxury human hair, crafted with intention.
                </motion.h3>
              </div>

              {/* Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={imageReveal}
                transition={transitions.page}
                className="relative aspect-5/7 h-150 xl:h-175 overflow-hidden mt-24 xl:mt-36"
              >
                <Image
                  fill
                  sizes="(min-width: 1280px) 500px, 430px"
                  src={PORTRAIT_SRC}
                  alt={PORTRAIT_ALT}
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BioSection;
