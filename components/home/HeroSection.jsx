"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// Motion variants from RUTH brand guidelines
const transitions = {
  page: { duration: 0.8, ease: "easeOut" },
  section: { duration: 0.6, ease: "easeOut" },
  subtle: { duration: 0.45, ease: "easeOut" },
};

const pageFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const imageReveal = {
  hidden: { opacity: 0, scale: 1.03 },
  visible: { opacity: 1, scale: 1 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const HeroSection = () => {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={pageFade}
      transition={transitions.page}
      className="min-h-screen pt-5 md:pt-6"
    >
      <div className="luxury-container py-6">
        {/* Mobile Layout */}
        <div className="md:hidden space-y-12">
          {/* Main Image */}
          <motion.div
            variants={imageReveal}
            transition={transitions.page}
            className="relative aspect-3/4 overflow-hidden"
          >
            <Image
              fill
              src="/images/models/Deep Waves Hair Model.png"
              alt="Model with curly hair"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>

          {/* Heading */}
          <motion.div
            variants={fadeUp}
            transition={transitions.section}
            className="text-center px-4"
          >
            <h1 className="font-serif text-6xl leading-[0.95] tracking-tight  mb-8">
              MODERN
              <br />
              <span className="text-5xl">&</span> REFINED
            </h1>

            <p className="text-base font-light leading-relaxed  mb-3 tracking-wide">
              Refined human hair,
            </p>
            <p className="text-base font-light leading-relaxed  mb-10 tracking-wide">
              crafted with restraint and intention.
            </p>

            <a
              href="#collection"
              className="inline-block text-sm tracking-[0.2em] font-light  uppercase hover:opacity-70 transition-opacity duration-200"
            >
              ( View the Collection )
            </a>
          </motion.div>

          {/* Secondary Images Grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative aspect-3/4 overflow-hidden"
            >
              <Image
                fill
                loading="eager"
                src="/images/models/Soft Waves Hair Model.png"
                alt="Model with straight hair"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative aspect-3/4 overflow-hidden"
            >
              <Image
                fill
                loading="eager"
                src="/images/models/Soft Waves Romantic Luxury Portrait.png"
                alt="Model with wavy hair"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block relative">
          <div className="flex gap-4">
            {/* Left Image */}
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="  relative h-125 w-87.5 overflow-hidden"
            >
              <Image
                fill
                loading="eager"
                src="/images/models/Deep Waves Hair Model.png"
                alt="Model with curly hair"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Center Content */}
            <div className=" flex flex-col justify-between py-8">
              {/* Top Section - Heading & Text */}
              <motion.div
                variants={fadeUp}
                transition={transitions.section}
                className="space-y-8 lg:space-y-12 z-10"
              >
                <div>
                  <h1 className="font-serif text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-widest ">
                    MODERN
                  </h1>
                  <span
                    className="text-6xl lg:text-7xl xl:text-8xl  flex gap-4 font-serif  leading-[0.9] tracking-widest"
                    style={{ marginLeft: "1.2em" }}
                  >
                    &<h2 className="pt-10 tracking-widest"> REFINED</h2>
                  </span>
                </div>

                <div className="space-y-2 max-w-xl flex flex-col justify-center items-center pl-30">
                  <p className="text-lg lg:text-xl font-light leading-relaxed  tracking-wide w-full">
                    Refined human hair,
                  </p>
                  <p className="text-lg lg:text-xl font-light leading-relaxed  tracking-wide w-full">
                    crafted with restraint and intention.
                  </p>
                </div>
                <div className="flex pl-30">
                  <Link
                    href="/collection"
                    className="inline-block  text-sm tracking-[0.25em] font-light  uppercase hover:opacity-70 transition-opacity duration-200"
                  >
                    ( View the Collection )
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Overlapping Images - Positioned Absolutely */}
          <motion.div
            variants={staggerContainer}
            className="absolute bottom-6 right-0 grid  gap-6 lg:gap-8"
          >
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative h-87.5 w-75 overflow-hidden"
            >
              <Image
                fill
                loading="eager"
                src="/images/models/Soft Waves Romantic Luxury Portrait.png"
                alt="Model with wavy hair"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            className="absolute -bottom-20 right-56 grid  gap-6 lg:gap-8"
          >
            <motion.div
              variants={imageReveal}
              transition={transitions.page}
              className="relative h-56 w-36 overflow-hidden"
            >
              <Image
                fill
                loading="eager"
                src="/images/models/Soft Waves Hair Model.png"
                alt="Model with straight hair"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
