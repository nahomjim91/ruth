"use client";
import { motion } from "framer-motion";
import {
  fadeUp,
  fadeOnly,
  imageReveal,
  staggerContainer,
  transitions,
} from "@/lib/motion-variants";

const VARIANTS = {
  fadeUp: { variants: fadeUp, transition: transitions.section },
  fadeOnly: { variants: fadeOnly, transition: transitions.subtle },
  imageReveal: { variants: imageReveal, transition: transitions.page },
  // Parent only: reveals its <RevealItem> children one after another
  stagger: { variants: staggerContainer },
};

/**
 * Scroll-in reveal using the shared motion variants, so server-rendered
 * pages can animate without becoming client components themselves.
 * variant: "fadeUp" (default) | "fadeOnly" | "imageReveal" | "stagger"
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

/**
 * Child of <Reveal variant="stagger">: fades up when its parent reveals,
 * in turn with its siblings.
 */
export const RevealItem = ({ as = "div", className, children }) => {
  const Tag = motion[as];
  return (
    <Tag variants={fadeUp} transition={transitions.section} className={className}>
      {children}
    </Tag>
  );
};

export default Reveal;
