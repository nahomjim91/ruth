/* =========================================================
   RUTH — MOTION VARIANTS
   ---------------------------------------------------------
   BRAND MOTION PRINCIPLES:
   - Refined
   - Editorial
   - Quiet luxury
   - Timeless
   - Confident, never loud

   MOTION PHILOSOPHY:
   Motion should feel like a fashion editorial:
   slow camera, intentional framing, no theatrics.

   NON-NEGOTIABLE RULES:
   ❌ No bounce
   ❌ No spring
   ❌ No rotate
   ❌ No flip
   ❌ No elastic
   ❌ No playful easing
   ❌ No looping animations
   ❌ No exaggerated movement

   ONLY USE:
   - opacity
   - small translateY (≤ 24px)
   - very small scale (≤ 1.03)

   GLOBAL EASING:
   - easeOut ONLY
   ========================================================= */


/* =========================================================
   BASE TRANSITIONS
   ---------------------------------------------------------
   These are the ONLY timings allowed.
   Never hardcode durations elsewhere.
   ========================================================= */

export const transitions = {
  page: {
    duration: 0.8,
    ease: "easeOut",
  },
  section: {
    duration: 0.6,
    ease: "easeOut",
  },
  subtle: {
    duration: 0.45,
    ease: "easeOut",
  },
  hover: {
    duration: 0.25,
    ease: "easeOut",
  },
  modal: {
    duration: 0.3,
    ease: "easeOut",
  },
};


/* =========================================================
   PAGE FADE
   ---------------------------------------------------------
   USE FOR:
   - Page wrapper
   - Hero section container

   PURPOSE:
   - Calm entrance
   - Establish tone immediately

   DO NOT USE FOR:
   - Individual elements
   ========================================================= */

export const pageFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  transition: transitions.page,
};


/* =========================================================
   FADE UP — PRIMARY REVEAL
   ---------------------------------------------------------
   USE FOR:
   - Section headings
   - Product images
   - Editorial blocks
   - Campaign visuals

   WHY:
   - Subtle vertical motion feels human and editorial

   DO NOT USE FOR:
   - Body paragraphs
   - Navigation
   - Buttons
   ========================================================= */

export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
  transition: transitions.section,
};


/* =========================================================
   FADE ONLY — ANCHORED ELEMENTS
   ---------------------------------------------------------
   USE FOR:
   - Supporting text
   - Background imagery
   - Decorative elements
   - Dividers / rules

   PURPOSE:
   - Maintain stability
   - Avoid visual noise
   ========================================================= */

export const fadeOnly = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  transition: transitions.subtle,
};


/* =========================================================
   IMAGE REVEAL — EDITORIAL SCALE
   ---------------------------------------------------------
   USE FOR:
   - Hero images
   - Model portraits
   - Campaign photography

   RULE:
   Scale must NEVER exceed 1.03
   ========================================================= */

export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.03,
  },
  visible: {
    opacity: 1,
    scale: 1,
  },
  transition: transitions.page,
};


/* =========================================================
   HOVER — QUIET INTERACTION
   ---------------------------------------------------------
   USE FOR:
   - Product cards
   - Image tiles
   - Clickable editorial blocks

   DO NOT USE FOR:
   - Primary CTAs
   - Text links
   - Icons

   NOTE:
   Luxury hover is felt, not seen.
   ========================================================= */

export const hoverFade = {
  whileHover: {
    opacity: 0.75,
  },
  transition: transitions.hover,
};


/* =========================================================
   MODAL / LIGHTBOX
   ---------------------------------------------------------
   USE FOR:
   - Image lightbox
   - Product quick view

   PURPOSE:
   - Focus attention
   - Soft separation from page
   ========================================================= */

export const modal = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    scale: 1,
  },
  exit: {
    opacity: 0,
    scale: 0.97,
  },
  transition: transitions.modal,
};


/* =========================================================
   NAV OVERLAY (MOBILE ONLY)
   ---------------------------------------------------------
   USE FOR:
   - Fullscreen mobile menu backdrop

   DO NOT:
   - Animate individual links
   - Stagger nav items
   ========================================================= */

export const navOverlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
  transition: transitions.section,
};


/* =========================================================
   STAGGER — RARE, CONTROLLED
   ---------------------------------------------------------
   USE FOR:
   - Image grids (models only)

   DO NOT USE FOR:
   - Text
   - Buttons
   - Forms
   - Navigation

   RULE:
   If you feel tempted to use this often — stop.
   ========================================================= */

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};


/* =========================================================
   IMAGE HOVER — SLOW EDITORIAL SCALE
   ---------------------------------------------------------
   USE FOR:
   - Product and category images in grids
   - Product gallery images

   RULE:
   Scale must NEVER exceed 1.03. Slow (page timing), easeOut.
   Spread onto a motion element: <motion.div {...imageHover} />
   ========================================================= */

export const imageHover = {
  whileHover: { scale: 1.03 },
  transition: transitions.page,
};
