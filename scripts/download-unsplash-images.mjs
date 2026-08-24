/**
 * Downloads unique Unsplash images for BAS Dynamic Solutions LLC marketplace.
 * Hero, modules, categories, banners, products (×2), and review photos.
 * Uses direct images.unsplash.com URLs — no API key required.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const POOLS = {
  electronics: [
    "photo-1550009158-9ebf69173e03",
    "photo-1518770660439-4636190af475",
    "photo-1498049794561-7780e7231661",
    "photo-1525547719571-a2d4ac8945e2",
    "photo-1593640408182-31c70c8268f5",
    "photo-1587829741301-dc798b83add3",
    "photo-1614624532983-4ce03382d60d",
    "photo-1603302576837-93859a29ad4b",
  ],
  homeKitchen: [
    "photo-1556911221-bff31c812bea",
    "photo-1585515680365-986b5a5d267a",
    "photo-1556912172-2b0c790c0b4f",
    "photo-1556909114-f6e7ad7d5046",
    "photo-1504674900247-0877df9cc836",
    "photo-1556910103-1c02745aae4d",
    "photo-1606914501449-5a96b8aa59bf",
    "photo-1570222096853-7762faff523e",
  ],
  workspace: [
    "photo-1497366216548-37526070297c",
    "photo-1486312338219-ce68d2c6f44d",
    "photo-1593062096039-9a26b09da705",
    "photo-1524758631624-e2822e304c36",
    "photo-1519389950473-47ba0277781c",
    "photo-1497215728101-856f4ea42174",
  ],
  bathroom: [
    "photo-1584622650111-993a426fbf0a",
    "photo-1620626011764-996317b8d101",
    "photo-1600566753190-17fedebaa088",
    "photo-1631889992164-882aae16d807",
    "photo-1616486338812-3dadae4b4ace",
  ],
  beauty: [
    "photo-1596462502278-27bfdc403348",
    "photo-1570172619644-df0cb7bf0a08",
    "photo-1612817288484-6f916006177a",
    "photo-1522335780783-8b0812a2bb33",
    "photo-1556228720-195a672e8a03",
  ],
  family: [
    "photo-1515488042361-ee00e5178171",
    "photo-1555252337-59f4fe5e5c77",
    "photo-1503454535920-2a2bab2645a2",
    "photo-1476703993599-0035a21b17a9",
  ],
  sports: [
    "photo-1592432670736-3299669ea351",
    "photo-1517836357463-d25dfeac3438",
    "photo-1571019614242-c5c5dee9f50b",
    "photo-1518611012118-696072aa579a",
    "photo-1576678927484-cc907957088c",
  ],
  outdoor: [
    "photo-1504280390367-361c6d9f38f4",
    "photo-1478131143081-80f7f84ca84d",
    "photo-1445307806294-fbaa0e0d4a0a",
    "photo-1464822759023-fed622ff2c3b",
  ],
  pets: [
    "photo-1583511655852-d21ac8a622af",
    "photo-1548199973-03cce0cfb87f",
    "photo-1516734212186-a967f81ad0d4",
    "photo-1450778869180-41d0601e046e",
    "photo-1601758228041-f3b2795255f1",
  ],
  travel: [
    "photo-1469854523086-cc02fe5d8800",
    "photo-1488646953014-85cb44e25828",
    "photo-1436491865332-7a61a109cab0",
    "photo-1501785888041-af3ef285b470",
    "photo-1553531889-56cc480ac5cb",
  ],
  wellness: [
    "photo-1544367567-0f2fcb009e0b",
    "photo-1506126613408-eca07ce68773",
    "photo-1601925265168-242426a8c117",
    "photo-1512621776951-a57141f2eefd",
    "photo-1571019613454-1cb2f99b2d8b",
  ],
  toys: [
    "photo-1587654780291-39c9404d746b",
    "photo-1558068710-1c8e0857584f",
    "photo-1566576912321-d58ddd7a6088",
    "photo-1515488042361-ee00e5178171",
  ],
  lifestyle: [
    "photo-1600585154526-990dced4db0d",
    "photo-1600210492486-724fe5c67fb0",
    "photo-1600607687939-ce8a6c25118c",
    "photo-1497366811353-6870744d04b2",
    "photo-1488646953014-85cb44e25828",
    "photo-1476703993599-0035a21b17a9",
    "photo-1517836357463-d25dfeac3438",
    "photo-1504280390367-361c6d9f38f4",
    "photo-1618221195710-e982f1f8752b",
    "photo-1616486327342-c4ada60c33e5",
  ],
};

const CATEGORY_SLUG_POOL = {
  electronics: POOLS.electronics,
  "home-kitchen": POOLS.homeKitchen,
  workspace: POOLS.workspace,
  bathroom: POOLS.bathroom,
  beauty: POOLS.beauty,
  family: POOLS.family,
  sports: POOLS.sports,
  outdoor: POOLS.outdoor,
  pets: POOLS.pets,
  travel: POOLS.travel,
  wellness: POOLS.wellness,
  "toys-games": POOLS.toys,
};

const PRODUCT_PRIMARY = {
  "modular-power-hub": "photo-1550009158-9ebf69173e03",
  "portable-ssd-drive": "photo-1593640408182-31c70c8268f5",
  "usb-c-multiport-dock": "photo-1525547719571-a2d4ac8945e2",
  "air-fryer": "photo-1585515680365-986b5a5d267a",
  "ceramic-nonstick-pan-set": "photo-1556912172-2b0c790c0b4f",
  "immersion-blender-pro": "photo-1570222096853-7762faff523e",
  "vacuum-food-sealer": "photo-1606914501449-5a96b8aa59bf",
  "under-desk-cable-tray": "photo-1497366216548-37526070297c",
  "dual-monitor-riser": "photo-1593062096039-9a26b09da705",
  "desk-organizer-system": "photo-1524758631624-e2822e304c36",
  "bath-towel-set": "photo-1584622650111-993a426fbf0a",
  "bamboo-bath-mat": "photo-1620626011764-996317b8d101",
  "automatic-soap-dispenser": "photo-1600566753190-17fedebaa088",
  "retinol-renewal-cream": "photo-1570172619644-df0cb7bf0a08",
  "precision-makeup-brushes": "photo-1596462502278-27bfdc403348",
  "facial-steam-spa": "photo-1556228720-195a672e8a03",
  "baby-monitor": "photo-1555252337-59f4fe5e5c77",
  "soft-plush-blanket": "photo-1519689680058-324335c77eba",
  "kids-activity-table": "photo-1503454535920-2a2bab2645a2",
  "yoga-mat": "photo-1592432670736-3299669ea351",
  "adjustable-kettlebell": "photo-1517836357463-d25dfeac3438",
  "speed-jump-rope": "photo-1571019614242-c5c5dee9f50b",
  "rechargeable-camp-lantern": "photo-1504280390367-361c6d9f38f4",
  "insulated-picnic-cooler": "photo-1478131143081-80f7f84ca84d",
  "dog-bed": "photo-1583511655852-d21ac8a622af",
  "modular-cat-tower": "photo-1516734212186-a967f81ad0d4",
  "pet-grooming-kit": "photo-1548199973-03cce0cfb87f",
  "compression-packing-cubes": "photo-1553531889-56cc480ac5cb",
  "memory-foam-neck-pillow": "photo-1436491865332-7a61a109cab0",
  "hangable-toiletry-kit": "photo-1488646953014-85cb44e25828",
  "compact-massage-gun": "photo-1571019613454-1cb2f99b2d8b",
  "weighted-sleep-mask": "photo-1544367567-0f2fcb009e0b",
  "posture-support-brace": "photo-1506126613408-eca07ce68773",
  "magnetic-tile-builders": "photo-1587654780291-39c9404d746b",
  "strategy-puzzle-adventure": "photo-1558068710-1c8e0857584f",
};

const CATEGORY_IMAGES = {
  electronics: "photo-1498049794561-7780e7231661",
  "home-kitchen": "photo-1556911221-bff31c812bea",
  workspace: "photo-1497215728101-856f4ea42174",
  bathroom: "photo-1620626011764-996317b8d101",
  beauty: "photo-1612817288484-6f916006177a",
  family: "photo-1476703993599-0035a21b17a9",
  sports: "photo-1518611012118-696072aa579a",
  outdoor: "photo-1464822759023-fed622ff2c3b",
  pets: "photo-1450778869180-41d0601e046e",
  travel: "photo-1469854523086-cc02fe5d8800",
  wellness: "photo-1544367567-0f2fcb009e0b",
  "toys-games": "photo-1566576912321-d58ddd7a6088",
};

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

function parseProducts() {
  const content = fs.readFileSync(path.join(ROOT, "data", "products.ts"), "utf8");
  const blocks = content.split(/\n  \{/);
  const products = [];

  for (const block of blocks.slice(1)) {
    const slug = block.match(/slug: "([^"]+)"/)?.[1];
    const categorySlug = block.match(/categorySlug: "([^"]+)"/)?.[1];
    if (slug && categorySlug) products.push({ slug, categorySlug });
  }

  return products;
}

function buildTargets() {
  const products = parseProducts();
  const targets = [];

  targets.push({ file: "hero/hero-1.jpg", width: 2000, photoId: "photo-1497366811353-6870744d04b2" });
  targets.push({ file: "hero/module-1.jpg", width: 900, photoId: "photo-1497366216548-37526070297c" });
  targets.push({ file: "hero/module-2.jpg", width: 900, photoId: "photo-1488646953014-85cb44e25828" });
  targets.push({ file: "hero/module-3.jpg", width: 900, photoId: "photo-1544367567-0f2fcb009e0b" });
  targets.push({ file: "hero/module-4.jpg", width: 900, photoId: "photo-1600585154526-990dced4db0d" });

  targets.push({ file: "banners/about.jpg", width: 1600, photoId: "photo-1497366754035-f200968a6e72" });
  targets.push({ file: "banners/featured.jpg", width: 1600, photoId: "photo-1616486327342-c4ada60c33e5" });
  targets.push({ file: "banners/smart-picks.jpg", width: 1600, photoId: "photo-1519389950473-47ba0277781c" });
  targets.push({ file: "banners/lifestyle-home.jpg", width: 1400, photoId: "photo-1600210492486-724fe5c67fb0" });
  targets.push({ file: "banners/lifestyle-work.jpg", width: 1200, photoId: "photo-1486312338219-ce68d2c6f44d" });
  targets.push({ file: "banners/lifestyle-travel.jpg", width: 1200, photoId: "photo-1501785888041-af3ef285b470" });
  targets.push({ file: "banners/lifestyle-family.jpg", width: 1200, photoId: "photo-1476703993599-0035a21b17a9" });
  targets.push({ file: "banners/lifestyle-fitness.jpg", width: 1200, photoId: "photo-1517836357463-d25dfeac3438" });
  targets.push({ file: "banners/lifestyle-weekend.jpg", width: 1400, photoId: "photo-1504280390367-361c6d9f38f4" });

  for (const [slug, photoId] of Object.entries(CATEGORY_IMAGES)) {
    targets.push({ file: `categories/${slug}.jpg`, width: 800, photoId });
  }

  for (const product of products) {
    const primaryId = PRODUCT_PRIMARY[product.slug];
    const pool = CATEGORY_SLUG_POOL[product.categorySlug] || POOLS.lifestyle;
    const secondaryId = pool.find((id) => id !== primaryId) || pool[1] || pool[0];

    targets.push({
      file: `products/${product.slug}-1.jpg`,
      width: 900,
      photoId: primaryId || pool[0],
      categorySlug: product.categorySlug,
    });
    targets.push({
      file: `products/${product.slug}-2.jpg`,
      width: 900,
      photoId: secondaryId,
      categorySlug: product.categorySlug,
    });
  }

  const reviewPool = [...POOLS.lifestyle, ...POOLS.workspace, ...POOLS.travel];
  for (let i = 1; i <= 8; i++) {
    targets.push({
      file: `reviews/review-${i}.jpg`,
      width: 600,
      photoId: reviewPool[i - 1] || reviewPool[0],
    });
  }

  return targets;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "BASDynamicSolutionsLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

function getFallbackPool() {
  return [...new Set(Object.values(POOLS).flat())];
}

async function main() {
  const targets = buildTargets();
  console.log(`Downloading ${targets.length} Unsplash images...\n`);

  const usedPhotoIds = new Set();
  const usedHashes = new Set();
  const fallbackPool = getFallbackPool();
  let fallbackIndex = 0;

  const getFallback = (exclude) => {
    while (fallbackIndex < fallbackPool.length) {
      const id = fallbackPool[fallbackIndex++];
      if (!usedPhotoIds.has(id) && id !== exclude) return id;
    }
    return null;
  };

  let success = 0;
  let failed = 0;

  for (const target of targets) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    let saved = false;
    const tryIds = [target.photoId, getFallback(target.photoId)].filter(Boolean);

    for (const photoId of tryIds) {
      if (usedPhotoIds.has(photoId)) continue;

      try {
        const buf = await download(unsplashUrl(photoId, target.width));
        const hash = crypto.createHash("sha256").update(buf).digest("hex");

        if (usedHashes.has(hash)) {
          console.warn(`  skip duplicate: ${target.file}`);
          usedPhotoIds.add(photoId);
          continue;
        }

        fs.writeFileSync(dest, buf);
        usedPhotoIds.add(photoId);
        usedHashes.add(hash);
        saved = true;
        success++;
        console.log(`✓ ${target.file} ← ${photoId}`);
        break;
      } catch (err) {
        console.warn(`  retry ${target.file} (${photoId}): ${err.message}`);
      }
    }

    if (!saved) {
      for (let attempt = 0; attempt < 20 && !saved; attempt++) {
        const photoId = getFallback();
        if (!photoId || usedPhotoIds.has(photoId)) continue;

        try {
          const buf = await download(unsplashUrl(photoId, target.width));
          const hash = crypto.createHash("sha256").update(buf).digest("hex");
          if (usedHashes.has(hash)) continue;

          fs.writeFileSync(dest, buf);
          usedPhotoIds.add(photoId);
          usedHashes.add(hash);
          saved = true;
          success++;
          console.log(`✓ ${target.file} ← ${photoId} (fallback)`);
        } catch {
          /* continue */
        }
      }
    }

    if (!saved) {
      failed++;
      console.error(`✗ failed: ${target.file}`);
    }
  }

  console.log(`\nDone: ${success} downloaded, ${failed} failed, ${usedPhotoIds.size} unique photos`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
