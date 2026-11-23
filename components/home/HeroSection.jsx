"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  imageReveal,
  transitions,
  fadeUp,
  pageFade,
  staggerContainer,
} from "@/lib/motion-variants";

const ctaClass =
  "inline-block text-sm font-light uppercase text-lavender-deep hover:text-lavender-dark transition-colors duration-200";

const HeroSection = () => {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={pageFade}
      transition={transitions.page}
      // Same bottom spacing as the other sections; on desktop +80px because the
      // small overlapping image hangs 80px below the block (-bottom-20)
      className="pt-5 pb-16 md:pt-6 md:pb-20 lg:pb-[176px]"
    >
      <div className="luxury-container pt-6">
        {/* Mobile Layout */}
        <div className="lg:hidden mx-auto max-w-xl space-y-12">
          {/* Main Image */}
          <motion.div
            variants={imageReveal}
            transition={transitions.page}
            className="relative aspect-3/4 overflow-hidden"
          >
            <Image
              fill
              priority
              sizes="(min-width: 640px) 576px, 100vw"
              src="/images/products/deep-wave-lace-front-wig-model-2.jpg"
              alt="Model in soft window light wearing long, deep wave human hair from Ma Hair"
              className="object-cover"
            />
          </motion.div>

          {/* Heading */}
          <motion.div
            variants={fadeUp}
            transition={transitions.section}
            className="text-center px-4"
          >
            <h1 className="font-serif text-6xl leading-[0.95] tracking-tight mb-8">
              MODERN
              <br />
              <span className="text-5xl">&</span> REFINED
            </h1>

            <p className="text-base font-light leading-relaxed mb-3 tracking-wide">
              Refined human hair,
            </p>
            <p className="text-base font-light leading-relaxed mb-10 tracking-wide">
              crafted with restraint and intention.
            </p>

            <Link href="/products" className={`${ctaClass} tracking-[0.2em]`}>
              ( View the Collection )
            </Link>
          </motion.div>

          {/* Secondary Images Grid */}
          <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-4">
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative aspect-3/4 overflow-hidden"
            >
              <Image
                fill
                sizes="(min-width: 640px) 288px, 50vw"
                src="/images/products/body-wave-full-lace-wig-model-2.jpg"
                alt="Model looking over her shoulder, wearing soft body wave human hair"
                className="object-cover"
              />
            </motion.div>
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative aspect-3/4 overflow-hidden"
            >
              <Image
                fill
                sizes="(min-width: 640px) 288px, 50vw"
                src="/images/products/loose-wave-full-lace-wig-model-2.jpg"
                alt="Editorial portrait of a model with long, loose wave hair"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block relative">
          <div className="flex gap-4">
            {/* Left Image */}
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative h-125 w-87.5 overflow-hidden"
            >
              <Image
                fill
                priority
                sizes="350px"
                src="/images/products/deep-wave-lace-front-wig-model-2.jpg"
                alt="Model in soft window light wearing long, deep wave human hair from Ma Hair"
                className="object-cover"
              />
            </motion.div>

            {/* Center Content */}
            <div className="flex flex-col justify-between py-8">
              {/* Top Section - Heading & Text */}
              <motion.div
                variants={fadeUp}
                transition={transitions.section}
                className="space-y-12 z-10"
              >
                {/* lg (1024–1279) uses a tighter scale so the heading clears the
                    overlapping images; xl and up is the reference layout */}
                <h1 className="font-serif leading-[0.9] tracking-widest">
                  <span className="block text-7xl xl:text-9xl">
                    MODERN
                  </span>
                  <span
                    className="flex gap-4 text-6xl xl:text-8xl"
                    style={{ marginLeft: "1.2em" }}
                  >
                    <span>&</span>
                    <span className="pt-10">REFINED</span>
                  </span>
                </h1>

                <div className="space-y-2 max-w-xl flex flex-col justify-center items-center pl-12 xl:pl-30">
                  <p className="text-lg xl:text-xl font-light leading-relaxed tracking-wide w-full">
                    Refined human hair,
                  </p>
                  <p className="text-lg xl:text-xl font-light leading-relaxed tracking-wide w-full">
                    crafted with restraint and intention.
                  </p>
                </div>
                <div className="flex pl-12 xl:pl-30">
                  <Link href="/products" className={`${ctaClass} tracking-[0.25em]`}>
                    ( View the Collection )
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Overlapping Images - Positioned Absolutely */}
          <motion.div
            variants={staggerContainer}
            className="absolute bottom-6 right-0 grid gap-8"
          >
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative h-60 w-52 xl:h-87.5 xl:w-75 overflow-hidden"
            >
              <Image
                fill
                sizes="(min-width: 1280px) 300px, 208px"
                src="/images/products/loose-wave-full-lace-wig-model-2.jpg"
                alt="Editorial portrait of a model with long, loose wave hair"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            className="absolute -bottom-20 right-44 xl:right-56 grid gap-8"
          >
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative h-40 w-28 xl:h-56 xl:w-36 overflow-hidden"
            >
              <Image
                fill
                sizes="(min-width: 1280px) 144px, 112px"
                src="/images/products/body-wave-full-lace-wig-model-2.jpg"
                alt="Model looking over her shoulder, wearing soft body wave human hair"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
