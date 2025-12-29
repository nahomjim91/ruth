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
    <section className=" py-16 md:py-24 lg:py-32">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="md:hidden space-y-10">
          {/* Heading */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={transitions.section}
            className="font-serif text-4xl leading-tight tracking-wide text-center px-4"
          >
            TIMELESS BEAUTY,
            <br />
            LUXURIOUSLY CRAFTED.
            <br />
            HAIR THAT INSPIRES
            <br />
            CONFIDENCE AND ELEGANCE.
          </motion.h2>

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
            <h3 className="font-serif text-xl tracking-widest text-[#2b2b2b] uppercase">
              About the Brand
            </h3>

            <p className="text-base font-light leading-relaxed text-[#2b2b2b]">
              RUTH is renowned for offering the finest 100% human hair, sourced
              ethically and crafted for flawless, natural beauty. Featured by
              industry leaders and loved by style icons worldwide, our hair
              delivers unmatched softness, shine, and longevity. Every strand
              embodies sophistication, versatility, and luxury you can feel.
            </p>

            <a
              href="#about"
              className="inline-block text-sm tracking-[0.25em] font-light text-[#2b2b2b] uppercase hover:opacity-70 transition-opacity duration-200"
            >
              ( About Us )
            </a>
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="col-span-5 space-y-8 lg:space-y-12">
              {/* Product Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeOnly}
                transition={transitions.subtle}
                className="flex justify-start"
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

              {/* Text Content */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUp}
                transition={transitions.section}
                className="space-y-6 lg:space-y-8 max-w-md"
              >
                <h3 className="font-serif text-xl lg:text-2xl tracking-widest text-[#2b2b2b] uppercase">
                  About the Brand
                </h3>

                <p className="text-base lg:text-lg font-light leading-relaxed text-[#2b2b2b]">
                  RUTH is renowned for offering the finest 100% human hair,
                  sourced ethically and crafted for flawless, natural beauty.
                  Featured by industry leaders and loved by style icons
                  worldwide, our hair delivers unmatched softness, shine, and
                  longevity. Every strand embodies sophistication, versatility,
                  and luxury you can feel.
                </p>

                <a
                  href="#about"
                  className="inline-block text-sm tracking-[0.25em] font-light text-[#2b2b2b] uppercase hover:opacity-70 transition-opacity duration-200"
                >
                  ( About Us )
                </a>
              </motion.div>
            </div>

            {/* Right Content - Heading & Image */}
            <div className="col-span-7 space-y-8 lg:space-y-12">
              {/* Heading */}
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUp}
                transition={transitions.section}
                className="font-serif text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wide text-[#2b2b2b] text-right pr-0 lg:pr-8"
              >
                TIMELESS BEAUTY,
                <br />
                LUXURIOUSLY CRAFTED.
                <br />
                HAIR THAT INSPIRES
                <br />
                CONFIDENCE AND ELEGANCE.
              </motion.h2>

              {/* Image */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={imageReveal}
                transition={transitions.page}
                className="relative aspect-[4/5] overflow-hidden ml-auto max-w-xl"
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
