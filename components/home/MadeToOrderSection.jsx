import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  imageReveal,
  transitions,
  fadeUp,
  fadeOnly,
} from "@/lib/motion-variants";
import Image from "next/image";
const MadeToOrderSection = () => {
  return (
    <section className=" py-16 md:py-20 lg:py-24 overflow-x-clip">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="md:hidden space-y-12">
          {/* Heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={transitions.section}
            className="space-y-8"
          >
            <h2 className="font-serif text-5xl leading-tight tracking-wide ">
              MADE TO ORDER
            </h2>

            <p className="text-base font-light leading-relaxed  max-w-md">
              Each made-to-order piece is crafted with care, allowing for
              thoughtful construction and a more personal fit. Designed for
              those who value precision, patience, and lasting quality.
            </p>

            <a
              href="#made-to-order"
              className="inline-block text-sm tracking-[0.25em] font-light  uppercase hover:opacity-70 transition-opacity duration-200"
            >
              ( Discover Made to Order )
            </a>
          </motion.div>

          {/* Images */}
          <div className="relative md:ml-30 md:h-125 md:w-87.5">
            <AnimatePresence mode="wait">
              <motion.div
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
                  src="/images/models/Specific Model Portrait.png"
                  alt={"Model with curly hair"}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Product Image Overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transitions.subtle}
                className="absolute -bottom-8 -left-8 w-32 h-40 bg-card-bg backdrop-blur-sm p-4 flex items-center justify-center"
              >
                <Image
                  fill
                  loading="eager"
                  src="/images/products/Deep Curls Hair Product Design.png"
                  alt="Hair product"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-8 lg:gap-12 mb-24">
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
              <h2 className="font-serif text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-wide ">
                MADE TO ORDER
              </h2>

              <p className="text-lg lg:text-xl font-light leading-relaxed  max-w-lg">
                Each made-to-order piece is crafted with care, allowing for
                thoughtful construction and a more personal fit. Designed for
                those who value precision, patience, and lasting quality.
              </p>

              <a
                href="#made-to-order"
                className="inline-block text-sm tracking-[0.25em] font-light  uppercase hover:opacity-70 transition-opacity duration-200"
              >
                ( Discover Made to Order )
              </a>
            </motion.div>
          </div>

          {/* Right Images - Overlapping Layout */}
          <div className="col-span-7 relative ">
           <div className="relative md:ml-30 md:h-125 md:w-87.5">
            <AnimatePresence mode="wait">
              <motion.div
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={imageReveal}
                transition={transitions.page}
                className="relative aspect-5/7 md:h-145 md:w-110  overflow-hidden"
              >
                <Image
                  fill
                  loading="eager"
                  src="/images/models/Specific Model Portrait.png"
                  alt={"Model with curly hair"}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Product Image Overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transitions.subtle}
                className="absolute -bottom-32 -left-24 w-42 aspect-3/4 bg-card-bg backdrop-blur-sm p-4 flex items-center justify-center"
              >
                <Image
                  fill
                  loading="eager"
                  src="/images/products/Deep Curls Hair Product Design.png"
                  alt="Hair product"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MadeToOrderSection;
