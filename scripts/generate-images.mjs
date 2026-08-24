import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const colors = {
  primary: "#2563EB",
  secondary: "#111827",
  accent: "#14B8A6",
  highlight: "#F97316",
  light: "#F5F7FA",
  gray: "#DCE2E8",
  white: "#FFFFFF",
};

function createSvg(width, height, bg, label, sublabel = "", textColor = colors.secondary) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${bg}"/>
  <rect x="20" y="20" width="${width - 40}" height="${height - 40}" fill="none" stroke="${textColor}" stroke-width="1" opacity="0.15" rx="10"/>
  <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.06}" font-weight="600">${label}</text>
  ${sublabel ? `<text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.035}" opacity="0.6">${sublabel}</text>` : ""}
</svg>`;
}

function createLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="44" viewBox="0 0 240 44" fill="none">
  <rect x="0" y="2" width="40" height="40" rx="8" fill="${colors.secondary}"/>
  <rect x="8" y="10" width="10" height="10" rx="2" fill="${colors.primary}"/>
  <rect x="22" y="10" width="10" height="10" rx="2" fill="${colors.accent}"/>
  <rect x="8" y="24" width="24" height="8" rx="2" fill="${colors.white}"/>
  <text x="52" y="18" fill="${colors.secondary}" font-family="system-ui, sans-serif" font-size="15" font-weight="700" letter-spacing="-0.3">BAS Dynamic</text>
  <text x="52" y="34" fill="#64748B" font-family="system-ui, sans-serif" font-size="10" font-weight="600" letter-spacing="1.6">SOLUTIONS</text>
</svg>`;
}

function createPaymentIcon(name, color) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="32" viewBox="0 0 48 32">
  <rect width="48" height="32" rx="4" fill="${colors.light}" stroke="${colors.gray}" stroke-width="1"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${color}" font-family="system-ui, sans-serif" font-size="8" font-weight="700">${name}</text>
  </svg>`;
}

const root = path.join(__dirname, "..", "public");

fs.mkdirSync(path.join(root, "logo"), { recursive: true });
fs.writeFileSync(path.join(root, "logo", "logo.svg"), createLogo());

const heroItems = [
  { name: "hero-1.svg", label: "Smarter Finds", sub: "Better Everyday", bg: "#EEF2F6" },
];
fs.mkdirSync(path.join(root, "hero"), { recursive: true });
heroItems.forEach((item) => {
  fs.writeFileSync(path.join(root, "hero", item.name), createSvg(1400, 600, item.bg, item.label, item.sub));
});

const bannerItems = [
  { name: "promo-1.svg", label: "Live Deals", sub: "Shop Now", bg: colors.secondary, textColor: colors.white },
  { name: "about.svg", label: "Why BAS?", sub: "BAS Dynamic Solutions LLC", bg: "#EEF2F6" },
  { name: "featured.svg", label: "Featured System", sub: "Curated Finds", bg: colors.secondary, textColor: colors.white },
];
fs.mkdirSync(path.join(root, "banners"), { recursive: true });
bannerItems.forEach((item) => {
  fs.writeFileSync(
    path.join(root, "banners", item.name),
    createSvg(800, 600, item.bg, item.label, item.sub, item.textColor || colors.secondary)
  );
});

const categoryItems = [
  { name: "electronics.svg", label: "Electronics" },
  { name: "home-kitchen.svg", label: "Home & Kitchen" },
  { name: "workspace.svg", label: "Workspace" },
  { name: "bathroom.svg", label: "Bathroom" },
  { name: "beauty.svg", label: "Beauty" },
  { name: "family.svg", label: "Family" },
  { name: "sports.svg", label: "Sports" },
  { name: "outdoor.svg", label: "Outdoor" },
  { name: "pets.svg", label: "Pets" },
  { name: "travel.svg", label: "Travel" },
  { name: "wellness.svg", label: "Wellness" },
  { name: "toys-games.svg", label: "Toys & Games" },
];
fs.mkdirSync(path.join(root, "categories"), { recursive: true });
categoryItems.forEach((item) => {
  fs.writeFileSync(
    path.join(root, "categories", item.name),
    createSvg(400, 300, colors.light, item.label)
  );
});

console.log("Generated BAS Dynamic Solutions placeholder assets.");
