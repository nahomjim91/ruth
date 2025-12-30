"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  imageReveal,
  transitions,
  fadeUp,
  fadeOnly,
} from "@/lib/motion-variants";
import Image from "next/image";

const BioSection = () => {
  return (
    <section className=" py-16 md:py-20 lg:py-24">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="md:hidden space-y-10">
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
              className="font-serif text-xl leading-tight tracking- text-center px-4"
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
              loading="eager"
              src="/images/models/Specific Model Portrait.png"
              alt="Model with curly hair"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Product Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeOnly}
            transition={transitions.subtle}
            className="flex justify-center "
          >
            <div className="w-32 py-5 flex justify-center items-center bg-card-bg">
              <div className="w-28 h-38  relative">
                <Image
                  fill
                  loading="eager"
                  src="/images/products/Deep Curls Hair Product Design.png"
                  alt="Hair product"
                  className="w-full h-full object-cover"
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
            <h3 className="font-serif text-xl tracking-widest  uppercase">
              About the Brand
            </h3>

            <p className="text-base font-light leading-relaxed ">
              RUTH offers meticulously sourced human hair, crafted to feel
              effortless and natural. Designed for longevity, softness, and
              movement, each piece reflects a refined balance of beauty and
              intention. Hair that adapts to you — never the other way around.
            </p>

            <a
              href="#about"
              className="inline-block text-sm tracking-[0.25em] font-light  uppercase hover:opacity-70 transition-opacity duration-200"
            >
              ( About Us )
            </a>
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block relative">
          <div className="flex items-end gap-16 lg:gap-24">
            {/* Left Content */}
            <div className="shrink-0 space-y-8 lg:space-y-12 pt-8">
              {/* Product Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeOnly}
                transition={transitions.subtle}
                className="flex justify-start"
              >
                <div className="w-32 py-6 px-8 flex justify-center items-center bg-white/40">
                    <div className="w-28 h-38  relative">
                    <Image
                      fill
                      loading="eager"
                      src="/images/products/Deep Curls Hair Product Design.png"
                      alt="Hair product"
                      className="w-full h-full object-cover"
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
                className="space-y-6 lg:space-y-8 max-w-md"
              >
                <h3 className="font-serif text-xl lg:text-2xl tracking-widest  uppercase">
                  About the Brand
                </h3>

                <p className="text-base lg:text-lg font-light leading-relaxed ">
                  RUTH offers meticulously sourced human hair, crafted to feel
                  effortless and natural. Designed for longevity, softness, and
                  movement, each piece reflects a refined balance of beauty and
                  intention. Hair that adapts to you — never the other way
                  around.
                </p>

                <a
                  href="#about"
                  className="inline-block text-sm tracking-[0.25em] font-light  uppercase hover:opacity-70 transition-opacity duration-200"
                >
                  ( About Us )
                </a>
              </motion.div>
            </div>

            {/* Right Content - Image with Overlapping Heading */}
            <div className="flex-1 relative min-h-150 lg:min-h-175">
              {/* Heading - Absolutely positioned at top right, overlapping image */}
              <div className="absolute top-0 right-0 z-10 pr-4 lg:pr-12 max-w-2xl">
                <motion.h2
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  transition={transitions.section}
                  className="font-serif text-4xl lg:text-5xl xl:text-6xl leading-tight tracking-wide  text-right"
                >
                  TIMELESS BEAUTY,
                </motion.h2>
                <motion.h3
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUp}
                  transition={transitions.section}
                  className="font-serif text-2xl lg:text-3xl xl:text-4xl leading-tight tracking-wide  text-right "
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
                className="relative aspect-5/7 h-150 lg:h-175 overflow-hidden mt-24 lg:mt-36"
              >
                  <Image
                  fill
                  loading="eager"
                  src="/images/models/Specific Model Portrait.png"
                  alt="Model with curly hair"
                  className="w-full h-full object-cover"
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
