"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FacebookLogo, InstagramLogo, TiktokLogo } from "@phosphor-icons/react";
import { fadeUp, fadeOnly, transitions } from "@/lib/motion-variants";
import { business, socialLinks } from "@/lib/business";
import { isJournalLive } from "@/lib/journal";

const footerNavLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "MADE TO ORDER", href: "/made-to-order" },
  // Journal is hidden until it has posts (lib/journal.js)
  ...(isJournalLive ? [{ label: "JOURNAL", href: "/journal" }] : []),
  { label: "CONTACT", href: "/contact" },
];

const socialMeta = {
  instagram: { label: "Instagram", Icon: InstagramLogo },
  facebook: { label: "Facebook", Icon: FacebookLogo },
  tiktok: { label: "TikTok", Icon: TiktokLogo },
};

const FOOTER_COPY =
  "Every order is placed personally through Telegram or WhatsApp. Visit us at South Gate Plaza, Bole, Addis Ababa.";

const currentYear = new Date().getFullYear();

const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-100px" },
};

const labelClass = "font-sans text-sm tracking-widest uppercase mb-6 font-medium";
const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase hover:opacity-70 transition-opacity duration-200";

/* ---------------------------------------------------------
   Shared pieces (identical in both layouts)
   --------------------------------------------------------- */

const Heading = ({ className }) => (
  <h2 className={`font-serif leading-tight tracking-wide ${className}`}>
    FIND YOUR
    <br />
    TRUE BEAUTY
  </h2>
);

const ProductTile = () => (
  <div className="relative w-42 aspect-3/4 bg-card-bg">
    <Image
      fill
      sizes="168px"
      src="/images/products/deep-wave-raw-hair-bundle-product.jpg"
      alt="Three Ma Hair deep wave raw hair bundles"
      className="object-cover"
    />
  </div>
);

const FooterNav = () => (
  <nav aria-label="Footer">
    <h3 className={labelClass}>Navigation</h3>
    <ul className="space-y-4">
      {footerNavLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-base font-light tracking-wide hover:opacity-70 transition-opacity duration-200"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

// Hidden entirely while every social in lib/business.js is still "TODO"
const Socials = () =>
  socialLinks.length > 0 ? (
    <div>
      <h3 className={labelClass}>Follow Us</h3>
      <div className="flex gap-6">
        {socialLinks.map(({ platform, href }) => {
          const { label, Icon } = socialMeta[platform];
          return (
            <a
              key={platform}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity duration-200"
              aria-label={`${business.name} on ${label}`}
            >
              {/* size 40 → 32px glyph, matching the design */}
              <Icon size={40} weight="light" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  ) : null;

/* ---------------------------------------------------------
   Footer
   --------------------------------------------------------- */

const Footer = () => {
  return (
    <footer className="bg-night text-ivory py-16 lg:py-24">
      <div className="luxury-container">
        {/* Mobile Layout */}
        <div className="lg:hidden mx-auto max-w-xl space-y-12">
          <motion.div {...reveal} variants={fadeUp} transition={transitions.section}>
            <Heading className="text-5xl md:text-6xl" />
          </motion.div>

          <motion.div
            {...reveal}
            variants={fadeUp}
            transition={transitions.section}
            className="space-y-8"
          >
            <p className="text-sm md:text-base font-light leading-relaxed opacity-80 max-w-md">
              {FOOTER_COPY}
            </p>
            <Link href="/contact" className={ctaClass}>
              ( Contact )
            </Link>
          </motion.div>

          <motion.div
            {...reveal}
            variants={fadeOnly}
            transition={transitions.subtle}
            className="space-y-12"
          >
            <ProductTile />
            <div className="grid grid-cols-2 gap-8">
              <FooterNav />
              <Socials />
            </div>
          </motion.div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block space-y-16">
          <div className="grid grid-cols-12 gap-12">
            <motion.div
              {...reveal}
              variants={fadeUp}
              transition={transitions.section}
              className="col-span-6"
            >
              <Heading className="text-7xl xl:text-8xl" />
            </motion.div>

            <motion.div
              {...reveal}
              variants={fadeUp}
              transition={transitions.section}
              className="col-span-6 flex flex-col justify-start space-y-8 ml-30 mt-15"
            >
              <p className="w-3/4 text-base font-light leading-relaxed opacity-80">
                {FOOTER_COPY}
              </p>
              <Link href="/contact" className={ctaClass}>
                ( Contact )
              </Link>
            </motion.div>
          </div>

          <motion.div
            {...reveal}
            variants={fadeOnly}
            transition={transitions.subtle}
            className="grid grid-cols-12 gap-12 items-start"
          >
            <div className="col-span-3">
              <ProductTile />
            </div>
            <div className="col-span-5 pl-12">
              <FooterNav />
            </div>
            <div className="col-span-4">
              <Socials />
            </div>
          </motion.div>
        </div>

        {/* Copyright (same on both layouts) */}
        <motion.div
          {...reveal}
          variants={fadeOnly}
          transition={transitions.subtle}
          className="pt-20 lg:pt-28"
        >
          <p className="text-sm font-light tracking-wide opacity-60 text-center">
            © {currentYear} {business.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
