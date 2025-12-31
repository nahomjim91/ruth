"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Diamond, ShoppingBag } from "lucide-react";

// Motion variants from RUTH brand guidelines
const transitions = {
  page: { duration: 0.8, ease: "easeOut" },
  section: { duration: 0.6, ease: "easeOut" },
  subtle: { duration: 0.45, ease: "easeOut" },
  hover: { duration: 0.25, ease: "easeOut" },
  modal: { duration: 0.3, ease: "easeOut" },
};

const navOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
  transition: transitions.section,
};

const fadeOnly = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  transition: transitions.subtle,
};

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "ABOUT", href: "#about" },
    { label: "PRODUCTS", href: "#products" },
    { label: "JOURNAL", href: "#journal" },
    { label: "CONTACT", href: "#contact" },
  ];
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Desktop & Mobile Header */}
      <motion.header
        initial="hidden"
        animate="visible"
        variants={fadeOnly}
        className="fixed top-0 left-0 right-0 z-50 bg-ivory "
      >
        <nav className="luxury-container py-6 md:py-8">
          {/* Mobile Layout */}
          <div className="md:hidden flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="block">
              <span className="font-serif text-3xl tracking-wider">RUTH</span>
            </Link>

            {/* Hamburger Button */}
            <div className="flex items-center">
              <div className="cursor-pointer w-10">
                <ShoppingBag size={20} className="text-charcoal" />
              </div>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="w-12 h-12 flex items-center justify-center -mr-3"
                aria-label="Toggle menu"
              >
                <div className="w-8 space-y-2">
                  <span className="block h-px bg-charcoal transition-all duration-300" />
                  <span className="block h-px bg-charcoal transition-all duration-300" />
                </div>
              </button>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="hidden md:flex items-center justify-between">
            <div className="flex items-center justify-around px-32 gap-16 flex-1 ">
              {/* Left Links */}
              <a
                href="#about"
                className="text-sm tracking-widest font-light  hover:opacity-70 transition-opacity duration-200"
              >
                ABOUT
              </a>
              <Diamond size={10} fill="#2b2b2b" className="opacity-50" />
              <a
                href="#products"
                className="text-sm tracking-widest font-light  hover:opacity-70 transition-opacity duration-200"
              >
                PRODUCTS
              </a>

              {/* Center Logo */}
              <Link href="/" className="mx-8">
                <span className="font-serif text-4xl tracking-wider ">
                  RUTH
                </span>
              </Link>

              {/* Right Links */}
              <a
                href="#journal"
                className="text-sm tracking-widest font-light  hover:opacity-70 transition-opacity duration-200"
              >
                JOURNAL
              </a>
              <Diamond size={10} fill="#2b2b2b" className="opacity-50" />
              <a
                href="#contact"
                className="text-sm tracking-widest font-light  hover:opacity-70 transition-opacity duration-200"
              >
                CONTACT
              </a>
            </div>
            <div className="cursor-pointer w-10">
              <ShoppingBag size={20} className="text-charcoal hover:opacity-70" />
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={navOverlay}
            className="fixed inset-0 z-50 bg-ivory md:hidden overflow-hidden"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              height: "100vh",
              height: "100dvh",
            }}
          >
            <div className="flex flex-col items-center justify-center h-full">
              {/* Close Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center"
                aria-label="Close menu"
              >
                <svg
                  className="w-8 h-8 text-charcoal"
                  fill="none"
                  strokeWidth="1"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Menu Links */}
              <div className="flex flex-col items-center gap-12">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl tracking-[0.25em] font-light hover:opacity-70 transition-opacity duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from hiding under fixed nav */}
      <div className="h-20 md:h-24" />
    </>
  );
};

export default Navigation;
