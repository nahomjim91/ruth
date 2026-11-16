"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Diamond, List, X } from "@phosphor-icons/react";
import { fadeOnly, navOverlay, transitions } from "@/lib/motion-variants";

const navLinks = [
  { label: "ABOUT", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "JOURNAL", href: "/journal" },
  { label: "CONTACT", href: "/contact" },
];

const leftLinks = navLinks.slice(0, 2);
const rightLinks = navLinks.slice(2);

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const desktopLinkClass =
  "text-sm tracking-widest font-light hover:opacity-70 transition-opacity duration-200";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const closeButtonRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  const closeMenu = () => setIsMenuOpen(false);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  // Focus management: move focus into the menu on open,
  // return it to the toggle button on close
  useEffect(() => {
    if (isMenuOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleButtonRef.current?.focus();
    }
  }, [isMenuOpen]);

  // Escape to close + focus trap
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll(FOCUSABLE);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!menuRef.current.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      {/* Desktop & Mobile Header */}
      <motion.header
        initial="hidden"
        animate="visible"
        variants={fadeOnly}
        transition={transitions.subtle}
        className="fixed top-0 left-0 right-0 z-50 bg-ivory"
      >
        <nav className="luxury-container py-3 lg:py-8" aria-label="Main">
          {/* Mobile Layout — 72px bar: logo left, three-line toggle right */}
          <div className="lg:hidden flex h-12 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="block">
              <span className="font-serif text-3xl tracking-widest">RUTH</span>
            </Link>

            {/* Hamburger Button */}
            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="w-12 h-12 flex items-center justify-center -mr-3"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {/* size 44 → 32px-wide glyph, matching the design */}
              <List size={44} weight="thin" className="text-charcoal" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-around px-32 gap-16">
            {/* Left Links */}
            <Link href={leftLinks[0].href} className={desktopLinkClass}>
              {leftLinks[0].label}
            </Link>
            <Diamond size={8} weight="fill" className="text-charcoal" aria-hidden="true" />
            <Link href={leftLinks[1].href} className={desktopLinkClass}>
              {leftLinks[1].label}
            </Link>

            {/* Center Logo */}
            <Link href="/" className="mx-8">
              <span className="font-serif text-4xl tracking-wider">RUTH</span>
            </Link>

            {/* Right Links */}
            <Link href={rightLinks[0].href} className={desktopLinkClass}>
              {rightLinks[0].label}
            </Link>
            <Diamond size={8} weight="fill" className="text-charcoal" aria-hidden="true" />
            <Link href={rightLinks[1].href} className={desktopLinkClass}>
              {rightLinks[1].label}
            </Link>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay — matches design/mobile-menu.png */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={navOverlay}
            transition={transitions.section}
            className="fixed inset-0 z-50 h-dvh overflow-y-auto bg-ivory lg:hidden"
          >
            {/* Close Button — 20px X, inset 20px from top/right */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-charcoal"
              aria-label="Close menu"
            >
              {/* size 34 → 20px glyph, matching the design */}
              <X size={34} weight="thin" aria-hidden="true" />
            </button>

            {/* Menu Links — 80px rhythm */}
            <nav aria-label="Mobile" className="pt-44 pb-16">
              <ul className="flex flex-col items-center gap-13">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block text-[18.5px] leading-7 font-light text-charcoal hover:opacity-70 transition-opacity duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from hiding under fixed nav */}
      <div className="h-18 lg:h-24" aria-hidden="true" />
    </>
  );
};

export default Navigation;
