export const business = {
  name: "Ma Hair",
  tagline: "Modern & Refined",
  location: "South Gate Plaza, 2nd Floor, Shop No. 201, Bole, Addis Ababa, Ethiopia",
  locationShort: "Bole, Addis Ababa",
  addressLines: [
    "South Gate Plaza, 2nd Floor",
    "Shop No. 201, Bole",
    "Addis Ababa, Ethiopia",
  ],
  mapQuery: "South Gate Plaza, Bole, Addis Ababa, Ethiopia", // Google Maps search
  hours: "TODO",                    // e.g. "Mon–Sat, 9:00–19:00"
  phoneDisplay: "0911 87 30 27",
  phoneE164: "+251911873027",       // also used for WhatsApp (wa.me/251911873027)
  email: "TODO",
  domain: "https://mahumanhair.com",
  // Telegram link target: an @username, or for now the phone number
  // (t.me/+251911873027 opens a chat with that number)
  telegramUsername: "+251911873027",
  // Full profile URLs
  socials: {
    instagram: "https://www.instagram.com/ma_human_hair",
    facebook: "TODO",
    tiktok: "TODO",
  },
};


/* ---------------------------------------------------------
   Policy copy (product-page and contact-page accordions)
   PLACEHOLDER until the store confirms pickup and delivery,
   processing time, returns and care instructions.
   --------------------------------------------------------- */

export const faq = {
  shipping:
    "Visit us at South Gate Plaza in Bole, Addis Ababa, to collect your piece, or ask about delivery when you order. Delivery areas and timing are confirmed with you in chat.",
  processingTime:
    "Ready-made pieces are usually ready within 1–3 days. Made-to-order pieces take longer; we confirm your timeline in chat when you order.",
  returns:
    "Because every piece is personal, we can only accept returns or exchanges on unworn hair with the lace uncut, within 7 days. Made-to-order and customised units are final sale. Message us first so we can help.",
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
 * Direct contact links. Each is null until its detail is set
 * (not "TODO"), so the UI hides it instead of linking nowhere.
 */
const digits = (value) => value.replace(/[^\d]/g, "");
export const contactLinks = {
  telegram: isSet(business.telegramUsername)
    ? `https://t.me/${business.telegramUsername.replace(/^@/, "")}`
    : null,
  whatsapp: isSet(business.phoneE164) ? `https://wa.me/${digits(business.phoneE164)}` : null,
  phone: isSet(business.phoneE164) ? `tel:${business.phoneE164}` : null,
  email: isSet(business.email) ? `mailto:${business.email}` : null,
};

export const hasHours = isSet(business.hours);

/** Google Maps embed (no API key needed) and directions link */
export const mapLinks = {
  embed: `https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`,
  directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapQuery)}`,
};

/**
 * Social profiles with full URLs, in display order.
 * Platforms still set to "TODO" are left out so we never
 * render a link that goes nowhere.
 */
export const socialLinks = socialPlatforms
  .filter((platform) => isSet(business.socials[platform]))
  .map((platform) => ({ platform, href: business.socials[platform] }));
