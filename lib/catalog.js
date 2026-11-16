/* =========================================================
   RUTH — CATALOGUE
   ---------------------------------------------------------
   Single source of truth for categories and products.

   PLACEHOLDER CONTENT: product names, copy, options and
   photography are stand-ins until Ruth supplies the real
   product list and photos. Every image path below points to a
   file that exists in /public/images. When real photos arrive,
   swap the paths in `placeholders` (or per product).

   Prices: a number in CAD, or null to hide the price.
   Density is always a percentage, never inches.
   ========================================================= */

/* ---------------------------------------------------------
   Placeholder imagery (existing files in /public/images)
   --------------------------------------------------------- */

const placeholders = {
  straight: "/images/models/Human Hair Model 1 - Straight Hair.png",
  wavy: "/images/models/Human Hair Model 2 - Wavy Hair.png",
  curly: "/images/models/Human Hair Model 3 - Curly Hair.png",
  deepWave: "/images/models/Deep Waves Hair Model.png",
  softWaves: "/images/models/Soft Waves Hair Model.png",
  softWavesPortrait: "/images/models/Soft Waves Romantic Luxury Portrait.png",
  curlyPortrait: "/images/models/Specific Model Portrait.png",
  productShot: "/images/products/Deep Curls Hair Product Design.png",
};

// Three images per product: model, product shot, second model
const imagesByTexture = {
  straight: [placeholders.straight, placeholders.productShot, placeholders.softWaves],
  "body-wave": [placeholders.wavy, placeholders.productShot, placeholders.softWavesPortrait],
  "deep-wave": [placeholders.deepWave, placeholders.productShot, placeholders.curlyPortrait],
  "loose-wave": [placeholders.softWavesPortrait, placeholders.productShot, placeholders.softWaves],
  curly: [placeholders.curly, placeholders.productShot, placeholders.curlyPortrait],
};

/* ---------------------------------------------------------
   Textures
   --------------------------------------------------------- */

export const textures = [
  { slug: "straight", name: "Straight" },
  { slug: "body-wave", name: "Body Wave" },
  { slug: "deep-wave", name: "Deep Wave" },
  { slug: "loose-wave", name: "Loose Wave" },
  { slug: "curly", name: "Curly" },
];

/* ---------------------------------------------------------
   Categories
   --------------------------------------------------------- */

export const categories = [
  {
    slug: "lace-front-wigs",
    name: "Lace Front Wigs",
    description:
      "A natural hairline with lace at the front only. Effortless to wear, with the freedom to part and style away from the face.",
    image: placeholders.deepWave,
  },
  {
    slug: "full-lace-wigs",
    name: "Full Lace Wigs",
    description:
      "Lace across the entire cap for complete styling freedom: high ponytails, updos and a part anywhere you choose.",
    image: placeholders.curly,
  },
  {
    slug: "closure-wigs",
    name: "Closure Wigs",
    description:
      "A lace closure at the crown for a seamless, low-maintenance finish. Beginner-friendly and ready to wear.",
    image: placeholders.straight,
  },
  {
    slug: "raw-hair-bundles",
    name: "Raw Hair Bundles",
    description:
      "Unprocessed, single-donor hair with natural movement and lasting strength. Sold in sets for full, even installs.",
    image: placeholders.productShot,
  },
  {
    slug: "clip-in-extensions",
    name: "Clip-In Extensions",
    description:
      "Instant length and volume in minutes. Clip in for the day and remove at night, with no commitment.",
    image: placeholders.softWaves,
  },
  {
    slug: "tape-in-extensions",
    name: "Tape-In Extensions",
    description:
      "Flat, discreet wefts that blend invisibly with your own hair and last for weeks between re-applications.",
    image: placeholders.softWavesPortrait,
  },
];

/* ---------------------------------------------------------
   Shared option sets
   --------------------------------------------------------- */

const colors = {
  naturalBlack: { name: "Natural Black", hex: "#2b2b2b" },
  brown: { name: "Brown", hex: "#3d2010" },
};

const wigOptions = {
  length: ['12"', '16"', '18"', '20"', '22"'],
  density: ["150%", "180%", "200%", "240%"],
  color: [colors.naturalBlack, colors.brown],
  capSize: ["Small", "Medium", "Large"],
};
const wigDefaults = { length: '18"', density: "180%", color: "Natural Black", capSize: "Medium" };

const bundleOptions = {
  length: ['14"', '16"', '18"', '20"', '22"', '24"'],
  color: [colors.naturalBlack, colors.brown],
};
const bundleDefaults = { length: '18"', color: "Natural Black" };

const extensionOptions = {
  length: ['14"', '16"', '18"', '20"', '22"'],
  color: [colors.naturalBlack, colors.brown],
};
const extensionDefaults = { length: '18"', color: "Natural Black" };

/* ---------------------------------------------------------
   Products
   --------------------------------------------------------- */

const wig = ({ slug, category, name, texture, description, details }) => ({
  slug,
  category,
  name,
  texture,
  description,
  images: imagesByTexture[texture],
  price: null,
  options: wigOptions,
  defaults: wigDefaults,
  details,
});

export const products = [
  // Lace Front Wigs
  wig({
    slug: "straight-lace-front-wig",
    category: "lace-front-wigs",
    name: "Straight Lace Front Wig",
    texture: "straight",
    description:
      "Crafted from 100% ethically sourced human hair, this sleek straight lace front wig features a natural lace hairline for polished, everyday elegance.",
    details: ["100% virgin human hair", "HD transparent lace", "Pre-plucked hairline with baby hairs", "Can be coloured and heat styled"],
  }),
  wig({
    slug: "body-wave-lace-front-wig",
    category: "lace-front-wigs",
    name: "Body Wave Lace Front Wig",
    texture: "body-wave",
    description:
      "Crafted from 100% ethically sourced human hair, our body wave lace front wig features a natural lace hairline for effortless elegance.",
    details: ["100% virgin human hair", "HD transparent lace", "Pre-plucked hairline with baby hairs", "Soft, defined waves that hold their shape"],
  }),
  wig({
    slug: "deep-wave-lace-front-wig",
    category: "lace-front-wigs",
    name: "Deep Wave Lace Front Wig",
    texture: "deep-wave",
    description:
      "Rich, defined deep waves on a natural lace hairline. Full-bodied texture crafted from ethically sourced human hair.",
    details: ["100% virgin human hair", "HD transparent lace", "Pre-plucked hairline with baby hairs", "Defined pattern from root to tip"],
  }),

  // Full Lace Wigs
  wig({
    slug: "straight-full-lace-wig",
    category: "full-lace-wigs",
    name: "Straight Full Lace Wig",
    texture: "straight",
    description:
      "Silky straight hair on an all-lace cap. Part it anywhere and wear it up, down or in a high ponytail.",
    details: ["100% virgin human hair", "Full lace cap", "Part anywhere", "Can be coloured and heat styled"],
  }),
  wig({
    slug: "body-wave-full-lace-wig",
    category: "full-lace-wigs",
    name: "Body Wave Full Lace Wig",
    texture: "body-wave",
    description:
      "Soft, romantic body waves on an all-lace cap, made for versatile styling from sleek updos to loose, natural movement.",
    details: ["100% virgin human hair", "Full lace cap", "Part anywhere", "Soft waves with natural bounce"],
  }),
  wig({
    slug: "deep-wave-full-lace-wig",
    category: "full-lace-wigs",
    name: "Deep Wave Full Lace Wig",
    texture: "deep-wave",
    description:
      "Voluminous deep waves with the freedom of a full lace cap. Natural-looking from every angle, including updos.",
    details: ["100% virgin human hair", "Full lace cap", "Part anywhere", "Defined pattern from root to tip"],
  }),

  // Closure Wigs
  wig({
    slug: "straight-closure-wig",
    category: "closure-wigs",
    name: "Straight Closure Wig",
    texture: "straight",
    description:
      "A sleek straight unit with a lace closure for a seamless crown. Ready to wear, low maintenance and beginner-friendly.",
    details: ["100% virgin human hair", "5x5 HD lace closure", "Pre-plucked parting", "Glueless-friendly fit"],
  }),
  wig({
    slug: "body-wave-closure-wig",
    category: "closure-wigs",
    name: "Body Wave Closure Wig",
    texture: "body-wave",
    description:
      "Effortless body waves with a lace closure at the crown, designed for easy, everyday wear with a natural finish.",
    details: ["100% virgin human hair", "5x5 HD lace closure", "Pre-plucked parting", "Glueless-friendly fit"],
  }),
  wig({
    slug: "deep-wave-closure-wig",
    category: "closure-wigs",
    name: "Deep Wave Closure Wig",
    texture: "deep-wave",
    description:
      "Full, defined deep waves finished with a lace closure. Volume and texture without the upkeep.",
    details: ["100% virgin human hair", "5x5 HD lace closure", "Pre-plucked parting", "Glueless-friendly fit"],
  }),

  // Raw Hair Bundles
  {
    slug: "raw-straight-bundles",
    category: "raw-hair-bundles",
    name: "Raw Straight Bundles",
    texture: "straight",
    description:
      "Unprocessed single-donor straight hair with a natural lustre. Durable, long-lasting and sold as a set of three bundles.",
    images: imagesByTexture.straight,
    price: null,
    options: bundleOptions,
    defaults: bundleDefaults,
    details: ["Raw, unprocessed single-donor hair", "Set of 3 bundles", "Minimal shedding and tangling", "Can be coloured and heat styled"],
  },
  {
    slug: "raw-curly-bundles",
    category: "raw-hair-bundles",
    name: "Raw Curly Bundles",
    texture: "curly",
    description:
      "Raw single-donor hair with a soft, springy curl pattern. Sold as a set of three bundles for a full, even install.",
    images: imagesByTexture.curly,
    price: null,
    options: bundleOptions,
    defaults: bundleDefaults,
    details: ["Raw, unprocessed single-donor hair", "Set of 3 bundles", "Minimal shedding and tangling", "Defined curl that lasts"],
  },

  // Clip-In Extensions
  {
    slug: "loose-wave-clip-in-extensions",
    category: "clip-in-extensions",
    name: "Loose Wave Clip-In Extensions",
    texture: "loose-wave",
    description:
      "Soft loose waves that clip in within minutes for instant length and volume, then come out at night.",
    images: imagesByTexture["loose-wave"],
    price: null,
    options: extensionOptions,
    defaults: extensionDefaults,
    details: ["100% human hair", "7-piece set", "Seamless lace-backed clips", "Can be coloured and heat styled"],
  },

  // Tape-In Extensions
  {
    slug: "body-wave-tape-in-extensions",
    category: "tape-in-extensions",
    name: "Body Wave Tape-In Extensions",
    texture: "body-wave",
    description:
      "Flat, discreet body wave wefts that blend invisibly with your own hair and last for weeks between re-applications.",
    images: imagesByTexture["body-wave"],
    price: null,
    options: extensionOptions,
    defaults: extensionDefaults,
    details: ["100% human hair", "20 pieces per pack", "Reusable with new tape", "Lies flat and invisible"],
  },
];

/* ---------------------------------------------------------
   Helpers
   --------------------------------------------------------- */

export const getCategory = (slug) => categories.find((c) => c.slug === slug);

export const getProductsByCategory = (slug) =>
  products.filter((p) => p.category === slug);

export const getProduct = (category, slug) =>
  products.find((p) => p.category === category && p.slug === slug);

export const getTexture = (slug) => textures.find((t) => t.slug === slug);

export const categoryPath = (category) => `/products/${category}`;

export const productPath = (product) => `/products/${product.category}/${product.slug}`;
