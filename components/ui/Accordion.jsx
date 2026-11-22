"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "@phosphor-icons/react";
import { fadeOnly, transitions } from "@/lib/motion-variants";

/**
 * Bordered accordion row with a thin plus/minus icon (no rotation, per the
 * motion rules). Used by the product page and the contact FAQ.
 * variant: "desktop" (design-unit sizes from product-details.png) | "mobile"
 * items: array of strings, rendered as a list
 * text: a paragraph, rendered instead of a list (FAQ answers)
 */
export const AccordionItem = ({ title, items, text, variant }) => {
  const [open, setOpen] = useState(false);
  const isDesktop = variant === "desktop";
  const Icon = open ? Minus : Plus;
  return (
    <div className="border-y border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between text-left uppercase ${
          isDesktop ? "h-u-63 pl-u-15 pr-u-13 text-u-25" : "h-14 px-3 text-lg"
        }`}
      >
        {title}
        {/* size 25 → 18px glyph, matching the design */}
        <Icon size={isDesktop ? 25 : 22} weight="thin" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && text && (
          <motion.p
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={fadeOnly}
            transition={transitions.subtle}
            className={`pb-6 font-light leading-relaxed ${
              isDesktop ? "pl-u-15 pr-u-13 text-lg" : "px-3 text-base"
            }`}
          >
            {text}
          </motion.p>
        )}
        {open && !text && (
          <motion.ul
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={fadeOnly}
            transition={transitions.subtle}
            className={`list-disc space-y-2 pb-6 pl-10 pr-4 font-light ${
              isDesktop ? "text-lg" : "text-base"
            }`}
          >
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
