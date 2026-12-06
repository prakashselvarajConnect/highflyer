/** Builds an optimised Unsplash CDN URL. Swap for local /images/... paths later. */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1600`;

export const images = {
  aboutMain: unsplash("1502739423516-a7da6332f56f"),
  aboutInstall: unsplash("1504307651254-35680f356dfd"),
  cta: unsplash("1519608487953-e999c86e7455"),
};

/* ------------------------------------------------------------------ */
/* Hero keywords – the hero slider rotates through these automatically */
/* ------------------------------------------------------------------ */

export type SignType = {
  keyword: string;
  description: string;
  image: string;
  alt: string;
};

export const signTypes: SignType[] = [
  {
    keyword: "LED 3D Sign Boards",
    description:
      "Bold, illuminated 3D letters powered by long-life LED modules that keep your storefront glowing and visible from a distance, day and night.",
    image: unsplash("1772930267211-1e47aa191df3"),
    alt: "Large illuminated 3D letter sign lit up at night",
  },
  {
    keyword: "Aluminium Channel Letters",
    description:
      "Rust-proof, precision-fabricated aluminium channel letters in front-lit, back-lit or halo-lit styles for a premium building facade.",
    image: unsplash("1502739423516-a7da6332f56f"),
    alt: "Brushed metal channel letters mounted on a slatted wall",
  },
  {
    keyword: "Acrylic Sign Boards",
    description:
      "Laser-cut acrylic boards with a glossy, modern finish, ideal for shopfronts, receptions, offices and indoor branding.",
    image: unsplash("1693259074195-4235f7946471"),
    alt: "Acrylic projecting sign box mounted on a brick building",
  },
  {
    keyword: "Neon Sign Boards",
    description:
      "Custom flexible LED-neon signs in any colour, font or shape that give cafés, shops and events an unforgettable glow.",
    image: unsplash("1785285200856-a4d37513a61f"),
    alt: "Street lined with bright neon signs at night",
  },
  {
    keyword: "Pylon Sign Boards",
    description:
      "Tall, free-standing pylon and totem signs that guide customers to your business from the roadside, highway and parking areas.",
    image: unsplash("1769098554463-99ebb913c3b7"),
    alt: "Illuminated pylon sign standing on a pole against the sky",
  },
];

/* ------------------------------------------------------------------ */
/* Statistics                                                          */
/* ------------------------------------------------------------------ */

export type Stat = { value: number; suffix: string; label: string };

// Placeholder figures – update with the company's real numbers.
export const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Years of Experience" },
  { value: 2500, suffix: "+", label: "Completed Projects" },
  { value: 1200, suffix: "+", label: "Happy Customers" },
  { value: 60, suffix: "+", label: "Professional Team" },
];

/* ------------------------------------------------------------------ */
/* Before / after comparison slider                                    */
/* ------------------------------------------------------------------ */

export type Transformation = {
  /**
   * Real photos of one of your projects (same shop, same angle), e.g. "/images/before-shop.jpg".
   * Leave both empty to show the built-in illustrated storefront: a flat painted board
   * that turns into illuminated 3D letters.
   */
  before?: string;
  after?: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
};

// Same store, same angle. "after" is an Unsplash photo (free licence); "before" is that photo
// edited to show a plain unlit printed board. Swap for a real pair from one of your own projects.
export const transformation: Transformation = {
  before: "/images/transformation/before.jpg",
  after: "/images/transformation/after.jpg",
  beforeAlt: "Before: S.K. Market at night with a plain, unlit printed flex name board that is hard to read",
  afterAlt: "After: the same S.K. Market storefront with bright illuminated 3D LED letters on the dark fascia",
  beforeLabel: "Before · 2D Board",
  afterLabel: "After · 3D LED",
};

/* ------------------------------------------------------------------ */
/* Pricing estimator                                                   */
/* ------------------------------------------------------------------ */
/*
 * Budget = area (sq ft) × rate × lighting × installation height × quantity,
 * shown as a range from (1 - low) to (1 + high) of that figure.
 * PLACEHOLDER RATES – set these to your real per-sq-ft prices (₹).
 */

export const pricing = {
  rangeLow: 0.15, // range starts 15% below the estimate
  rangeHigh: 0.2, // and ends 20% above it
  minimumCharge: 3000, // smallest job you take on (₹)
  types: [
    { id: "led-acrylic", label: "LED Acrylic Sign Board", rate: 650, lit: true },
    { id: "3d-acrylic", label: "3D Acrylic Letters", rate: 900, lit: true },
    { id: "acp-3d", label: "ACP Board with 3D Letters", rate: 750, lit: true },
    { id: "glow-sign", label: "Glow Sign Board (Flex)", rate: 280, lit: true },
    { id: "neon", label: "Neon Sign", rate: 1500, lit: true },
    { id: "digital", label: "Digital LED Display", rate: 3500, lit: false },
  ],
  lighting: [
    { id: "front", label: "Front-lit", factor: 1 },
    { id: "back", label: "Back-lit / Halo", factor: 1.15 },
    { id: "none", label: "Non-lit", factor: 0.7 },
  ],
  heights: [
    { id: "ground", label: "Ground / 1st floor", factor: 1 },
    { id: "mid", label: "2nd – 3rd floor", factor: 1.1 },
    { id: "high", label: "4th floor and above / rooftop", factor: 1.25 },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Client brands ("Trusted by growing brands" strip)                   */
/* ------------------------------------------------------------------ */

export type Brand = {
  name: string;
  /** Brand colour: the logo is painted in it (tint mode) and the fallback wordmark uses it */
  color: string;
  /** Lettering style for the fallback wordmark, shown until the logo file exists */
  style: "sans" | "serif" | "italic" | "wide";
  /**
   * Logo file in /public (transparent PNG or SVG works best).
   * Until the file exists, the coloured wordmark is shown instead.
   */
  logo?: string;
  /**
   * "tint" (default): logo shape painted in `color`, so dark logos stay visible on the dark background.
   * "original": logo shown with its own colours, for multi-colour logos.
   */
  logoMode?: "tint" | "original";
};

// Clients from the reference design. Colours are best guesses: set each to the brand's real colour.
export const brands: Brand[] = [
  { name: "Assetz", color: "#7cc4f0", style: "sans", logo: "/images/brands/assetz.png" },
  { name: "Sora & Saki", color: "#e8e2d4", style: "serif", logo: "/images/brands/sora-saki.png" },
  { name: "Arrow", color: "#f2f2f2", style: "wide", logo: "/images/brands/arrow.png" },
  { name: "Buffetly", color: "#f5b942", style: "italic", logo: "/images/brands/buffetly.png" },
];

/* ------------------------------------------------------------------ */
/* Industries ("Signage Solutions for Every Industry" 3D carousel)     */
/* ------------------------------------------------------------------ */

/** Sign lettering styles, rendered by components/ui/SignFace.tsx */
export type SignLook =
  | "gold-3d"
  | "steel"
  | "neon-script"
  | "neon-cyan"
  | "clinic"
  | "grand"
  | "red-box"
  | "halo"
  | "glow";

export type Industry = {
  title: string;
  text: string;
  /** Lettering shown on the card's sign face */
  sign: string;
  look: SignLook;
};

export const industries: Industry[] = [
  { title: "Retail & Showrooms", text: "Storefront signs, fascia and display branding", sign: "BOUTIQUE", look: "gold-3d" },
  { title: "Corporate Offices", text: "Reception signs and office branding", sign: "CORPORATE", look: "steel" },
  { title: "Restaurants & Cafés", text: "Menu boards, neon and outdoor signs", sign: "Café", look: "neon-script" },
  { title: "Healthcare", text: "Hospital signs and directional signage", sign: "CLINIC", look: "clinic" },
  { title: "Hotels & Hospitality", text: "Premium branding and guest navigation", sign: "THE GRAND", look: "grand" },
  { title: "Commercial Buildings", text: "Facade cladding and building identification", sign: "TOWER", look: "red-box" },
  { title: "Education", text: "School, college and coaching campus signage", sign: "ACADEMY", look: "halo" },
  { title: "Fitness & Wellness", text: "Gym, spa and studio branding", sign: "FIT", look: "glow" },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  /** Used as the anchor id on the /services page, e.g. /services#neon-signage */
  slug: string;
  title: string;
  description: string;
  image: string;
  tag: string;
  /** Short selling points shown on the /services page. Placeholder copy: review before launch. */
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "led-sign-boards",
    title: "LED Sign Boards",
    description:
      "Energy-efficient, ultra-bright LED boards that keep your brand visible around the clock in any weather.",
    image: unsplash("1769098554463-99ebb913c3b7"),
    tag: "Illuminated",
    highlights: ["Low power consumption", "Weatherproof outdoor builds", "Programmable lighting effects"],
  },
  {
    slug: "3d-acrylic-letters",
    title: "3D Acrylic Letters",
    description:
      "Precision-cut dimensional lettering with crisp edges and optional backlighting for receptions and facades.",
    image: unsplash("1502739423516-a7da6332f56f"),
    tag: "Dimensional",
    highlights: ["CNC and laser cut", "Front, back or halo lighting", "Any font, colour or finish"],
  },
  {
    slug: "neon-signage",
    title: "Neon Signage",
    description:
      "Custom LED-neon artwork and logos that add personality to cafés, retail spaces, events and offices.",
    image: unsplash("1604066867775-43f48e3957d8"),
    tag: "Custom Neon",
    highlights: ["Flexible LED-neon tubes", "Safe, cool-running and long-life", "Custom artwork and logos"],
  },
  {
    slug: "acp-signage",
    title: "ACP Signage",
    description:
      "Durable aluminium composite panel signage and cladding for clean, modern and long-lasting storefronts.",
    image: unsplash("1560339845-a9903702afd9"),
    tag: "Facade",
    highlights: ["Full facade cladding", "Rust and fade resistant", "Pairs with 3D letters"],
  },
  {
    slug: "glow-sign-boards",
    title: "Glow Sign Boards",
    description:
      "Backlit flex and acrylic glow boxes that deliver even illumination and strong night-time visibility.",
    image: unsplash("1693259074195-4235f7946471"),
    tag: "Backlit",
    highlights: ["Even, shadow-free lighting", "Single or double sided", "Easy graphic replacement"],
  },
  {
    slug: "digital-displays",
    title: "Digital Displays",
    description:
      "Indoor and outdoor LED video walls and digital screens for dynamic, easily updated advertising.",
    image: unsplash("1557858310-9052820906f7"),
    tag: "Digital",
    highlights: ["Indoor and outdoor panels", "Remote content updates", "High brightness for daylight"],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projectCategories = [
  "All",
  "Neon Signage",
  "3D Signage",
  "Corporate Signage",
  "LED Signage",
  "ACP Cladding",
  "Pylon Signage",
] as const;

export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type Project = {
  title: string;
  category: ProjectCategory;
  /** Bangalore area */
  location: string;
  description: string;
  image: string;
};

// Images are representative stock photos: replace each with the real project photo.
export const projects: Project[] = [
  {
    title: "Café Neon Feature Wall",
    category: "Neon Signage",
    location: "Koramangala",
    description: "Custom LED neon script with acrylic backer for a café feature wall.",
    image: unsplash("1496449903678-68ddcb189a24"),
  },
  {
    title: "Showroom 3D Fascia",
    category: "3D Signage",
    location: "Jayanagar",
    description: "Gold-finish 3D channel letters on ACP fascia with halo lighting.",
    image: unsplash("1786912281444-228d47ec9fc4"),
  },
  {
    title: "Corporate Reception Logo",
    category: "Corporate Signage",
    location: "Whitefield",
    description: "Brushed SS letters with stand-off mounting for a tech office reception.",
    image: unsplash("1784094785620-321a573502e4"),
  },
  {
    title: "Retail LED Storefront",
    category: "LED Signage",
    location: "JP Nagar",
    description: "Front-lit LED letters on composite fascia for a supermarket.",
    image: "/images/transformation/after.jpg",
  },
  {
    title: "Commercial Building ACP",
    category: "ACP Cladding",
    location: "Electronic City",
    description: "Full elevation ACP cladding with building name in 3D letters.",
    image: unsplash("1772930267211-1e47aa191df3"),
  },
  {
    title: "Highway Pylon Totem",
    category: "Pylon Signage",
    location: "Hosur Road",
    description: "8 m illuminated pylon with multi-tenant panels.",
    image: unsplash("1771904867089-c783a6b7581f"),
  },
  {
    title: "Clinic Wayfinding Package",
    category: "Corporate Signage",
    location: "Hebbal",
    description: "Reception, room and directional signs for a multi-speciality clinic.",
    image: unsplash("1762417582194-7f0978f43fa0"),
  },
  {
    title: "Fitness Studio Glow Sign",
    category: "LED Signage",
    location: "HSR Layout",
    description: "Back-lit acrylic logo and LED strip feature for a gym entrance.",
    image: unsplash("1760895223972-57b1d858d77e"),
  },
];

/* ------------------------------------------------------------------ */
/* Why choose Highflyer                                                */
/* ------------------------------------------------------------------ */

/** `scale` shrinks long sign words so they fit the panel. */
export const reasons: { title: string; text: string; sign: string; look: SignLook; scale?: number }[] = [
  {
    title: "In-House Manufacturing",
    text: "Direct control over production quality and delivery timelines.",
    sign: "IN-HOUSE",
    look: "steel",
  },
  {
    title: "Custom Design Solutions",
    text: "Signage tailored to your brand identity and site conditions.",
    sign: "Custom",
    look: "neon-cyan",
  },
  {
    title: "Quality Materials",
    text: "Branded LEDs, power supplies and weather-grade materials.",
    sign: "QUALITY",
    look: "gold-3d",
  },
  {
    title: "Quality Inspection",
    text: "Every sign is tested for lighting, finish and safety.",
    sign: "TESTED",
    look: "halo",
  },
  {
    title: "Professional Installation",
    text: "Experienced crew, proper scaffolding and safe electrical work.",
    sign: "INSTALLED",
    look: "red-box",
    scale: 0.78,
  },
  {
    title: "After-Sales Support",
    text: "Warranty, maintenance and quick service across Bangalore.",
    sign: "SUPPORT",
    look: "glow",
    scale: 0.62,
  },
];

/* ------------------------------------------------------------------ */
/* Bangalore service areas (coverage map)                              */
/* ------------------------------------------------------------------ */

export const serviceRegions = [
  { name: "South Bangalore", areas: ["Konanakunte", "JP Nagar", "Jayanagar", "Banashankari", "BTM Layout"] },
  { name: "East Bangalore", areas: ["Whitefield", "Marathahalli", "Indiranagar", "KR Puram"] },
  { name: "North Bangalore", areas: ["Hebbal", "Yelahanka", "Hennur", "Manyata Tech Park"] },
  { name: "West Bangalore", areas: ["Rajajinagar", "Peenya", "Vijayanagar", "Malleshwaram"] },
  { name: "Business Corridors", areas: ["Koramangala", "HSR Layout", "Electronic City", "Sarjapur Road"] },
];

/** Head office area: drawn as the hub every route starts from. */
export const hqArea = "Konanakunte";

/**
 * Approximate map position of each area, in % of the map panel (x from left, y from top).
 * A schematic layout, not to scale.
 */
export const areaPositions: Record<string, [number, number]> = {
  Yelahanka: [52, 18],
  "Manyata Tech Park": [62, 25],
  Hebbal: [46, 27],
  Hennur: [70, 32],
  Peenya: [24, 30],
  Malleshwaram: [36, 36],
  "KR Puram": [78, 39],
  Rajajinagar: [28, 43],
  Indiranagar: [56, 44],
  Whitefield: [80, 47],
  Vijayanagar: [16, 51],
  Jayanagar: [38, 52],
  Koramangala: [55, 51],
  Marathahalli: [72, 55],
  "BTM Layout": [47, 59],
  Banashankari: [22, 60],
  "HSR Layout": [62, 61],
  "JP Nagar": [33, 66],
  "Sarjapur Road": [74, 67],
  Konanakunte: [42, 74],
  "Electronic City": [62, 84],
};

/* ------------------------------------------------------------------ */
/* Process ("From Concept to Installation")                            */
/* ------------------------------------------------------------------ */

export const processSteps = [
  {
    title: "Site Survey",
    description: "We visit, measure and photograph your facade to understand visibility and mounting.",
  },
  {
    title: "Design & Approval",
    description: "Our designers create a realistic mock-up on your facade photo for sign-off.",
  },
  {
    title: "Material Selection",
    description: "Choose acrylic, ACP, SS, aluminium and LED options to suit budget and life.",
  },
  {
    title: "Manufacturing",
    description: "Precision CNC/laser cutting and fabrication at our Bangalore facility.",
  },
  {
    title: "Quality Inspection",
    description: "Lighting, finish, waterproofing and electrical checks before dispatch.",
  },
  {
    title: "Final Installation",
    description: "Safe, on-time installation by our trained team, with clean-up and handover.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials (SAMPLE – replace with real customer reviews)          */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  name: string;
  role: string;
  rating: number;
  review: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sample Customer A",
    role: "Restaurant Owner",
    rating: 5,
    review:
      "The neon sign for our dining room became the most photographed spot in the restaurant. The team understood our concept from the first meeting.",
  },
  {
    name: "Sample Customer B",
    role: "Retail Chain Manager",
    rating: 5,
    review:
      "They rolled out ACP fascias and glow boards across several of our stores on schedule. Consistent quality at every location.",
  },
  {
    name: "Sample Customer C",
    role: "Corporate Facilities Head",
    rating: 4,
    review:
      "Our 3D acrylic reception logo looks premium and was installed over a weekend so there was no disruption to the office.",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    question: "What types of signage do you provide?",
    answer:
      "We offer LED sign boards, 3D acrylic and metal letters, custom neon signage, ACP signage and cladding, glow sign boards, digital displays and video walls, plus indoor wayfinding and office branding.",
  },
  {
    question: "Do you provide custom signage designs?",
    answer:
      "Yes. Every project starts with a design consultation. Our in-house designers prepare concepts and realistic mock-ups based on your brand guidelines, and we refine them until you are happy.",
  },
  {
    question: "Do you provide installation?",
    answer:
      "Absolutely. Our trained installation team handles site surveys, mounting, electrical connections and safety compliance, so you get a complete turnkey service.",
  },
  {
    question: "How long does a signage project take?",
    answer:
      "Most projects are completed within 7–15 working days after design approval. Large or multi-location projects may take longer; we share a clear timeline with your quotation.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Click “Get a Free Quote”, call us or send us a message with your requirements, site photos and approximate sizes. We usually respond with a detailed quotation within 24 hours.",
  },
];
