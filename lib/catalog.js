/* =========================================================
   CATALOGUE
   ---------------------------------------------------------
   Single source of truth for categories, textures, option
   labels and products. Generated from lib/catalog-seed.json
   (kept locally, not committed); edit this file directly.

   PLACEHOLDER CONTENT: industry-standard example data to fill
   the site until the real catalogue, origins and options are
   confirmed. Every product has placeholder: true.
   Images: each product has three photos in
   /public/images/products, named after its slug:
   {slug}-model-1.jpg, {slug}-product.jpg, {slug}-model-2.jpg.
   A category's image is the first model photo of its first
   product.

   Prices: a number in CAD, or null to hide the price.
   Density is always a percentage, never inches.
   Options render on the product page in the order they are
   listed on each product, headed by `optionLabels`.
   ========================================================= */

/* ---------------------------------------------------------
   Product imagery
   --------------------------------------------------------- */

// [model-1, product, model-2]: gallery order on the product page
const productImages = (slug) => [
  `/images/products/${slug}-model-1.jpg`,
  `/images/products/${slug}-product.jpg`,
  `/images/products/${slug}-model-2.jpg`,
];

/* ---------------------------------------------------------
   Textures
   --------------------------------------------------------- */

export const textures = [
  { slug: "straight", name: "Straight", blurb: "sleek, silky and endlessly versatile" },
  { slug: "body-wave", name: "Body Wave", blurb: "soft S-shaped waves with natural volume" },
  {
    slug: "loose-wave",
    name: "Loose Wave",
    blurb: "relaxed, romantic waves that move beautifully",
  },
  { slug: "deep-wave", name: "Deep Wave", blurb: "defined, bouncy waves with rich texture" },
  { slug: "water-wave", name: "Water Wave", blurb: "glossy, wet-look waves full of movement" },
  {
    slug: "kinky-curly",
    name: "Kinky Curly",
    blurb: "tight, voluminous curls that blend with natural hair",
  },
];

/* ---------------------------------------------------------
   Categories
   --------------------------------------------------------- */

const categoryData = [
  {
    slug: "lace-front-wigs",
    name: "Lace Front Wigs",
    description: "Explore our premium lace front wigs, providing a natural, seamless hairline for a luxurious look.",
  },
  {
    slug: "full-lace-wigs",
    name: "Full Lace Wigs",
    description: "Lace from edge to edge, so you can part, braid and style your hair in any direction.",
  },
  {
    slug: "closure-wigs",
    name: "Closure Wigs",
    description: "Easy, low-maintenance wigs with a natural closure parting, perfect for everyday wear.",
  },
  {
    slug: "360-lace-wigs",
    name: "360 Lace Wigs",
    description: "Lace all around the perimeter for high ponytails and updos that look completely natural.",
  },
  {
    slug: "glueless-wigs",
    name: "Glueless Wigs",
    description: "Wear-and-go wigs with adjustable straps and combs. No glue, no fuss, ready in minutes.",
  },
  {
    slug: "raw-hair-bundles",
    name: "Raw Hair Bundles",
    description: "Unprocessed raw hair bundles for sew-ins and custom units, full from root to tip.",
  },
  {
    slug: "closures-frontals",
    name: "Closures & Frontals",
    description: "HD lace closures and frontals to complete your install with a flawless hairline.",
  },
  {
    slug: "clip-in-extensions",
    name: "Clip-In Extensions",
    description: "Instant length and volume you can add and remove yourself in minutes.",
  },
  {
    slug: "tape-in-extensions",
    name: "Tape-In Extensions",
    description: "Flat, seamless wefts that lie close to the scalp for a natural, long-wearing blend.",
  },
];

/* ---------------------------------------------------------
   Option headings (product page), keyed by option name
   --------------------------------------------------------- */

export const optionLabels = {
  lace: "Lace Size",
  texture: "Texture",
  bundles: "Bundles",
  length: "Length",
  density: "Density",
  color: "Color",
  capSize: "Cap Size",
  weight: "Weight",
  pack: "Pack",
};

/* ---------------------------------------------------------
   Products
   --------------------------------------------------------- */

const productData = [
  {
    slug: "straight-lace-front-wig",
    category: "lace-front-wigs",
    texture: "straight",
    name: "Straight Lace Front Wig",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our straight lace front wig is sleek, silky and endlessly versatile, finished for effortless elegance.",
    options: {
      lace: ["13x4 HD Lace", "13x6 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "13x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD transparent lace that melts into the skin",
      "Pre-plucked hairline with natural baby hair",
      "Bleached knots for an invisible part",
      "Adjustable straps and combs for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-lace-front-wig",
    category: "lace-front-wigs",
    texture: "body-wave",
    name: "Body Wave Lace Front Wig",
    shortName: "Body Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our body wave lace front wig is soft S-shaped waves with natural volume, finished for effortless elegance.",
    options: {
      lace: ["13x4 HD Lace", "13x6 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "13x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD transparent lace that melts into the skin",
      "Pre-plucked hairline with natural baby hair",
      "Bleached knots for an invisible part",
      "Adjustable straps and combs for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: true,
    price: null,
    placeholder: true,
  },
  {
    slug: "deep-wave-lace-front-wig",
    category: "lace-front-wigs",
    texture: "deep-wave",
    name: "Deep Wave Lace Front Wig",
    shortName: "Deep Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our deep wave lace front wig is defined, bouncy waves with rich texture, finished for effortless elegance.",
    options: {
      lace: ["13x4 HD Lace", "13x6 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "13x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD transparent lace that melts into the skin",
      "Pre-plucked hairline with natural baby hair",
      "Bleached knots for an invisible part",
      "Adjustable straps and combs for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "kinky-curly-lace-front-wig",
    category: "lace-front-wigs",
    texture: "kinky-curly",
    name: "Kinky Curly Lace Front Wig",
    shortName: "Kinky Curly",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our kinky curly lace front wig is tight, voluminous curls that blend with natural hair, finished for effortless elegance.",
    options: {
      lace: ["13x4 HD Lace", "13x6 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "13x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD transparent lace that melts into the skin",
      "Pre-plucked hairline with natural baby hair",
      "Bleached knots for an invisible part",
      "Adjustable straps and combs for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: true,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-full-lace-wig",
    category: "full-lace-wigs",
    texture: "straight",
    name: "Straight Full Lace Wig",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our straight full lace wig is sleek, silky and endlessly versatile, finished for effortless elegance.",
    options: {
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: { length: '20"', density: "180%", color: "Natural Black", capSize: "Medium" },
    details: [
      "Full HD lace cap, part anywhere",
      "Can be worn in high ponytails and braids",
      "Pre-plucked hairline with baby hair",
      "Breathable, lightweight cap construction",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: true,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-full-lace-wig",
    category: "full-lace-wigs",
    texture: "body-wave",
    name: "Body Wave Full Lace Wig",
    shortName: "Body Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our body wave full lace wig is soft S-shaped waves with natural volume, finished for effortless elegance.",
    options: {
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: { length: '20"', density: "180%", color: "Natural Black", capSize: "Medium" },
    details: [
      "Full HD lace cap, part anywhere",
      "Can be worn in high ponytails and braids",
      "Pre-plucked hairline with baby hair",
      "Breathable, lightweight cap construction",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "loose-wave-full-lace-wig",
    category: "full-lace-wigs",
    texture: "loose-wave",
    name: "Loose Wave Full Lace Wig",
    shortName: "Loose Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our loose wave full lace wig is relaxed, romantic waves that move beautifully, finished for effortless elegance.",
    options: {
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: { length: '20"', density: "180%", color: "Natural Black", capSize: "Medium" },
    details: [
      "Full HD lace cap, part anywhere",
      "Can be worn in high ponytails and braids",
      "Pre-plucked hairline with baby hair",
      "Breathable, lightweight cap construction",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-closure-wig",
    category: "closure-wigs",
    texture: "straight",
    name: "Straight Closure Wig",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our straight closure wig is sleek, silky and endlessly versatile, finished for effortless elegance.",
    options: {
      lace: ["4x4 HD Lace", "5x5 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "4x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD lace closure with a natural parting space",
      "Beginner friendly, quick to install",
      "Low maintenance, minimal leave-out",
      "Adjustable straps for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-closure-wig",
    category: "closure-wigs",
    texture: "body-wave",
    name: "Body Wave Closure Wig",
    shortName: "Body Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our body wave closure wig is soft S-shaped waves with natural volume, finished for effortless elegance.",
    options: {
      lace: ["4x4 HD Lace", "5x5 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "4x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD lace closure with a natural parting space",
      "Beginner friendly, quick to install",
      "Low maintenance, minimal leave-out",
      "Adjustable straps for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "water-wave-closure-wig",
    category: "closure-wigs",
    texture: "water-wave",
    name: "Water Wave Closure Wig",
    shortName: "Water Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our water wave closure wig is glossy, wet-look waves full of movement, finished for effortless elegance.",
    options: {
      lace: ["4x4 HD Lace", "5x5 HD Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "4x4 HD Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "HD lace closure with a natural parting space",
      "Beginner friendly, quick to install",
      "Low maintenance, minimal leave-out",
      "Adjustable straps for a secure fit",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: true,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-360-lace-wig",
    category: "360-lace-wigs",
    texture: "straight",
    name: "Straight 360 Lace Wig",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our straight 360 lace wig is sleek, silky and endlessly versatile, finished for effortless elegance.",
    options: {
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: { length: '20"', density: "180%", color: "Natural Black", capSize: "Medium" },
    details: [
      "Lace around the full perimeter of the cap",
      "Natural-looking high ponytails and updos",
      "Pre-plucked hairline with baby hair",
      "Adjustable straps and combs",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-360-lace-wig",
    category: "360-lace-wigs",
    texture: "body-wave",
    name: "Body Wave 360 Lace Wig",
    shortName: "Body Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our body wave 360 lace wig is soft S-shaped waves with natural volume, finished for effortless elegance.",
    options: {
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: { length: '20"', density: "180%", color: "Natural Black", capSize: "Medium" },
    details: [
      "Lace around the full perimeter of the cap",
      "Natural-looking high ponytails and updos",
      "Pre-plucked hairline with baby hair",
      "Adjustable straps and combs",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "deep-wave-360-lace-wig",
    category: "360-lace-wigs",
    texture: "deep-wave",
    name: "Deep Wave 360 Lace Wig",
    shortName: "Deep Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our deep wave 360 lace wig is defined, bouncy waves with rich texture, finished for effortless elegance.",
    options: {
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: { length: '20"', density: "180%", color: "Natural Black", capSize: "Medium" },
    details: [
      "Lace around the full perimeter of the cap",
      "Natural-looking high ponytails and updos",
      "Pre-plucked hairline with baby hair",
      "Adjustable straps and combs",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-glueless-wig",
    category: "glueless-wigs",
    texture: "straight",
    name: "Straight Glueless Wig",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our straight glueless wig is sleek, silky and endlessly versatile, finished for effortless elegance.",
    options: {
      lace: ["5x5 Pre-Cut Lace", "6x4 Pre-Cut Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "5x5 Pre-Cut Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "Wear-and-go: no glue or adhesive needed",
      "Pre-cut lace and pre-plucked hairline",
      "Elastic band and adjustable straps",
      "Ready to wear straight out of the box",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "loose-wave-glueless-wig",
    category: "glueless-wigs",
    texture: "loose-wave",
    name: "Loose Wave Glueless Wig",
    shortName: "Loose Wave",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our loose wave glueless wig is relaxed, romantic waves that move beautifully, finished for effortless elegance.",
    options: {
      lace: ["5x5 Pre-Cut Lace", "6x4 Pre-Cut Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "5x5 Pre-Cut Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "Wear-and-go: no glue or adhesive needed",
      "Pre-cut lace and pre-plucked hairline",
      "Elastic band and adjustable straps",
      "Ready to wear straight out of the box",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: true,
    price: null,
    placeholder: true,
  },
  {
    slug: "kinky-curly-glueless-wig",
    category: "glueless-wigs",
    texture: "kinky-curly",
    name: "Kinky Curly Glueless Wig",
    shortName: "Kinky Curly",
    origin: "Brazilian",
    grade: "Virgin",
    description: "Crafted from 100% ethically sourced human hair, our kinky curly glueless wig is tight, voluminous curls that blend with natural hair, finished for effortless elegance.",
    options: {
      lace: ["5x5 Pre-Cut Lace", "6x4 Pre-Cut Lace"],
      length: ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      density: ["150%", "180%", "200%", "250%"],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
      capSize: ["Small", "Medium", "Large"],
    },
    defaults: {
      lace: "5x5 Pre-Cut Lace",
      length: '20"',
      density: "180%",
      color: "Natural Black",
      capSize: "Medium",
    },
    details: [
      "Wear-and-go: no glue or adhesive needed",
      "Pre-cut lace and pre-plucked hairline",
      "Elastic band and adjustable straps",
      "Ready to wear straight out of the box",
      "100% human hair",
      "Can be coloured and heat styled",
      "Lasts 1–2 years or more with proper care",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-raw-hair-bundle",
    category: "raw-hair-bundles",
    texture: "straight",
    name: "Straight Raw Hair Bundles",
    shortName: "Straight",
    origin: "Vietnamese",
    grade: "Raw",
    description: "Single-donor raw straight hair, sleek, silky and endlessly versatile. Cuticles intact and aligned for a full, tangle-free finish.",
    options: {
      bundles: ["1 Bundle", "3 Bundles", "4 Bundles"],
      length: ['10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }],
    },
    defaults: { bundles: "3 Bundles", length: '18"', color: "Natural Black" },
    details: [
      "Unprocessed raw hair, cuticles aligned",
      "Approximately 100g per bundle",
      "Double machine weft, minimal shedding",
      "Full from root to tip",
      "Can be bleached, coloured and heat styled",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-raw-hair-bundle",
    category: "raw-hair-bundles",
    texture: "body-wave",
    name: "Body Wave Raw Hair Bundles",
    shortName: "Body Wave",
    origin: "Vietnamese",
    grade: "Raw",
    description: "Single-donor raw body wave hair, soft S-shaped waves with natural volume. Cuticles intact and aligned for a full, tangle-free finish.",
    options: {
      bundles: ["1 Bundle", "3 Bundles", "4 Bundles"],
      length: ['10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }],
    },
    defaults: { bundles: "3 Bundles", length: '18"', color: "Natural Black" },
    details: [
      "Unprocessed raw hair, cuticles aligned",
      "Approximately 100g per bundle",
      "Double machine weft, minimal shedding",
      "Full from root to tip",
      "Can be bleached, coloured and heat styled",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "deep-wave-raw-hair-bundle",
    category: "raw-hair-bundles",
    texture: "deep-wave",
    name: "Deep Wave Raw Hair Bundles",
    shortName: "Deep Wave",
    origin: "Vietnamese",
    grade: "Raw",
    description: "Single-donor raw deep wave hair, defined, bouncy waves with rich texture. Cuticles intact and aligned for a full, tangle-free finish.",
    options: {
      bundles: ["1 Bundle", "3 Bundles", "4 Bundles"],
      length: ['10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }],
    },
    defaults: { bundles: "3 Bundles", length: '18"', color: "Natural Black" },
    details: [
      "Unprocessed raw hair, cuticles aligned",
      "Approximately 100g per bundle",
      "Double machine weft, minimal shedding",
      "Full from root to tip",
      "Can be bleached, coloured and heat styled",
    ],
    featured: true,
    price: null,
    placeholder: true,
  },
  {
    slug: "kinky-curly-raw-hair-bundle",
    category: "raw-hair-bundles",
    texture: "kinky-curly",
    name: "Kinky Curly Raw Hair Bundles",
    shortName: "Kinky Curly",
    origin: "Vietnamese",
    grade: "Raw",
    description: "Single-donor raw kinky curly hair, tight, voluminous curls that blend with natural hair. Cuticles intact and aligned for a full, tangle-free finish.",
    options: {
      bundles: ["1 Bundle", "3 Bundles", "4 Bundles"],
      length: ['10"', '12"', '14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }],
    },
    defaults: { bundles: "3 Bundles", length: '18"', color: "Natural Black" },
    details: [
      "Unprocessed raw hair, cuticles aligned",
      "Approximately 100g per bundle",
      "Double machine weft, minimal shedding",
      "Full from root to tip",
      "Can be bleached, coloured and heat styled",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "hd-lace-closure",
    category: "closures-frontals",
    texture: "straight",
    name: "HD Lace Closure",
    shortName: "HD Closure",
    origin: "Brazilian",
    grade: "Virgin",
    description: "An ultra-thin HD lace closure that melts into every skin tone, pre-plucked for a natural hairline straight out of the pack.",
    options: {
      lace: ["4x4 HD Lace", "5x5 HD Lace"],
      texture: ["Straight", "Body Wave", "Loose Wave", "Deep Wave"],
      length: ['12"', '14"', '16"', '18"', '20"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }],
    },
    defaults: { lace: "4x4 HD Lace", texture: "Straight", length: '16"', color: "Natural Black" },
    details: [
      "Ultra-thin HD Swiss lace",
      "Pre-plucked hairline with baby hair",
      "Bleached knots",
      "Matches our bundles in every texture",
      "100% human hair",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "hd-lace-frontal",
    category: "closures-frontals",
    texture: "straight",
    name: "HD Lace Frontal",
    shortName: "HD Frontal",
    origin: "Brazilian",
    grade: "Virgin",
    description: "An ultra-thin HD lace frontal that melts into every skin tone, pre-plucked for a natural hairline straight out of the pack.",
    options: {
      lace: ["13x4 HD Lace", "13x6 HD Lace"],
      texture: ["Straight", "Body Wave", "Loose Wave", "Deep Wave"],
      length: ['12"', '14"', '16"', '18"', '20"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }],
    },
    defaults: { lace: "13x4 HD Lace", texture: "Straight", length: '16"', color: "Natural Black" },
    details: [
      "Ultra-thin HD Swiss lace",
      "Pre-plucked hairline with baby hair",
      "Bleached knots",
      "Matches our bundles in every texture",
      "100% human hair",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-clip-in-extensions",
    category: "clip-in-extensions",
    texture: "straight",
    name: "Straight Clip-In Extensions",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Remy",
    description: "Add instant length and volume with straight clip-ins that are sleek, silky and endlessly versatile. On in minutes, off at night.",
    options: {
      weight: ["120g (7 pieces)", "160g (8 pieces)", "220g (10 pieces)"],
      length: ['16"', '18"', '20"', '22"', '24"'],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
    },
    defaults: { weight: "160g (8 pieces)", length: '20"', color: "Natural Black" },
    details: [
      "100% Remy human hair, cuticles aligned",
      "Lace weft with silent snap clips",
      "Removable at home, no salon needed",
      "Can be coloured and heat styled",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-clip-in-extensions",
    category: "clip-in-extensions",
    texture: "body-wave",
    name: "Body Wave Clip-In Extensions",
    shortName: "Body Wave",
    origin: "Brazilian",
    grade: "Remy",
    description: "Add instant length and volume with body wave clip-ins that are soft S-shaped waves with natural volume. On in minutes, off at night.",
    options: {
      weight: ["120g (7 pieces)", "160g (8 pieces)", "220g (10 pieces)"],
      length: ['16"', '18"', '20"', '22"', '24"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
    },
    defaults: { weight: "160g (8 pieces)", length: '20"', color: "Natural Black" },
    details: [
      "100% Remy human hair, cuticles aligned",
      "Lace weft with silent snap clips",
      "Removable at home, no salon needed",
      "Can be coloured and heat styled",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "kinky-curly-clip-in-extensions",
    category: "clip-in-extensions",
    texture: "kinky-curly",
    name: "Kinky Curly Clip-In Extensions",
    shortName: "Kinky Curly",
    origin: "Brazilian",
    grade: "Remy",
    description: "Add instant length and volume with kinky curly clip-ins that are tight, voluminous curls that blend with natural hair. On in minutes, off at night.",
    options: {
      weight: ["120g (7 pieces)", "160g (8 pieces)", "220g (10 pieces)"],
      length: ['16"', '18"', '20"', '22"', '24"'],
      color: [{ name: "Natural Black", hex: "#1f1b18" }, { name: "Dark Brown", hex: "#3d2010" }],
    },
    defaults: { weight: "160g (8 pieces)", length: '20"', color: "Natural Black" },
    details: [
      "100% Remy human hair, cuticles aligned",
      "Lace weft with silent snap clips",
      "Removable at home, no salon needed",
      "Can be coloured and heat styled",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "straight-tape-in-extensions",
    category: "tape-in-extensions",
    texture: "straight",
    name: "Straight Tape-In Extensions",
    shortName: "Straight",
    origin: "Brazilian",
    grade: "Remy",
    description: "Seamless straight tape-ins that lie flat against the scalp, sleek, silky and endlessly versatile.",
    options: {
      pack: ["20 Pieces (50g)", "40 Pieces (100g)"],
      length: ['16"', '18"', '20"', '22"', '24"'],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
    },
    defaults: { pack: "40 Pieces (100g)", length: '20"', color: "Natural Black" },
    details: [
      "100% Remy human hair",
      "Medical-grade tape, reusable with re-taping",
      "Thin, flat wefts for an undetectable blend",
      "Lasts 6–8 weeks per install",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
  {
    slug: "body-wave-tape-in-extensions",
    category: "tape-in-extensions",
    texture: "body-wave",
    name: "Body Wave Tape-In Extensions",
    shortName: "Body Wave",
    origin: "Brazilian",
    grade: "Remy",
    description: "Seamless body wave tape-ins that lie flat against the scalp, soft S-shaped waves with natural volume.",
    options: {
      pack: ["20 Pieces (50g)", "40 Pieces (100g)"],
      length: ['16"', '18"', '20"', '22"', '24"'],
      color: [
        { name: "Natural Black", hex: "#1f1b18" },
        { name: "Dark Brown", hex: "#3d2010" },
        { name: "613 Blonde", hex: "#e6cf9a" },
      ],
    },
    defaults: { pack: "40 Pieces (100g)", length: '20"', color: "Natural Black" },
    details: [
      "100% Remy human hair",
      "Medical-grade tape, reusable with re-taping",
      "Thin, flat wefts for an undetectable blend",
      "Lasts 6–8 weeks per install",
    ],
    featured: false,
    price: null,
    placeholder: true,
  },
];

export const products = productData.map((product) => ({
  ...product,
  images: productImages(product.slug),
}));

export const categories = categoryData.map((category) => ({
  ...category,
  image: products.find((p) => p.category === category.slug).images[0],
}));

/* ---------------------------------------------------------
   Prices are hidden for now: product cards and pages say
   "Price on request" until this is switched on.
   --------------------------------------------------------- */

export const showPrices = false;

/** True when a product should show "Price on request" instead of a price */
export const isPriceOnRequest = (product) => !showPrices || product.price === null;

/* ---------------------------------------------------------
   Helpers
   --------------------------------------------------------- */

export const getCategory = (slug) => categories.find((c) => c.slug === slug);

export const getProductsByCategory = (slug) =>
  products.filter((p) => p.category === slug);

export const getProduct = (category, slug) =>
  products.find((p) => p.category === category && p.slug === slug);

export const getTexture = (slug) => textures.find((t) => t.slug === slug);

export const getFeaturedProducts = () => products.filter((p) => p.featured);

export const categoryPath = (category) => `/products/${category}`;

export const productPath = (product) => `/products/${product.category}/${product.slug}`;
