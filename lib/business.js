export const business = {
  name: "RUTH",
  tagline: "Modern & Refined",
  location: "Winnipeg, Manitoba, Canada",
  phoneDisplay: "(431) 373-6424",
  phoneE164: "+14313736424",
  email: "ruthhair00@gmail.com",
  domain: "https://www.ruthhair.com",
  whatsapp: "14313736424",          // used in https://wa.me/<number>
  telegramUsername: "TODO",         // her @username, without the @
  socials: {
    instagram: "TODO",
    facebook: "TODO",
    tiktok: "TODO",
  },
  shipsTo: "TODO",                  // e.g. "Canada & USA"
};

/* ---------------------------------------------------------
   Policy copy (product-page accordions, later the FAQ)
   PLACEHOLDER until Ruth confirms shipping regions, processing
   time, returns and care instructions.
   --------------------------------------------------------- */

export const policies = {
  shipping: [
    "Every order ships from Winnipeg, Manitoba, Canada.",
    "Shipping regions, cost and delivery time are confirmed with you personally when you place your order.",
  ],
  care: [
    "Detangle gently from ends to roots with a wide-tooth comb.",
    "Wash with a sulphate-free shampoo and conditioner.",
    "Apply a heat protectant before using hot tools.",
    "Store on a wig stand or in a silk bag between wears.",
  ],
};

/* ---------------------------------------------------------
   Helpers
   --------------------------------------------------------- */

const isSet = (value) => Boolean(value) && value !== "TODO";

const socialUrlBuilders = {
  instagram: (handle) => `https://www.instagram.com/${handle}`,
  facebook: (handle) => `https://www.facebook.com/${handle}`,
  tiktok: (handle) => `https://www.tiktok.com/@${handle}`,
};

/**
 * Social profiles with full URLs, in display order.
 * Platforms whose handle is still "TODO" are left out so we
 * never render a link that goes nowhere.
 */
export const socialLinks = Object.entries(socialUrlBuilders)
  .filter(([platform]) => isSet(business.socials[platform]))
  .map(([platform, buildUrl]) => ({
    platform,
    href: buildUrl(business.socials[platform].replace(/^@/, "")),
  }));
