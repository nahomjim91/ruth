export const business = {
  name: "RUTH",
  tagline: "Modern & Refined",
  location: "Winnipeg, Manitoba, Canada",
  locationShort: "Winnipeg, Canada",
  phoneDisplay: "(431) 373-6424",
  phoneE164: "+14313736424",
  email: "ruthhair00@gmail.com",
  domain: "https://www.ruthhair.com",
  whatsapp: "14313736424",          // used in https://wa.me/<number>
  telegramUsername: "TODO",         // her @username, without the @
  // Full profile URLs
  socials: {
    instagram: "https://www.instagram.com/ruth_micheall",
    facebook: "https://www.facebook.com/profile.php?id=100066564829146",
    tiktok: "https://www.tiktok.com/@ruth__hair",
  },
  shipsTo: "TODO",                  // e.g. "Canada & USA"
};

/* ---------------------------------------------------------
   Policy copy (product-page and contact-page accordions)
   PLACEHOLDER until Ruth confirms shipping regions, processing
   time, returns and care instructions.
   --------------------------------------------------------- */

export const faq = {
  shipping:
    "We ship from Winnipeg, Canada across Canada and to the USA. Orders ship with tracking once your piece is ready, and delivery usually takes 2–7 business days. International shipping is available on request: message us for a quote.",
  processingTime:
    "Ready-made units ship within 1–3 business days. Made-to-order pieces take 5–10 business days. We confirm your timeline in chat when you order.",
  returns:
    "Because every piece is personal, we can only accept returns or exchanges on unworn hair with the lace uncut, within 7 days of delivery. Made-to-order and customised units are final sale. Message us first so we can help.",
  care:
    "Wash every 10–14 wears with sulfate-free shampoo and a moisturising conditioner. Detangle gently from the ends up, use heat protectant before styling, and store on a wig stand or in a silk bag. Sleep with a silk scarf or bonnet to keep your hair soft and tangle-free.",
};

/* ---------------------------------------------------------
   Helpers
   --------------------------------------------------------- */

const isSet = (value) => Boolean(value) && value !== "TODO";

// Display order of the social icons
const socialPlatforms = ["instagram", "facebook", "tiktok"];

/**
 * Direct contact links. telegram is null until Ruth's username is set,
 * so the UI can hide it instead of linking nowhere.
 */
export const contactLinks = {
  whatsapp: `https://wa.me/${business.whatsapp}`,
  telegram: isSet(business.telegramUsername)
    ? `https://t.me/${business.telegramUsername.replace(/^@/, "")}`
    : null,
  phone: `tel:${business.phoneE164}`,
  email: `mailto:${business.email}`,
};

/**
 * Social profiles with full URLs, in display order.
 * Platforms still set to "TODO" are left out so we never
 * render a link that goes nowhere.
 */
export const socialLinks = socialPlatforms
  .filter((platform) => isSet(business.socials[platform]))
  .map((platform) => ({ platform, href: business.socials[platform] }));
