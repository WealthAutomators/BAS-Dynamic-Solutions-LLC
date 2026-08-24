import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "SMARTER FINDS.\nBETTER EVERYDAY.",
    description:
      "Discover practical products, smart upgrades and everyday essentials selected for modern living.",
    ctaText: "EXPLORE PRODUCTS",
    ctaLink: "/shop",
    secondaryCtaText: "VIEW NEW ARRIVALS",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroModules = [
  {
    id: "m1",
    image: "/hero/module-1.jpg",
    category: "Workspace",
    label: "Desk clarity +42%",
    href: "/categories/workspace",
  },
  {
    id: "m2",
    image: "/hero/module-2.jpg",
    category: "Travel",
    label: "Pack lighter, go further",
    href: "/categories/travel",
  },
  {
    id: "m3",
    image: "/hero/module-3.jpg",
    category: "Wellness",
    label: "Recovery in minutes",
    href: "/categories/wellness",
  },
  {
    id: "m4",
    image: "/hero/module-4.jpg",
    category: "Home",
    label: "Everyday upgrades",
    href: "/categories/home-kitchen",
  },
];

export const systemRail = [
  { label: "Home & Living", href: "/categories/home-kitchen" },
  { label: "Tech", href: "/categories/electronics" },
  { label: "Workspace", href: "/categories/workspace" },
  { label: "Family", href: "/categories/family" },
  { label: "Outdoor", href: "/categories/outdoor" },
  { label: "Wellness", href: "/categories/wellness" },
  { label: "More", href: "/categories" },
];

export const lifestyleCards = [
  {
    id: "home",
    title: "Home",
    description: "Practical upgrades for kitchens, baths, and shared spaces.",
    image: "/banners/lifestyle-home.jpg",
    href: "/categories/home-kitchen",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    id: "work",
    title: "Work",
    description: "Modular tools for focused, cleaner desks.",
    image: "/banners/lifestyle-work.jpg",
    href: "/categories/workspace",
    span: "lg:col-span-1",
  },
  {
    id: "travel",
    title: "Travel",
    description: "Pack smarter for every trip.",
    image: "/banners/lifestyle-travel.jpg",
    href: "/categories/travel",
    span: "lg:col-span-1",
  },
  {
    id: "family",
    title: "Family",
    description: "Thoughtful finds for kids and parents.",
    image: "/banners/lifestyle-family.jpg",
    href: "/categories/family",
    span: "lg:col-span-1",
  },
  {
    id: "fitness",
    title: "Fitness",
    description: "Gear that keeps pace with your routine.",
    image: "/banners/lifestyle-fitness.jpg",
    href: "/categories/sports",
    span: "lg:col-span-1",
  },
  {
    id: "weekend",
    title: "Weekend",
    description: "Outdoor-ready essentials for days off.",
    image: "/banners/lifestyle-weekend.jpg",
    href: "/categories/outdoor",
    span: "lg:col-span-2",
  },
];

export const whyBas = [
  {
    id: "1",
    title: "Smart Selection",
    description: "Products chosen for usefulness, not noise.",
    icon: "spark",
  },
  {
    id: "2",
    title: "Everyday Value",
    description: "Fair pricing on essentials that earn their keep.",
    icon: "value",
  },
  {
    id: "3",
    title: "Easy Shopping",
    description: "Clean navigation from browse to checkout.",
    icon: "cart",
  },
  {
    id: "4",
    title: "Reliable Finds",
    description: "Quality-checked items you can count on.",
    icon: "check",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Fast Shipping",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Support",
    description: "Our friendly team is available Mon–Fri to help with orders and questions.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "modular-power-hub",
  "air-fryer",
  "immersion-blender-pro",
  "bath-towel-set",
  "adjustable-kettlebell",
  "compact-massage-gun",
] as const;

export const homepageBestsellerSlugs = [
  "portable-ssd-drive",
  "air-fryer",
  "dual-monitor-riser",
  "bath-towel-set",
  "retinol-renewal-cream",
  "yoga-mat",
  "dog-bed",
  "compression-packing-cubes",
] as const;

export const homepageFeaturedSlugs = [
  "modular-power-hub",
  "portable-ssd-drive",
  "air-fryer",
  "dual-monitor-riser",
  "bath-towel-set",
  "retinol-renewal-cream",
  "kids-activity-table",
  "yoga-mat",
  "rechargeable-camp-lantern",
  "dog-bed",
  "compression-packing-cubes",
  "compact-massage-gun",
] as const;

export const homepageSmartPickSlugs = [
  "usb-c-multiport-dock",
  "under-desk-cable-tray",
  "hangable-toiletry-kit",
  "weighted-sleep-mask",
] as const;

export const homepageNewArrivalSlugs = [
  "vacuum-food-sealer",
  "dual-monitor-riser",
  "automatic-soap-dispenser",
  "facial-steam-spa",
  "kids-activity-table",
  "rechargeable-camp-lantern",
  "modular-cat-tower",
  "compression-packing-cubes",
  "compact-massage-gun",
  "magnetic-tile-builders",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Upgrade Your Everyday Systems",
  description:
    "From workspace clarity to travel-ready kits — practical products selected for modern living.",
  buttonText: "Shop Deals",
  buttonLink: "/shop?sale=true",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "WHY BAS?",
  description:
    "BAS Dynamic Solutions LLC curates a broad marketplace of practical products and smart upgrades — so finding what you need feels fast, precise, and effortless.",
  checklist: [
    "Smart Selection",
    "Everyday Value",
    "Easy Shopping",
    "Reliable Finds",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "FEATURED SYSTEM",
  description: "Hand-selected products across categories — the BAS curated layer.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "electronics",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Wellness", slug: "wellness" },
  { label: "Travel", slug: "travel" },
];

export const newsletter = {
  title: "STAY AHEAD OF THE NEXT FIND.",
  description: "New products, smart upgrades and deals worth knowing about.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
