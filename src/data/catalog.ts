export const PRODUCT_IMAGE_URL =
  "https://res.cloudinary.com/dymnrefpr/image/upload/v1797487624/uprcmro2xd0i9alkeont.webp";

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  count: number;
  group: "Men's Wear" | "Women's Wear" | "Everyday Essentials";
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface SizeChartRow {
  size: string;
  measurements: Record<string, string>;
}

export interface ProductImageItem {
  url: string;
  label: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
}

export interface ProductQA {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  isFeatured?: boolean;
  isTopSelling?: boolean;
  isLatest?: boolean;
  rating: number;
  reviewCount: number;
  viewers: number;
  inStock: boolean;
  stockCount: number;
  fabric: string;
  fit: string;
  occasion: string;
  shortDescription: string;
  description: string[];
  highlights: string[];
  images: ProductImageItem[];
  colors: ProductColor[];
  sizes: string[];
  sizeChartColumns: string[];
  sizeChart: SizeChartRow[];
  qa: ProductQA[];
  reviews: ProductReview[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "sharee",
    name: "Sharee",
    tagline: "Dhakai Jamdani, Tant & Festive Silk",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797493885/zrdcjtryxl2ipgxuzq94.jpg",
    count: 2,
    group: "Women's Wear",
  },
  {
    slug: "punjabi",
    name: "Punjabi",
    tagline: "VIP Dhuti, Cotton & Eid Embroidery",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494181/oc0xdsomyqk942umckke.jpg",
    count: 3,
    group: "Men's Wear",
  },
  {
    slug: "kameez",
    name: "Kameez",
    tagline: "3-Piece Lawn, Chikankari & Festive",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494410/qbwhot2tug6xrctmqftc.jpg",
    count: 2,
    group: "Women's Wear",
  },
  {
    slug: "abaya",
    name: "Abaya",
    tagline: "Korean Crushed, Dubai Nida & Lace",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg",
    count: 2,
    group: "Women's Wear",
  },
  {
    slug: "borkha",
    name: "Borkha",
    tagline: "Attached Koti, Print & Hijab Sets",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494594/xvmjwrcvopbutosqbxtw.jpg",
    count: 2,
    group: "Women's Wear",
  },
  {
    slug: "payjama",
    name: "Payjama",
    tagline: "Steez Cotton & Semi-Narrow Cuts",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494747/cff5lk4nrbrkmmgjcgic.jpg",
    count: 2,
    group: "Men's Wear",
  },
  {
    slug: "formal-pant",
    name: "Formal Pant",
    tagline: "Tailored Twill & Office Gabardine",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494887/jzxehpucqj9bbzngec46.jpg",
    count: 2,
    group: "Men's Wear",
  },
  {
    slug: "shirt",
    name: "Shirt",
    tagline: "Crisp Oxford & Mandarin Linen",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797494995/cx35tubbpvzjiksctljk.jpg",
    count: 2,
    group: "Men's Wear",
  },
  {
    slug: "polo",
    name: "Polo",
    tagline: "Breathable Pique Knit Signature Polos",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797495076/lirkc8mw0vahxykz8uk4.jpg",
    count: 2,
    group: "Everyday Essentials",
  },
  {
    slug: "t-shirt",
    name: "T-Shirt",
    tagline: "220 GSM Drop-Shoulder & Combed Tees",
    image: "https://res.cloudinary.com/dymnrefpr/image/upload/v1797495160/glu0jjlw9vyrmglyjww6.jpg",
    count: 3,
    group: "Everyday Essentials",
  },
];

const makeGallery = (title: string): ProductImageItem[] => [
  { url: PRODUCT_IMAGE_URL, label: `${title} — Front View` },
  { url: PRODUCT_IMAGE_URL, label: `${title} — Detail Shot` },
  { url: PRODUCT_IMAGE_URL, label: `${title} — Side Drape` },
  { url: PRODUCT_IMAGE_URL, label: `${title} — Fabric Close-Up` },
];

const PUNJABI_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Chest (in)", "Length (in)", "Shoulder (in)", "Sleeve (in)"],
  rows: [
    { size: "38", measurements: { "Chest (in)": "40\"", "Length (in)": "40\"", "Shoulder (in)": "17.5\"", "Sleeve (in)": "24\"" } },
    { size: "40", measurements: { "Chest (in)": "42\"", "Length (in)": "42\"", "Shoulder (in)": "18\"", "Sleeve (in)": "24.5\"" } },
    { size: "42", measurements: { "Chest (in)": "44\"", "Length (in)": "43\"", "Shoulder (in)": "18.5\"", "Sleeve (in)": "25\"" } },
    { size: "44", measurements: { "Chest (in)": "46\"", "Length (in)": "44\"", "Shoulder (in)": "19.5\"", "Sleeve (in)": "25.5\"" } },
  ],
};

const SHIRT_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Chest (in)", "Length (in)", "Shoulder (in)", "Sleeve (in)"],
  rows: [
    { size: "M", measurements: { "Chest (in)": "40\"", "Length (in)": "28.5\"", "Shoulder (in)": "17.5\"", "Sleeve (in)": "24.5\"" } },
    { size: "L", measurements: { "Chest (in)": "42\"", "Length (in)": "29.5\"", "Shoulder (in)": "18\"", "Sleeve (in)": "25\"" } },
    { size: "XL", measurements: { "Chest (in)": "44\"", "Length (in)": "30.5\"", "Shoulder (in)": "19\"", "Sleeve (in)": "25.5\"" } },
    { size: "XXL", measurements: { "Chest (in)": "46\"", "Length (in)": "31\"", "Shoulder (in)": "19.5\"", "Sleeve (in)": "26\"" } },
  ],
};

const TEE_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Chest (in)", "Length (in)", "Sleeve (in)"],
  rows: [
    { size: "M", measurements: { "Chest (in)": "39\"", "Length (in)": "27\"", "Sleeve (in)": "8.5\"" } },
    { size: "L", measurements: { "Chest (in)": "41\"", "Length (in)": "28\"", "Sleeve (in)": "9\"" } },
    { size: "XL", measurements: { "Chest (in)": "43\"", "Length (in)": "29\"", "Sleeve (in)": "9.5\"" } },
    { size: "XXL", measurements: { "Chest (in)": "45\"", "Length (in)": "30\"", "Sleeve (in)": "10\"" } },
  ],
};

const PANT_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Waist (in)", "Length (in)", "Thigh (in)", "Leg Opening"],
  rows: [
    { size: "30", measurements: { "Waist (in)": "30\"", "Length (in)": "39.5\"", "Thigh (in)": "22\"", "Leg Opening": "14.5\"" } },
    { size: "32", measurements: { "Waist (in)": "32\"", "Length (in)": "40\"", "Thigh (in)": "23\"", "Leg Opening": "15\"" } },
    { size: "34", measurements: { "Waist (in)": "34\"", "Length (in)": "40.5\"", "Thigh (in)": "24\"", "Leg Opening": "15.5\"" } },
    { size: "36", measurements: { "Waist (in)": "36\"", "Length (in)": "41\"", "Thigh (in)": "25\"", "Leg Opening": "16\"" } },
  ],
};

const KAMEEZ_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Bust (in)", "Kameez Length", "Hip (in)", "Dupatta"],
  rows: [
    { size: "S (36)", measurements: { "Bust (in)": "36\"", "Kameez Length": "42\"", "Hip (in)": "40\"", "Dupatta": "2.5 yds" } },
    { size: "M (38)", measurements: { "Bust (in)": "38\"", "Kameez Length": "43\"", "Hip (in)": "42\"", "Dupatta": "2.5 yds" } },
    { size: "L (40)", measurements: { "Bust (in)": "40\"", "Kameez Length": "44\"", "Hip (in)": "44\"", "Dupatta": "2.5 yds" } },
    { size: "XL (42)", measurements: { "Bust (in)": "42\"", "Kameez Length": "45\"", "Hip (in)": "46\"", "Dupatta": "2.5 yds" } },
  ],
};

const ABAYA_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Length (in)", "Chest (in)", "Recommended Height"],
  rows: [
    { size: "52", measurements: { "Length (in)": "52\"", "Chest (in)": "42\"", "Recommended Height": "5'0\" – 5'2\"" } },
    { size: "54", measurements: { "Length (in)": "54\"", "Chest (in)": "44\"", "Recommended Height": "5'3\" – 5'5\"" } },
    { size: "56", measurements: { "Length (in)": "56\"", "Chest (in)": "46\"", "Recommended Height": "5'6\" – 5'8\"" } },
    { size: "58", measurements: { "Length (in)": "58\"", "Chest (in)": "48\"", "Recommended Height": "5'9\"+" } },
  ],
};

const SHAREE_SIZE_CHART: { cols: string[]; rows: SizeChartRow[] } = {
  cols: ["Sharee Length", "Sharee Width", "Blouse Piece"],
  rows: [
    { size: "Free Size (12 Haat)", measurements: { "Sharee Length": "5.5 Meters (12 Haat)", "Sharee Width": "46 Inches", "Blouse Piece": "0.85 Meter Unstitched" } },
  ],
};

export const PRODUCTS: Product[] = [
  // SHAREE
  {
    id: "yf-101",
    slug: "dhakai-jamdani-handloom-crimson-sharee",
    sku: "YF-SHR-101",
    title: "Dhakai Jamdani Handloom Crimson Festive Sharee",
    categorySlug: "sharee",
    categoryName: "Sharee",
    price: 3450,
    originalPrice: 4100,
    badge: "-16%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.9,
    reviewCount: 42,
    viewers: 19,
    inStock: true,
    stockCount: 14,
    fabric: "Half-Silk & Pure Cotton Jamdani Weave",
    fit: "Traditional 12-Haat Drape with Running Blouse Piece",
    occasion: "Eid, Wedding, Pohela Boishakh & Festive Gatherings",
    shortDescription:
      "Hand-woven in Narayanganj by master artisans, this crimson Jamdani sharee blends breathable heritage comfort with intricate geometric pallu motifs.",
    description: [
      "Crafted using authentic Bangladeshi handloom weaving techniques, our Dhakai Jamdani Sharee celebrates timeless elegance with crisp buti motifs across the body and an ornate heritage border.",
      "The lightweight half-silk cotton blend drapes effortlessly throughout the day without losing stiffness, making it ideal for weddings, cultural festivals, and family celebrations.",
    ],
    highlights: [
      "Authentic handloom Jamdani geometric weave",
      "Includes matching unstitched blouse piece",
      "Lightweight, breathable all-day Bangladeshi climate comfort",
      "Colorfast yarn-dyed finish — dry clean recommended",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665015/izuk7algzqdpbsaeelmv.jpg', label: `dhakai jamdani festive sharee — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665015/izuk7algzqdpbsaeelmv.jpg', label: `dhakai jamdani festive sharee — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665015/izuk7algzqdpbsaeelmv.jpg', label: `dhakai jamdani festive sharee — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665015/izuk7algzqdpbsaeelmv.jpg', label: `dhakai jamdani festive sharee — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crimson Red", hex: "#dc143c" },
      { name: "Royal Maroon", hex: "#7b1228" },
      { name: "Ivory Gold", hex: "#f4ebd9" },
    ],
    sizes: ["Free Size (12 Haat)"],
    sizeChartColumns: SHAREE_SIZE_CHART.cols,
    sizeChart: SHAREE_SIZE_CHART.rows,
    qa: [
      { question: "Does this sharee come with a blouse piece?", answer: "Yes, an 0.85 meter matching unstitched running blouse piece is included." },
      { question: "Is the crimson color fade-resistant?", answer: "Yes, the yarns are pre-dyed for long-lasting vibrancy. First dry wash is recommended." },
    ],
    reviews: [
      { id: "r1", author: "Nusrat Jahan", location: "Dhanmondi, Dhaka", rating: 5, date: "2026-11-18", comment: "Gorgeous crimson tone and very light to wear for a full wedding event." },
      { id: "r2", author: "Farhana Akter", location: "Chattogram", rating: 5, date: "2026-11-05", comment: "Exact same look and crisp Jamdani border. Fast delivery in 2 days." },
    ],
  },
  {
    id: "yf-102",
    slug: "tangail-pure-cotton-tant-floral-sharee",
    sku: "YF-SHR-102",
    title: "Tangail Pure Cotton Tant Artisan Sharee",
    categorySlug: "sharee",
    categoryName: "Sharee",
    price: 1850,
    originalPrice: 2200,
    badge: "New",
    isLatest: true,
    rating: 4.8,
    reviewCount: 27,
    viewers: 11,
    inStock: true,
    stockCount: 22,
    fabric: "100% Combed Tangail Tant Cotton",
    fit: "12-Haat Standard Drape",
    occasion: "Office, Daytime Events & Cultural Occasions",
    shortDescription:
      "Breezy 80-count Tangail cotton sharee featuring contrasting temple borders and fine woven motifs for effortless daily grace.",
    description: [
      "Woven by skilled Tangail artisans using high-twist combed cotton yarns, this sharee stays airy and crisp even in humid weather.",
      "Finished with clean woven temple borders and tassel detailing along the pallu.",
    ],
    highlights: [
      "100% soft breathable 80-count Tangail cotton",
      "Hand-knotted pallu tassels",
      "Easy-pleat drape for everyday and office wear",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665194/vp9ooe6g3oe8bdt1pklh.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665194/vp9ooe6g3oe8bdt1pklh.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665194/vp9ooe6g3oe8bdt1pklh.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665194/vp9ooe6g3oe8bdt1pklh.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crimson & Ivory", hex: "#dc143c" },
      { name: "Emerald Green", hex: "#1b6b4a" },
      { name: "Mustard Gold", hex: "#d49b27" },
    ],
    sizes: ["Free Size (12 Haat)"],
    sizeChartColumns: SHAREE_SIZE_CHART.cols,
    sizeChart: SHAREE_SIZE_CHART.rows,
    qa: [
      { question: "Is starch required after washing?", answer: "Light starch keeps the classic Tant crispness, though it also wears soft naturally." },
    ],
    reviews: [
      { id: "r3", author: "Tasnim Sultana", location: "Uttara, Dhaka", rating: 5, date: "2026-10-28", comment: "Soft fabric and neat border finishing. Loved it!" },
    ],
  },

  // PUNJABI
  {
    id: "yf-201",
    slug: "premium-white-vip-dhuti-embroidery-punjabi",
    sku: "YF-PNJ-201",
    title: "Premium White VIP Panjabi – Original Dhuti Fabric & Manual Embroidery",
    categorySlug: "punjabi",
    categoryName: "Punjabi",
    price: 1450,
    originalPrice: 1750,
    badge: "-17%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.9,
    reviewCount: 84,
    viewers: 26,
    inStock: true,
    stockCount: 35,
    fabric: "Original Dhuti Cotton Blend (Anti-Shrink)",
    fit: "Tailored Regular Bangladeshi Fit",
    occasion: "Eid, Jummah, Wedding & Nikah",
    shortDescription:
      "Signature VIP Punjabi tailored from Original Dhuti Fabric with fine manual chest & collar embroidery and concealed metallic snap buttons.",
    description: [
      "Make a refined traditional statement with our Premium White VIP Panjabi. Crafted from authentic Dhuti fabric, it balances crisp structure with cool breathability.",
      "Manual tonal embroidery runs neatly along the placket and mandarin collar, paired with durable snap buttons and deep side pockets.",
    ],
    highlights: [
      "Original Dhuti fabric with no-shrink wash guarantee",
      "Handcrafted manual embroidery around collar & placket",
      "Premium metallic snap button closure",
      "Side-seam pockets & reinforced stitch seams",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664056/cezdvsv9wj4olkp9c33p.jpg', label: `premium punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664115/l51j7h7z47wz1074u12d.jpg', label: `premium punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664157/w1u34b9n3qrc35w4o3k7.jpg', label: `premium punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664186/y7d8y566z365w4m1689e.jpg', label: `premium punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Ivory White", hex: "#f8f7f3" },
      { name: "Crimson Accent", hex: "#dc143c" },
      { name: "Midnight Black", hex: "#181b29" },
    ],
    sizes: ["38", "40", "42", "44"],
    sizeChartColumns: PUNJABI_SIZE_CHART.cols,
    sizeChart: PUNJABI_SIZE_CHART.rows,
    qa: [
      { question: "Will the Punjabi shrink after washing?", answer: "No. The Dhuti fabric is pre-shrunk and comes with a no-shrink guarantee." },
      { question: "Does it include a Payjama?", answer: "This listing is for the Punjabi only; matching Steez Cotton Payjamas are available in our Payjama category." },
    ],
    reviews: [
      { id: "r4", author: "Tanvir Ahmed", location: "Mirpur 10, Dhaka", rating: 5, date: "2026-11-20", comment: "Fabric feels super premium and the snap buttons are really solid." },
      { id: "r5", author: "Mahmudul Hasan", location: "Sylhet", rating: 5, date: "2026-11-11", comment: "Size 42 fits true to the chart. Ordered two for Eid." },
    ],
  },
  {
    id: "yf-202",
    slug: "royal-crimson-karchupi-eid-punjabi",
    sku: "YF-PNJ-202",
    title: "Royal Crimson Karchupi Designer Eid Punjabi",
    categorySlug: "punjabi",
    categoryName: "Punjabi",
    price: 1890,
    originalPrice: 2290,
    badge: "Best Seller",
    isFeatured: true,
    isTopSelling: true,
    rating: 4.9,
    reviewCount: 61,
    viewers: 21,
    inStock: true,
    stockCount: 18,
    fabric: "Silk-Touch Egyptian Cotton",
    fit: "Modern Slim-Regular Fit",
    occasion: "Festivals, Holud & Reception",
    shortDescription:
      "Deep crimson designer Punjabi accented with intricate tonal karchupi work on the collar and cuffs for standout festive elegance.",
    description: [
      "Engineered from breathable silk-touch cotton, our Royal Crimson Punjabi brings subtle lustre without heavy layering.",
      "Precision karchupi bead-and-thread detailing highlights the mandarin collar and placket.",
    ],
    highlights: [
      "Silk-touch Egyptian cotton finish",
      "Rich crimson colorfast dye",
      "Reinforced side slits for easy movement",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664655/dnxqsu30alfydgcbpywu.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664655/dnxqsu30alfydgcbpywu.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664655/dnxqsu30alfydgcbpywu.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797664655/dnxqsu30alfydgcbpywu.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crimson Red", hex: "#dc143c" },
      { name: "Deep Navy", hex: "#1b2845" },
      { name: "Olive Sage", hex: "#556b4d" },
    ],
    sizes: ["38", "40", "42", "44"],
    sizeChartColumns: PUNJABI_SIZE_CHART.cols,
    sizeChart: PUNJABI_SIZE_CHART.rows,
    qa: [
      { question: "Can I iron over the karchupi work?", answer: "We recommend steaming or ironing inside-out on medium heat." },
    ],
    reviews: [
      { id: "r6", author: "Rakibul Islam", location: "Rajshahi", rating: 5, date: "2026-11-14", comment: "Stunning crimson color! Got lots of compliments." },
    ],
  },
  {
    id: "yf-203",
    slug: "mens-casual-textured-cotton-punjabi",
    sku: "YF-PNJ-203",
    title: "Men's Textured Cotton Casual Everyday Punjabi",
    categorySlug: "punjabi",
    categoryName: "Punjabi",
    price: 1150,
    originalPrice: 1350,
    badge: "-15%",
    isLatest: true,
    rating: 4.7,
    reviewCount: 38,
    viewers: 12,
    inStock: true,
    stockCount: 40,
    fabric: "100% Textured Slub Cotton",
    fit: "Relaxed Everyday Fit",
    occasion: "Jummah, Campus & Casual Outings",
    shortDescription:
      "Clean, minimal textured cotton Punjabi built for daily Bangladeshi comfort with roll-up sleeve tabs and matte buttons.",
    description: [
      "Designed for effortless everyday styling, this textured slub cotton Punjabi pairs cleanly with both Payjama and slim denim.",
    ],
    highlights: [
      "Breathable slub-weave 100% cotton",
      "Minimalist collar & wooden-finish buttons",
      "Easy machine-washable care",
    ],
    images: makeGallery("Textured Cotton Casual Punjabi"),
    colors: [
      { name: "Charcoal", hex: "#2d313d" },
      { name: "Sand Beige", hex: "#d9ccb4" },
      { name: "Crimson", hex: "#dc143c" },
    ],
    sizes: ["38", "40", "42", "44"],
    sizeChartColumns: PUNJABI_SIZE_CHART.cols,
    sizeChart: PUNJABI_SIZE_CHART.rows,
    qa: [
      { question: "Is it suitable for summer weather?", answer: "Yes, the open-weave slub cotton is lightweight and airy for hot weather." },
    ],
    reviews: [],
  },

  // KAMEEZ
  {
    id: "yf-301",
    slug: "crimson-embroidered-lawn-3-piece-kameez",
    sku: "YF-KMZ-301",
    title: "Crimson Floral Embroidered Lawn 3-Piece Kameez Set",
    categorySlug: "kameez",
    categoryName: "Kameez",
    price: 2350,
    originalPrice: 2800,
    badge: "-16%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.9,
    reviewCount: 53,
    viewers: 23,
    inStock: true,
    stockCount: 19,
    fabric: "Swiss Cotton Lawn + Chiffon Dupatta",
    fit: "Ready-to-Wear Straight Cut",
    occasion: "Eid, Dawat & Semi-Formal Gatherings",
    shortDescription:
      "Ready-to-wear stitched 3-piece Kameez featuring rich crimson floral embroidery, matching trouser, and a soft printed chiffon dupatta.",
    description: [
      "Our Crimson Floral Lawn 3-Piece brings effortless boutique tailoring straight to your wardrobe. The front panel showcases fine resham embroidery, balanced by delicate lace trim at the hem and sleeves.",
      "Includes stitched kameez, matching comfortable cotton trouser, and a 2.5-yard flowy chiffon dupatta.",
    ],
    highlights: [
      "Complete 3-piece stitched set (Kameez, Trouser & Dupatta)",
      "Soft breathable Swiss lawn fabric",
      "Intricate neckline & daman resham embroidery",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665747/ue1uf0ntkozhbhvlbjjp.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665747/ue1uf0ntkozhbhvlbjjp.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665747/ue1uf0ntkozhbhvlbjjp.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665747/ue1uf0ntkozhbhvlbjjp.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crimson Rose", hex: "#dc143c" },
      { name: "Teal Emerald", hex: "#146c60" },
      { name: "Pastel Blush", hex: "#e8a8b4" },
    ],
    sizes: ["S (36)", "M (38)", "L (40)", "XL (42)"],
    sizeChartColumns: KAMEEZ_SIZE_CHART.cols,
    sizeChart: KAMEEZ_SIZE_CHART.rows,
    qa: [
      { question: "Is the Kameez stitched or unstitched?", answer: "It is completely ready-to-wear stitched according to the size chart." },
    ],
    reviews: [
      { id: "r7", author: "Sadia Rahman", location: "Banani, Dhaka", rating: 5, date: "2026-11-19", comment: "Stitching quality and embroidery look boutique-grade. Fits M perfectly." },
    ],
  },
  {
    id: "yf-302",
    slug: "ivory-chikankari-cotton-kameez-set",
    sku: "YF-KMZ-302",
    title: "Ivory Chikankari Breathable Cotton Kameez Set",
    categorySlug: "kameez",
    categoryName: "Kameez",
    price: 1950,
    originalPrice: 2300,
    badge: "New",
    isLatest: true,
    rating: 4.8,
    reviewCount: 24,
    viewers: 10,
    inStock: true,
    stockCount: 16,
    fabric: "Pure Chikankari Cotton with Inner Lining",
    fit: "Relaxed A-Line Stitched Cut",
    occasion: "Daytime Events, University & Office",
    shortDescription:
      "Graceful all-over chikankari embroidered cotton kameez paired with matching straight pant and soft cotton-voile dupatta.",
    description: [
      "Crafted for summer elegance, this ivory chikankari kameez features breathable inner cotton lining so you stay comfortable without needing extra layering.",
    ],
    highlights: [
      "All-over authentic chikankari needlework",
      "Soft breathable cotton lining attached",
      "Includes matching trouser and cotton dupatta",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665914/yodcii6ojquogc1vmnod.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665914/yodcii6ojquogc1vmnod.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665914/yodcii6ojquogc1vmnod.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797665914/yodcii6ojquogc1vmnod.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Ivory Cream", hex: "#f4efe6" },
      { name: "Crimson Red", hex: "#dc143c" },
    ],
    sizes: ["S (36)", "M (38)", "L (40)", "XL (42)"],
    sizeChartColumns: KAMEEZ_SIZE_CHART.cols,
    sizeChart: KAMEEZ_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // ABAYA
  {
    id: "yf-401",
    slug: "karchupi-lace-korean-crushed-abaya",
    sku: "YF-ABY-401",
    title: "One-Part Karchupi Lace Abaya | Korean Crushed Fabric",
    categorySlug: "abaya",
    categoryName: "Abaya",
    price: 2150,
    originalPrice: 2550,
    badge: "-16%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.9,
    reviewCount: 47,
    viewers: 18,
    inStock: true,
    stockCount: 20,
    fabric: "Imported Korean Crushed Georgette",
    fit: "Modest Flowy Umbrella Flare",
    occasion: "Daily Modest Wear, Eid & Gatherings",
    shortDescription:
      "Wrinkle-resistant Korean crushed fabric Abaya finished with delicate karchupi lace borders on sleeves and matching hijab.",
    description: [
      "Designed for effortless modest dressing, this Korean crushed Abaya requires zero ironing and offers an airy, non-transparent drape.",
      "Hand-finished karchupi lace accents along the cuffs and front seam elevate the minimalist silhouette.",
    ],
    highlights: [
      "Imported wrinkle-free Korean crushed fabric",
      "Matching chiffon hijab included",
      "Modest full-coverage flare with discreet pockets",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],

    colors: [
      { name: "Jet Black", hex: "#14161f" },
      { name: "Wine Crimson", hex: "#9b1132" },
      { name: "Mocha Taupe", hex: "#7d685c" },
    ],
    sizes: ["52", "54", "56", "58"],
    sizeChartColumns: ABAYA_SIZE_CHART.cols,
    sizeChart: ABAYA_SIZE_CHART.rows,
    qa: [
      { question: "Is the hijab included with the Abaya?", answer: "Yes, a matching 72x30 inch hijab is included." },
    ],
    reviews: [
      { id: "r8", author: "Afsana Mimi", location: "Badda, Dhaka", rating: 5, date: "2026-11-16", comment: "Zero ironing needed and the flare looks super elegant." },
    ],
  },
  {
    id: "yf-402",
    slug: "dubai-nida-pleated-open-abaya",
    sku: "YF-ABY-402",
    title: "Dubai Nida Luxury Pleated Open Abaya with Belt",
    categorySlug: "abaya",
    categoryName: "Abaya",
    price: 2650,
    originalPrice: 3100,
    badge: "New",
    isLatest: true,
    rating: 4.8,
    reviewCount: 21,
    viewers: 13,
    inStock: true,
    stockCount: 15,
    fabric: "Original Dubai Nida Matte Satin",
    fit: "Open Kimono-Cut with Detachable Belt",
    occasion: "Formal Events, Dinners & Travel",
    shortDescription:
      "Silky matte Dubai Nida open Abaya featuring crisp knife pleats, concealed snap buttons, and a detachable waist tie.",
    description: [
      "Tailored from smooth Dubai Nida fabric, this versatile open Abaya can be worn belted for structure or open as a flowing modest outer layer.",
    ],
    highlights: [
      "Smooth non-cling Dubai Nida fabric",
      "Concealed front snap buttons + belt",
      "Includes matching shayla hijab",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494499/np110iweb8xkeqmrezv0.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Obsidian Black", hex: "#11131a" },
      { name: "Deep Plum", hex: "#541932" },
    ],
    sizes: ["52", "54", "56", "58"],
    sizeChartColumns: ABAYA_SIZE_CHART.cols,
    sizeChart: ABAYA_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // BORKHA
  {
    id: "yf-501",
    slug: "attached-koti-print-borkha-saffron-inner",
    sku: "YF-BRK-501",
    title: "Premium Attached Koti Print Borkha | With Matching Hijab",
    categorySlug: "borkha",
    categoryName: "Borkha",
    price: 1650,
    originalPrice: 1990,
    badge: "-17%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.8,
    reviewCount: 39,
    viewers: 16,
    inStock: true,
    stockCount: 25,
    fabric: "Dubai Cherry + Printed Silk Koti",
    fit: "2-Layer Attached Koti Modest Cut",
    occasion: "Daily Wear, Travel & Family Visits",
    shortDescription:
      "Stylish two-piece look in a single comfortable attached-koti Borkha with rich floral print detailing and soft inner lining.",
    description: [
      "Crafted from breathable Dubai Cherry fabric, this attached-koti print Borkha offers graceful coverage with zero fuss.",
    ],
    highlights: [
      "Soft breathable Dubai Cherry inner",
      "Attached designer floral koti outer",
      "Matching scarf/hijab included",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494594/xvmjwrcvopbutosqbxtw.jpg', label: `Attached Koti Print Borkha — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494594/w810d531z27z0j3r38y6.jpg', label: `Attached Koti Print Borkha — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494616/cpr8e1v2v9q7j2lrtpzl.jpg', label: `Attached Koti Print Borkha — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494648/q4u6r8x2w5y3z7v1p0o.jpg', label: `Attached Koti Print Borkha — Fabric Close-Up` },
    ],

    colors: [
      { name: "Crimson Koti", hex: "#dc143c" },
      { name: "Saffron Mustard", hex: "#d68a27" },
      { name: "Classic Black", hex: "#181b29" },
    ],
    sizes: ["52", "54", "56", "58"],
    sizeChartColumns: ABAYA_SIZE_CHART.cols,
    sizeChart: ABAYA_SIZE_CHART.rows,
    qa: [
      { question: "Is the koti detachable?", answer: "It is neatly stitched at the shoulders for effortless wearing." },
    ],
    reviews: [],
  },
  {
    id: "yf-502",
    slug: "classic-matte-layered-niqab-borkha-set",
    sku: "YF-BRK-502",
    title: "Classic Matte Double-Layer Borkha with Hijab & Niqab Set",
    categorySlug: "borkha",
    categoryName: "Borkha",
    price: 1490,
    originalPrice: 1790,
    badge: "Best Seller",
    rating: 4.9,
    reviewCount: 31,
    viewers: 14,
    inStock: true,
    stockCount: 28,
    fabric: "Heavyweight Korean Georgette",
    fit: "Full Modest Coverage",
    occasion: "Everyday Modest Wear",
    shortDescription:
      "Complete 3-in-1 modest Borkha set including double-layer gown, long khimar hijab, and breathable tie-back niqab.",
    description: [
      "Designed for complete modesty and cool air circulation, featuring elasticated cuffs for wudu convenience.",
    ],
    highlights: [
      "Includes Borkha + Khimar Hijab + Niqab",
      "Wudu-friendly elastic wrist cuffs",
      "Opaque, non-transparent drape",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797668163/ycj24s3yp3evil6nl0n1.jpg', label: `Classic Matte Layered Borkha — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797668163/ycj24s3yp3evil6nl0n1.jpg', label: `Classic Matte Layered Borkha — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797668163/ycj24s3yp3evil6nl0n1.jpg', label: `Classic Matte Layered Borkha — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797668163/ycj24s3yp3evil6nl0n1.jpg', label: `Classic Matte Layered Borkha — Fabric Close-Up` },
    ],
    colors: [
      { name: "Midnight Black", hex: "#151722" },
      { name: "Burgundy", hex: "#7d1730" },
    ],
    sizes: ["52", "54", "56", "58"],
    sizeChartColumns: ABAYA_SIZE_CHART.cols,
    sizeChart: ABAYA_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // PAYJAMA
  {
    id: "yf-601",
    slug: "mens-semi-narrow-steez-cotton-payjama",
    sku: "YF-PYJ-601",
    title: "Men's Semi-Narrow Payjama – Premium Steez Cotton Pants",
    categorySlug: "payjama",
    categoryName: "Payjama",
    price: 550,
    originalPrice: 680,
    badge: "-19%",
    isFeatured: true,
    isTopSelling: true,
    rating: 4.8,
    reviewCount: 64,
    viewers: 17,
    inStock: true,
    stockCount: 60,
    fabric: "Premium Steez Twill Cotton",
    fit: "Tailored Semi-Narrow Tapered Fit",
    occasion: "Pairs with Punjabi, Katua & Casual Wear",
    shortDescription:
      "Crisp, wrinkle-resistant Steez cotton Payjama with elasticated drawstring waist, deep zippered pockets, and clean ankle taper.",
    description: [
      "Engineered to pair seamlessly with every Punjabi in your closet, our Semi-Narrow Steez Cotton Payjama avoids sagging at the knees while delivering full comfort.",
    ],
    highlights: [
      "Thick yet breathable Steez cotton fabric",
      "Two deep side pockets (one zippered)",
      "Elastic waist with braided drawstring",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494747/cff5lk4nrbrkmmgjcgic.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494747/cff5lk4nrbrkmmgjcgic.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494747/cff5lk4nrbrkmmgjcgic.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494747/cff5lk4nrbrkmmgjcgic.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],

    colors: [
      { name: "Pure White", hex: "#f6f6f4" },
      { name: "Off-White Cream", hex: "#ece6d8" },
      { name: "Jet Black", hex: "#181b29" },
    ],
    sizes: ["30", "32", "34", "36"],
    sizeChartColumns: PANT_SIZE_CHART.cols,
    sizeChart: PANT_SIZE_CHART.rows,
    qa: [
      { question: "Is the white Payjama see-through?", answer: "No, the Steez cotton weave is dense and completely opaque." },
    ],
    reviews: [],
  },
  {
    id: "yf-602",
    slug: "aligarh-straight-cut-poplin-payjama",
    sku: "YF-PYJ-602",
    title: "Classic Aligarh Straight-Cut Poplin Cotton Payjama",
    categorySlug: "payjama",
    categoryName: "Payjama",
    price: 490,
    originalPrice: 590,
    rating: 4.7,
    reviewCount: 28,
    viewers: 8,
    inStock: true,
    stockCount: 45,
    fabric: "100% Combed Poplin Cotton",
    fit: "Classic Straight Comfort Fit",
    occasion: "Jummah, Eid & Home Comfort",
    shortDescription:
      "Traditional straight-cut white poplin Payjama offering airy movement and durable double-stitched seams.",
    description: [
      "A timeless wardrobe staple tailored for relaxed comfort under long Punjabis and Fatuas.",
    ],
    highlights: [
      "100% cool combed poplin cotton",
      "Reinforced gusset for unrestricted sitting comfort",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781334438/rzohd6dic0kwov8o62l1.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781334438/rzohd6dic0kwov8o62l1.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781334438/rzohd6dic0kwov8o62l1.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781334438/rzohd6dic0kwov8o62l1.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crisp White", hex: "#ffffff" },
      { name: "Ivory", hex: "#f3efe4" },
    ],
    sizes: ["30", "32", "34", "36"],
    sizeChartColumns: PANT_SIZE_CHART.cols,
    sizeChart: PANT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // FORMAL PANT
  {
    id: "yf-701",
    slug: "executive-stretch-twill-formal-pant",
    sku: "YF-FPT-701",
    title: "Executive Stretch-Twill Tailored Formal Pant",
    categorySlug: "formal-pant",
    categoryName: "Formal Pant",
    price: 1290,
    originalPrice: 1550,
    badge: "-17%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.8,
    reviewCount: 45,
    viewers: 15,
    inStock: true,
    stockCount: 32,
    fabric: "97% Combed Cotton, 3% Elastane Stretch Twill",
    fit: "Tailored Slim-Straight Office Fit",
    occasion: "Corporate Office, Presentations & Formal Events",
    shortDescription:
      "Sharp, crease-resistant stretch-twill formal trousers engineered for 10-hour Dhaka office comfort with shirt-grip waistband.",
    description: [
      "Built with subtle 2-way stretch, our Executive Formal Pant keeps a sharp front silhouette while letting you move and commute comfortably.",
    ],
    highlights: [
      "Anti-wrinkle stretch cotton twill",
      "Inner shirt-grip waistband tape",
      "YKK brass zipper & reinforced belt loops",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494887/jzxehpucqj9bbzngec46.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494887/jzxehpucqj9bbzngec46.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494887/jzxehpucqj9bbzngec46.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494887/jzxehpucqj9bbzngec46.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],

    colors: [
      { name: "Charcoal Grey", hex: "#3c404b" },
      { name: "Midnight Black", hex: "#181b29" },
      { name: "Navy Blue", hex: "#1d2d4a" },
    ],
    sizes: ["30", "32", "34", "36"],
    sizeChartColumns: PANT_SIZE_CHART.cols,
    sizeChart: PANT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },
  {
    id: "yf-702",
    slug: "slim-fit-gabardine-chino-formal-trouser",
    sku: "YF-FPT-702",
    title: "Slim-Fit Premium Gabardine Formal Trouser",
    categorySlug: "formal-pant",
    categoryName: "Formal Pant",
    price: 1190,
    originalPrice: 1450,
    badge: "New",
    rating: 4.7,
    reviewCount: 22,
    viewers: 9,
    inStock: true,
    stockCount: 29,
    fabric: "Fine Brush Gabardine Cotton",
    fit: "Modern Tapered Slim Fit",
    occasion: "Smart Casual & Corporate Wear",
    shortDescription:
      "Soft-brushed gabardine trousers that transition smoothly from morning meetings to evening dinners.",
    description: [
      "Peached-finish gabardine fabric delivers rich color depth and durable wear.",
    ],
    highlights: [
      "Colorfast enzyme-washed gabardine",
      "Buttoned rear welt pockets",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797666815/i4egcnmxoo2pvyia9sjs.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797666815/i4egcnmxoo2pvyia9sjs.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797666815/i4egcnmxoo2pvyia9sjs.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797666815/i4egcnmxoo2pvyia9sjs.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Khaki Stone", hex: "#c3b091" },
      { name: "Deep Navy", hex: "#1c2841" },
      { name: "Jet Black", hex: "#181b29" },
    ],
    sizes: ["30", "32", "34", "36"],
    sizeChartColumns: PANT_SIZE_CHART.cols,
    sizeChart: PANT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // SHIRT
  {
    id: "yf-801",
    slug: "crisp-oxford-cotton-formal-dress-shirt",
    sku: "YF-SHT-801",
    title: "Crisp Oxford Cotton Tailored Formal Shirt",
    categorySlug: "shirt",
    categoryName: "Shirt",
    price: 1190,
    originalPrice: 1450,
    badge: "-18%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.8,
    reviewCount: 51,
    viewers: 20,
    inStock: true,
    stockCount: 38,
    fabric: "100% Yarn-Dyed Oxford Cotton",
    fit: "Tailored Modern Fit",
    occasion: "Office, Interviews & Formal Occasions",
    shortDescription:
      "Structured collar, crisp single-needle tailoring, and breathable Oxford cotton weave made for year-round smart dressing.",
    description: [
      "Our Oxford Formal Shirt pairs cleanly with tailored formal pants or blazers. Features a crisp fused collar that holds its shape all day.",
    ],
    highlights: [
      "100% breathable Oxford weave cotton",
      "Single-needle side seams & pearlescent buttons",
      "Easy-iron anti-crease finish",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494995/cx35tubbpvzjiksctljk.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494995/cx35tubbpvzjiksctljk.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494995/cx35tubbpvzjiksctljk.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797494995/cx35tubbpvzjiksctljk.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Sky Blue", hex: "#7da8d6" },
      { name: "Crisp White", hex: "#ffffff" },
      { name: "Crimson Wine", hex: "#9c1931" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: SHIRT_SIZE_CHART.cols,
    sizeChart: SHIRT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },
  {
    id: "yf-802",
    slug: "mandarin-collar-cotton-linen-casual-shirt",
    sku: "YF-SHT-802",
    title: "Mandarin Collar Breathable Cotton-Linen Casual Shirt",
    categorySlug: "shirt",
    categoryName: "Shirt",
    price: 1090,
    originalPrice: 1290,
    badge: "New",
    rating: 4.8,
    reviewCount: 29,
    viewers: 11,
    inStock: true,
    stockCount: 30,
    fabric: "55% Linen / 45% Combed Cotton",
    fit: "Relaxed Smart-Casual Fit",
    occasion: "Weekend, Travel & Casual Friday",
    shortDescription:
      "Airy cotton-linen shirt with a modern Chinese/Mandarin collar and roll-up sleeve button tabs.",
    description: [
      "Combines linen's natural cooling airflow with cotton's low-wrinkle durability.",
    ],
    highlights: [
      "Cool cotton-linen summer blend",
      "Convertible sleeve-tab cuffs",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667082/iqjkpavgxywncuhectv5.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667082/iqjkpavgxywncuhectv5.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667082/iqjkpavgxywncuhectv5.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667082/iqjkpavgxywncuhectv5.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crimson Rust", hex: "#dc143c" },
      { name: "Olive Green", hex: "#4a5d42" },
      { name: "Off White", hex: "#f5f2eb" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: SHIRT_SIZE_CHART.cols,
    sizeChart: SHIRT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // POLO
  {
    id: "yf-901",
    slug: "pique-knit-signature-crest-polo",
    sku: "YF-PLO-901",
    title: "Signature Pique Knit Tipped-Collar Polo Shirt",
    categorySlug: "polo",
    categoryName: "Polo",
    price: 790,
    originalPrice: 950,
    badge: "-17%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.9,
    reviewCount: 73,
    viewers: 22,
    inStock: true,
    stockCount: 55,
    fabric: "210 GSM Honeycomb Pique Cotton",
    fit: "Athletic Regular Fit",
    occasion: "Smart Casual, Hangouts & Golf",
    shortDescription:
      "Heavy 210 GSM honeycomb pique cotton polo with crisp contrast tipping on the collar and ribbed armbands.",
    description: [
      "Built to keep its collar flat wash after wash, our Signature Polo delivers structured comfort and breathable airflow.",
    ],
    highlights: [
      "210 GSM 100% combed pique cotton",
      "Anti-curl double-knit ribbed collar",
      "Two-button reinforced placket",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495076/lirkc8mw0vahxykz8uk4.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495076/lirkc8mw0vahxykz8uk4.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495076/lirkc8mw0vahxykz8uk4.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495076/lirkc8mw0vahxykz8uk4.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ],
    colors: [
      { name: "Crimson Red", hex: "#dc143c" },
      { name: "Navy Blue", hex: "#1c2841" },
      { name: "Jet Black", hex: "#181b29" },
      { name: "Ivory White", hex: "#f8f7f3" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: SHIRT_SIZE_CHART.cols,
    sizeChart: SHIRT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },
  {
    id: "yf-902",
    slug: "mercerized-solid-executive-polo-shirt",
    sku: "YF-PLO-902",
    title: "Mercerized Solid Cotton Executive Polo",
    categorySlug: "polo",
    categoryName: "Polo",
    price: 850,
    originalPrice: 1050,
    badge: "Best Seller",
    rating: 4.8,
    reviewCount: 34,
    viewers: 13,
    inStock: true,
    stockCount: 42,
    fabric: "Mercerized Double-Knit Cotton",
    fit: "Smart Regular Fit",
    occasion: "Casual Office & Evening Outings",
    shortDescription:
      "Smooth mercerized cotton polo with subtle sheen, clean hidden placket, and zero pilling.",
    description: [
      "Double-mercerized yarns give a silky smooth hand-feel and deeper, longer-lasting color saturation.",
    ],
    highlights: [
      "Anti-pilling mercerized cotton",
      "Concealed luxury button placket",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667497/oqkusdlttpu8du3exfxc.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667497/oqkusdlttpu8du3exfxc.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667497/oqkusdlttpu8du3exfxc.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797667497/oqkusdlttpu8du3exfxc.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ] ,
    colors: [
      { name: "Charcoal", hex: "#2f333f" },
      { name: "Crimson", hex: "#dc143c" },
      { name: "Forest Green", hex: "#1e4d3b" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: SHIRT_SIZE_CHART.cols,
    sizeChart: SHIRT_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },

  // T-SHIRT
  {
    id: "yf-1001",
    slug: "heavyweight-220gsm-drop-shoulder-t-shirt",
    sku: "YF-TSH-1001",
    title: "Heavyweight 220 GSM Drop-Shoulder Streetwear T-Shirt",
    categorySlug: "t-shirt",
    categoryName: "T-Shirt",
    price: 590,
    originalPrice: 750,
    badge: "-21%",
    isFeatured: true,
    isTopSelling: true,
    isLatest: true,
    rating: 4.9,
    reviewCount: 96,
    viewers: 31,
    inStock: true,
    stockCount: 75,
    fabric: "220 GSM 100% Ring-Spun Combed Cotton",
    fit: "Relaxed Boxy Drop-Shoulder",
    occasion: "Streetwear, Campus & Daily Comfort",
    shortDescription:
      "Export-quality 220 GSM oversized drop-shoulder tee with thick ribbed crew collar that never loses shape.",
    description: [
      "Crafted in Bangladesh with premium 220 GSM ring-spun cotton jersey, this drop-shoulder T-shirt nails the structured streetwear drape without feeling heavy.",
    ],
    highlights: [
      "Thick 220 GSM combed cotton jersey",
      "1-inch high-density ribbed neck collar",
      "Pre-shrunk bio-washed soft finish",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495160/glu0jjlw9vyrmglyjww6.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495160/glu0jjlw9vyrmglyjww6.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495160/glu0jjlw9vyrmglyjww6.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1797495160/glu0jjlw9vyrmglyjww6.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ] ,
    colors: [
      { name: "Crimson Red", hex: "#dc143c" },
      { name: "Pitch Black", hex: "#14161f" },
      { name: "Optic White", hex: "#ffffff" },
      { name: "Heather Ash", hex: "#b8bcc4" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: TEE_SIZE_CHART.cols,
    sizeChart: TEE_SIZE_CHART.rows,
    qa: [
      { question: "Does the collar stretch out after washing?", answer: "No, it uses a high-recovery 1x1 lycra rib collar." },
    ],
    reviews: [
      { id: "r9", author: "Farhan Sadik", location: "Mohammadpur, Dhaka", rating: 5, date: "2026-11-22", comment: "220 GSM thickness feels amazing. Bought 3 colors!" },
    ],
  },
  {
    id: "yf-1002",
    slug: "essential-combed-cotton-crewneck-t-shirt",
    sku: "YF-TSH-1002",
    title: "Essential 180 GSM Combed Cotton Crewneck T-Shirt",
    categorySlug: "t-shirt",
    categoryName: "T-Shirt",
    price: 420,
    originalPrice: 520,
    badge: "-19%",
    isTopSelling: true,
    rating: 4.8,
    reviewCount: 68,
    viewers: 19,
    inStock: true,
    stockCount: 90,
    fabric: "180 GSM Single Jersey Combed Cotton",
    fit: "Classic Regular Fit",
    occasion: "Everyday Casual & Layering",
    shortDescription:
      "Ultra-soft everyday 180 GSM cotton tee built for Bangladesh's climate with breathable bio-washed comfort.",
    description: [
      "Your daily go-to solid tee made from export-grade combed single jersey cotton.",
    ],
    highlights: [
      "Lightweight 180 GSM breathable cotton",
      "Tagless soft neck print",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1784011875/ibrahim%20rabbi_16076984420651708.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1784011875/ibrahim%20rabbi_16076984420651708.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1784011875/ibrahim%20rabbi_16076984420651708.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1784011875/ibrahim%20rabbi_16076984420651708.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ] ,
    colors: [
      { name: "Black", hex: "#181b29" },
      { name: "Crimson", hex: "#dc143c" },
      { name: "Navy", hex: "#1e2c4c" },
      { name: "White", hex: "#ffffff" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: TEE_SIZE_CHART.cols,
    sizeChart: TEE_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },
  {
    id: "yf-1003",
    slug: "acid-wash-vintage-street-t-shirt",
    sku: "YF-TSH-1003",
    title: "Acid-Wash Vintage Drop-Shoulder Urban T-Shirt",
    categorySlug: "t-shirt",
    categoryName: "T-Shirt",
    price: 680,
    originalPrice: 820,
    badge: "New",
    isLatest: true,
    rating: 4.8,
    reviewCount: 33,
    viewers: 15,
    inStock: true,
    stockCount: 44,
    fabric: "230 GSM Acid-Washed Heavy Cotton",
    fit: "Oversized Drop-Shoulder",
    occasion: "Streetwear & Youth Fashion",
    shortDescription:
      "Enzyme acid-washed 230 GSM vintage finish tee with relaxed boxy silhouette and double-stitched hems.",
    description: [
      "Each acid-wash tee undergoes a specialized enzyme stone wash for an authentic vintage streetwear character.",
    ],
    highlights: [
      "230 GSM heavy vintage jersey",
      "Unique acid-wash textured finish",
    ],
    images: [
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781003371/s3pqanuji5wfstqrsos7.jpg', label: `royal crimson punjabi — Front View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781003371/s3pqanuji5wfstqrsos7.jpg', label: `royal crimson punjabi — Side View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781003371/s3pqanuji5wfstqrsos7.jpg', label: `royal crimson punjabi — Back View` },
      { url: 'https://res.cloudinary.com/dymnrefpr/image/upload/v1781003371/s3pqanuji5wfstqrsos7.jpg', label: `royal crimson punjabi — Fabric Close-Up` },
    ] ,
    colors: [
      { name: "Washed Charcoal", hex: "#353844" },
      { name: "Washed Crimson", hex: "#a81d38" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    sizeChartColumns: TEE_SIZE_CHART.cols,
    sizeChart: TEE_SIZE_CHART.rows,
    qa: [],
    reviews: [],
  },
];

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString("en-US")}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  if (!categorySlug || categorySlug === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
