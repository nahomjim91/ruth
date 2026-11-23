"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { imageReveal, transitions, fadeUp, fadeOnly } from "@/lib/motion-variants";

const PORTRAIT_SRC = "/images/products/deep-wave-360-lace-wig-model-2.jpg";
const PORTRAIT_ALT = "Portrait of a model with full, defined deep wave human hair";
const PRODUCT_SRC = "/images/products/kinky-curly-raw-hair-bundle-product.jpg";
const PRODUCT_ALT = "Three Ma Hair kinky curly raw hair bundles";

const BODY_COPY =
  "Each made-to-order piece is crafted with care, allowing for thoughtful construction and a more personal fit. Designed for those who value precision, patience, and lasting quality.";

const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase text-lavender-deep hover:text-lavender-dark transition-colors duration-200";

const MadeToOrderSection = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24 overflow-x-clip">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="lg:hidden mx-auto max-w-xl space-y-12">
          {/* Heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={transitions.section}
            className="space-y-8"
          >
            <h2 className="font-serif text-5xl leading-tight tracking-wide">
              MADE TO ORDER
            </h2>

            <p className="text-base font-light leading-relaxed max-w-md">
              {BODY_COPY}
            </p>

            <Link href="/made-to-order" className={ctaClass}>
              ( Discover Made to Order )
            </Link>
          </motion.div>

          {/* Images */}
          <div className="relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={imageReveal}
              transition={transitions.page}
              className="relative aspect-5/7 overflow-hidden"
            >
              <Image
                fill
                sizes="(min-width: 640px) 576px, 100vw"
                src={PORTRAIT_SRC}
                alt={PORTRAIT_ALT}
                className="object-cover"
              />
            </motion.div>

            {/* Product Image Overlay */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeOnly}
              transition={transitions.subtle}
              // Inset 16px from the portrait edge so it stays inside the page padding
              className="absolute -bottom-8 left-4 w-32 h-40 bg-card-bg backdrop-blur-sm p-4 flex items-center justify-center"
            >
              <Image
                fill
                sizes="128px"
                src={PRODUCT_SRC}
                alt={PRODUCT_ALT}
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 mb-24">
          {/* Left Content */}
          <div className="col-span-5 flex flex-col justify-center space-y-8 lg:space-y-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              transition={transitions.section}
              className="space-y-8 lg:space-y-10"
            >
              <h2 className="font-serif text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wide">
                MADE TO ORDER
              </h2>

              <p className="text-lg lg:text-xl font-light leading-relaxed max-w-lg">
                {BODY_COPY}
              </p>

              <Link href="/made-to-order" className={ctaClass}>
                ( Discover Made to Order )
              </Link>
            </motion.div>
          </div>

          {/* Right Images - Overlapping Layout */}
          <div className="col-span-7 relative">
            {/* 1024–1279: smaller left offset so the 440px portrait stays inside
                the container (col-span-7 is ~531px at 1024); 120px from 1280 */}
            <div className="relative ml-[88px] xl:ml-30 h-125 w-87.5">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={imageReveal}
                transition={transitions.page}
                className="relative h-145 w-110 overflow-hidden"
              >
                <Image
                  fill
                  sizes="440px"
                  src={PORTRAIT_SRC}
                  alt={PORTRAIT_ALT}
                  className="object-cover"
                />
              </motion.div>

              {/* Product Image Overlay */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeOnly}
                transition={transitions.subtle}
                className="absolute -bottom-32 -left-24 w-42 aspect-3/4 bg-card-bg backdrop-blur-sm p-4 flex items-center justify-center"
              >
                <Image
                  fill
                  sizes="168px"
                  src={PRODUCT_SRC}
                  alt={PRODUCT_ALT}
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

export default MadeToOrderSection;
