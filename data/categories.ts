import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Smart gadgets and practical tech for everyday upgrades.",
    productCount: 3,
  },
  {
    id: "2",
    slug: "home-kitchen",
    name: "Home & Kitchen",
    image: "/categories/home-kitchen.jpg",
    description: "Tools and essentials that make home life smoother.",
    productCount: 4,
  },
  {
    id: "3",
    slug: "workspace",
    name: "Workspace",
    image: "/categories/workspace.jpg",
    description: "Modular desk systems and productivity essentials.",
    productCount: 3,
  },
  {
    id: "4",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Clean, organized bathroom upgrades.",
    productCount: 3,
  },
  {
    id: "5",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Skincare and personal care selected with purpose.",
    productCount: 3,
  },
  {
    id: "6",
    slug: "family",
    name: "Family",
    image: "/categories/family.jpg",
    description: "Thoughtful finds for kids, parents, and shared spaces.",
    productCount: 3,
  },
  {
    id: "7",
    slug: "sports",
    name: "Sports",
    image: "/categories/sports.jpg",
    description: "Fitness gear built for consistent performance.",
    productCount: 3,
  },
  {
    id: "8",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Ready-for-anywhere gear for weekends and travel days.",
    productCount: 2,
  },
  {
    id: "9",
    slug: "pets",
    name: "Pets",
    image: "/categories/pets.jpg",
    description: "Comfort and care products for pets at home.",
    productCount: 3,
  },
  {
    id: "10",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Pack smarter with compact travel essentials.",
    productCount: 3,
  },
  {
    id: "11",
    slug: "wellness",
    name: "Wellness",
    image: "/categories/wellness.jpg",
    description: "Recovery, rest, and daily wellness tools.",
    productCount: 3,
  },
  {
    id: "12",
    slug: "toys-games",
    name: "Toys & Games",
    image: "/categories/toys-games.jpg",
    description: "Creative play and games for every age.",
    productCount: 2,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
