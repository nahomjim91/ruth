"use client";
import { motion } from "framer-motion";
import { fadeUp, fadeOnly, transitions } from "@/lib/motion-variants";

const VARIANTS = {
  fadeUp: { variants: fadeUp, transition: transitions.section },
  fadeOnly: { variants: fadeOnly, transition: transitions.subtle },
};

/**
 * Scroll-in reveal using the shared motion variants, so server-rendered
 * pages can animate without becoming client components themselves.
 */
const Reveal = ({ as = "div", variant = "fadeUp", className, children }) => {
  const Tag = motion[as];
  const { variants, transition } = VARIANTS[variant];
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants}
      transition={transition}
      className={className}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
