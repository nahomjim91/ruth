"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Diamond, X } from "@phosphor-icons/react";
import { fadeOnly, navOverlay, transitions } from "@/lib/motion-variants";
import { isJournalLive } from "@/lib/journal";
import { business } from "@/lib/business";

const ABOUT = { label: "ABOUT", href: "/about" };
const PRODUCTS = { label: "PRODUCTS", href: "/products" };
const MADE_TO_ORDER = { label: "MADE TO ORDER", href: "/made-to-order" };
const JOURNAL = { label: "JOURNAL", href: "/journal" };
const CONTACT = { label: "CONTACT", href: "/contact" };

// Desktop: two links each side of the logo. Journal is hidden until it has
// posts (lib/journal.js); until then Made to Order fills its slot.
const leftLinks = [ABOUT, PRODUCTS];
const rightLinks = [isJournalLive ? JOURNAL : MADE_TO_ORDER, CONTACT];

// Mobile menu: every page
const navLinks = [ABOUT, PRODUCTS, MADE_TO_ORDER, ...(isJournalLive ? [JOURNAL] : []), CONTACT];

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Measured from design: 14px caps, slightly negative tracking
const desktopLinkClass =
  "relative -top-[2px] block whitespace-nowrap text-sm leading-5 tracking-[-0.02em] font-light hover:text-lavender-deep transition-colors duration-200";

// TEMPORARY wordmark: "Ma Hair" in Pinyon Script, brand lavender
// (3.4:1 on white, AA for large text), until the real logo arrives
const Logo = ({ className }) => (
  <span className={`font-script whitespace-nowrap text-lavender ${className}`}>{business.name}</span>
);

// This branch is a website concept, not Ma Hair's official site
const DEMO_NOTICE = "Website concept prepared for Ma Hair — not the official site.";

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
        className="fixed top-0 left-0 right-0 z-50 bg-page"
      >
        {/* Mobile bar is 72px; desktop bar is 106px (35 + 36 + 35) */}
        {/* Concept notice: a 32px strip above the bar on every page */}
        <p className="flex h-8 items-center justify-center bg-night px-4 text-center text-[11px] leading-tight tracking-wide text-ivory sm:text-xs">
          {DEMO_NOTICE}
        </p>

        <nav className="luxury-container py-3 lg:py-[35px]" aria-label="Main">
          {/* Mobile Layout — 72px bar: logo left, three-line toggle right.
              Capped at the same 576px column as the mobile page content, so
              on tablets (768–1023) the logo and toggle line up with it. */}
          <div className="lg:hidden mx-auto max-w-xl flex h-12 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="block" aria-label={`${business.name}, home`}>
              <Logo className="text-4xl leading-none" />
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
              {/* Three 1px lines, 31×19px, matching the design */}
              <span
                className="relative -top-[1.5px] -left-[0.5px] flex h-[19px] w-[31px] flex-col justify-between"
                aria-hidden="true"
              >
                <span className="block h-px bg-ink" />
                <span className="block h-px bg-ink" />
                <span className="block h-px bg-ink" />
              </span>
            </button>
          </div>

          {/* Desktop Layout */}
          {/* Three columns (left links | logo | right links) so the logo stays
              centred however many links each side has (Journal can be hidden).
              Spacing is in design units (--u), measured from
              design/mobile-menu.png on its 1280px frame: exact at 1280,
              proportional below it. The design's gaps are not uniform, and the
              whole row sits 2.5 units left of centre (pr-u-5). Link text stays
              a fixed 14px so it remains readable at 1024. */}
          <div className="hidden lg:grid h-9 grid-cols-[1fr_auto_1fr] items-center pr-u-5">
            {/* Left Links: ABOUT ◆ PRODUCTS, ending 84 units before the logo */}
            <div className="flex items-center justify-end pr-u-84">
              <Link href={leftLinks[0].href} className={desktopLinkClass}>
                {leftLinks[0].label}
              </Link>
              <Diamond size={8.5} weight="fill" className="ml-u-60 text-champagne" aria-hidden="true" />
              <Link href={leftLinks[1].href} className={`ml-u-57 ${desktopLinkClass}`}>
                {leftLinks[1].label}
              </Link>
            </div>

            {/* Center Logo */}
            <Link href="/" className="block leading-9" aria-label={`${business.name}, home`}>
              <Logo className="text-u-44 leading-none" />
            </Link>

            {/* Right Links: starting 78 units after the logo, ◆ between links */}
            <div className="flex items-center justify-start pl-u-78">
              {rightLinks.map((link, i) => (
                <span key={link.href} className="flex items-center">
                  {i > 0 && (
                    <Diamond size={8.5} weight="fill" className="ml-u-58 text-champagne" aria-hidden="true" />
                  )}
                  <Link href={link.href} className={`${i > 0 ? "ml-u-58" : ""} ${desktopLinkClass}`}>
                    {link.label}
                  </Link>
                </span>
              ))}
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay — matches design/mobile-menu.png; starts below
          the 32px notice so the notice stays visible */}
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
            className="fixed inset-x-0 top-8 bottom-0 z-50 overflow-y-auto bg-page lg:hidden"
          >
            {/* Close Button — 20px X. Positioned in the same column as the
                header bar, so it sits over the toggle: at 390px that is 20px
                from the top/right, as in the design; on tablets it follows
                the 576px column. */}
            <div className="luxury-container">
              <div className="relative mx-auto max-w-xl">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  className="absolute top-2 -right-4 w-11 h-11 flex items-center justify-center text-ink"
                  aria-label="Close menu"
                >
                  {/* size 34 → 20px glyph, matching the design */}
                  <X size={34} weight="thin" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Menu Links — 80px rhythm */}
            <nav aria-label="Mobile" className="pt-44 pb-16">
              <ul className="flex flex-col items-center gap-13">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block text-[18.5px] leading-7 font-light text-ink hover:opacity-70 transition-opacity duration-200"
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
      {/* Notice (32px) + bar (72px mobile, 106px desktop) */}
      <div className="h-[104px] lg:h-[138px]" aria-hidden="true" />
    </>
  );
};

export default Navigation;
