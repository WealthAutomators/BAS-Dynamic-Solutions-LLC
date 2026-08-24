import { Product } from "@/types";

export const products: Product[] = [
  // ——— Electronics (new) ———
  {
    id: "p1",
    slug: "modular-power-hub",
    name: "Modular GaN Power Hub",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/modular-power-hub-1.jpg", "/products/modular-power-hub-2.jpg"],
    description:
      "Compact 100W GaN charging hub with two USB-C and two USB-A ports. Fold-flat plug and travel-ready casing for desks and bags.",
    features: ["100W GaN fast charging", "2× USB-C + 2× USB-A", "Fold-flat travel plug", "Overcharge protection"],
    specifications: { Output: "100W max", Ports: "4", Weight: "180g", Color: "Slate Grey" },
    price: 54.99,
    salePrice: 44.99,
    rating: 4.7,
    reviews: 186,
    stock: 95,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "BAS-EL-001",
  },
  {
    id: "p2",
    slug: "portable-ssd-drive",
    name: "AeroPortable SSD 1TB",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/portable-ssd-drive-1.jpg", "/products/portable-ssd-drive-2.jpg"],
    description:
      "Rugged 1TB portable SSD with USB-C, up to 1050MB/s transfer speeds, and shock-resistant aluminum housing.",
    features: ["1TB capacity", "Up to 1050MB/s", "USB-C 3.2", "Shock-resistant shell"],
    specifications: { Capacity: "1TB", Interface: "USB-C 3.2", Speed: "1050MB/s", Color: "Brushed Silver" },
    price: 109.99,
    rating: 4.8,
    reviews: 241,
    stock: 70,
    featured: true,
    bestseller: true,
    sku: "BAS-EL-002",
  },
  {
    id: "p3",
    slug: "usb-c-multiport-dock",
    name: "Precision USB-C Multiport Dock",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/usb-c-multiport-dock-1.jpg", "/products/usb-c-multiport-dock-2.jpg"],
    description:
      "Slim 8-in-1 USB-C dock with HDMI 4K, Ethernet, SD/TF readers, and dual USB-A for a clean laptop setup.",
    features: ["8-in-1 connectivity", "4K HDMI output", "Gigabit Ethernet", "SD & TF card slots"],
    specifications: { Ports: "8", HDMI: "4K@60Hz", Material: "Aluminum", Color: "Space Grey" },
    price: 64.99,
    rating: 4.6,
    reviews: 158,
    stock: 80,
    featured: true,
    sku: "BAS-EL-003",
  },

  // ——— Home & Kitchen (1 reused + 3 new) ———
  {
    id: "p4",
    slug: "air-fryer",
    name: "Digital Air Fryer 5.8Qt",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/air-fryer-1.jpg", "/products/air-fryer-2.jpg"],
    description: "Large-capacity air fryer with 8 preset cooking functions, digital touchscreen, and dishwasher-safe basket.",
    features: ["5.8Qt capacity", "8 cooking presets", "Digital touchscreen", "Dishwasher-safe basket"],
    specifications: { Capacity: "5.8 Qt", Power: "1700W", Presets: "8 modes", Color: "Stainless/Black" },
    price: 89.99,
    salePrice: 74.99,
    rating: 4.8,
    reviews: 534,
    stock: 45,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "BAS-HK-001",
  },
  {
    id: "p5",
    slug: "ceramic-nonstick-pan-set",
    name: "Ceramic Nonstick Pan Trio",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/ceramic-nonstick-pan-set-1.jpg", "/products/ceramic-nonstick-pan-set-2.jpg"],
    description:
      "Three-piece ceramic nonstick pan set with even-heat bases and stay-cool handles for everyday cooking.",
    features: ["3-piece set", "Ceramic nonstick coating", "Even-heat base", "Oven-safe to 450°F"],
    specifications: { Pieces: "8 / 10 / 12 in", Material: "Aluminum + Ceramic", Induction: "Yes", Color: "Matte Black" },
    price: 79.99,
    rating: 4.7,
    reviews: 203,
    stock: 60,
    featured: true,
    sku: "BAS-HK-002",
  },
  {
    id: "p6",
    slug: "immersion-blender-pro",
    name: "Immersion Blender Pro",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/immersion-blender-pro-1.jpg", "/products/immersion-blender-pro-2.jpg"],
    description:
      "500W immersion blender with variable speed, whisk attachment, and 600ml chopper cup for soups and sauces.",
    features: ["500W motor", "Variable speed control", "Whisk + chopper cup", "Easy-clean shaft"],
    specifications: { Power: "500W", Attachments: "3", Cup: "600ml", Color: "White/Steel" },
    price: 42.99,
    salePrice: 34.99,
    rating: 4.5,
    reviews: 142,
    stock: 88,
    badge: "Sale",
    bestseller: true,
    sku: "BAS-HK-003",
  },
  {
    id: "p7",
    slug: "vacuum-food-sealer",
    name: "Compact Vacuum Food Sealer",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/vacuum-food-sealer-1.jpg", "/products/vacuum-food-sealer-2.jpg"],
    description:
      "Countertop vacuum sealer with dry/moist modes and starter bag roll for longer-lasting leftovers and meal prep.",
    features: ["Dry & moist modes", "One-touch sealing", "Starter bag roll", "Compact footprint"],
    specifications: { Modes: "2", Width: "12 in seal", Power: "110W", Color: "Graphite" },
    price: 49.99,
    rating: 4.6,
    reviews: 119,
    stock: 72,
    newArrival: true,
    sku: "BAS-HK-004",
  },

  // ——— Workspace (new) ———
  {
    id: "p8",
    slug: "under-desk-cable-tray",
    name: "Under-Desk Cable Tray System",
    category: "Workspace",
    categorySlug: "workspace",
    images: ["/products/under-desk-cable-tray-1.jpg", "/products/under-desk-cable-tray-2.jpg"],
    description:
      "Modular under-desk cable tray with magnetic clips and tool-free clamps for a cleaner workstation.",
    features: ["Modular tray design", "Magnetic cable clips", "Tool-free clamps", "Fits most desks"],
    specifications: { Length: "24 in", Material: "Powder-coated steel", Mount: "Clamp", Color: "Midnight" },
    price: 32.99,
    rating: 4.6,
    reviews: 97,
    stock: 110,
    featured: true,
    sku: "BAS-WS-001",
  },
  {
    id: "p9",
    slug: "dual-monitor-riser",
    name: "Dual Monitor Riser Shelf",
    category: "Workspace",
    categorySlug: "workspace",
    images: ["/products/dual-monitor-riser-1.jpg", "/products/dual-monitor-riser-2.jpg"],
    description:
      "Elevated dual-monitor riser with storage shelf underneath for keyboards, notebooks, and desk accessories.",
    features: ["Fits two monitors", "Under-shelf storage", "Non-slip pads", "Solid wood + steel"],
    specifications: { Width: "36 in", Height: "5.5 in", Material: "Oak + Steel", Color: "Natural/Black" },
    price: 69.99,
    rating: 4.7,
    reviews: 164,
    stock: 55,
    featured: true,
    bestseller: true,
    newArrival: true,
    sku: "BAS-WS-002",
  },
  {
    id: "p10",
    slug: "desk-organizer-system",
    name: "Modular Desk Organizer System",
    category: "Workspace",
    categorySlug: "workspace",
    images: ["/products/desk-organizer-system-1.jpg", "/products/desk-organizer-system-2.jpg"],
    description:
      "Interlocking desk organizer modules for pens, devices, and paper — rearrange as your workflow changes.",
    features: ["Interlocking modules", "Device stand slot", "Drawer compartment", "Matte finish"],
    specifications: { Modules: "5 pieces", Material: "ABS", Finish: "Matte", Color: "Cloud White" },
    price: 28.99,
    rating: 4.5,
    reviews: 88,
    stock: 140,
    sku: "BAS-WS-003",
  },

  // ——— Bathroom (1 reused + 2 new) ———
  {
    id: "p11",
    slug: "bath-towel-set",
    name: "Luxury Bath Towel Set",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/bath-towel-set-1.jpg", "/products/bath-towel-set-2.jpg"],
    description: "Six-piece premium cotton towel set including 2 bath towels, 2 hand towels, and 2 washcloths in soft neutral tones.",
    features: ["600 GSM cotton", "6-piece set", "Quick-drying weave", "Machine washable"],
    specifications: { Material: "100% Cotton", Weight: "600 GSM", Pieces: "6", Color: "Charcoal Grey" },
    price: 59.99,
    salePrice: 47.99,
    rating: 4.7,
    reviews: 298,
    stock: 90,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "BAS-BA-001",
  },
  {
    id: "p12",
    slug: "bamboo-bath-mat",
    name: "Slatted Bamboo Bath Mat",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/bamboo-bath-mat-1.jpg", "/products/bamboo-bath-mat-2.jpg"],
    description:
      "Water-resistant bamboo bath mat with anti-slip pads and easy-drain slats for a spa-clean bathroom floor.",
    features: ["Natural bamboo", "Anti-slip pads", "Easy-drain slats", "Quick-dry surface"],
    specifications: { Size: "24×16 in", Material: "Bamboo", Finish: "Water-resistant", Color: "Natural" },
    price: 34.99,
    rating: 4.6,
    reviews: 121,
    stock: 100,
    sku: "BAS-BA-002",
  },
  {
    id: "p13",
    slug: "automatic-soap-dispenser",
    name: "Sensor Soap Dispenser Duo",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/automatic-soap-dispenser-1.jpg", "/products/automatic-soap-dispenser-2.jpg"],
    description:
      "Touchless soap dispenser set with adjustable volume and rechargeable base — ideal for sink and shower areas.",
    features: ["Touchless IR sensor", "Adjustable volume", "USB-C rechargeable", "Two-pack set"],
    specifications: { Capacity: "350ml each", Power: "USB-C", Sensor: "IR", Color: "White" },
    price: 39.99,
    rating: 4.5,
    reviews: 156,
    stock: 85,
    newArrival: true,
    sku: "BAS-BA-003",
  },

  // ——— Beauty (new) ———
  {
    id: "p14",
    slug: "retinol-renewal-cream",
    name: "Retinol Night Renewal Cream",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/retinol-renewal-cream-1.jpg", "/products/retinol-renewal-cream-2.jpg"],
    description:
      "Dermatologist-tested night cream with encapsulated retinol and peptides for smoother-looking skin overnight.",
    features: ["Encapsulated retinol", "Peptide complex", "Fragrance-free", "Dermatologist tested"],
    specifications: { Volume: "1.7 oz", "Skin Type": "All types", "Cruelty Free": "Yes", Color: "Ivory jar" },
    price: 38.99,
    rating: 4.7,
    reviews: 274,
    stock: 120,
    featured: true,
    bestseller: true,
    sku: "BAS-BT-001",
  },
  {
    id: "p15",
    slug: "precision-makeup-brushes",
    name: "Precision Makeup Brush Set",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/precision-makeup-brushes-1.jpg", "/products/precision-makeup-brushes-2.jpg"],
    description:
      "Twelve-piece vegan brush set with labeled handles and travel case for face, eyes, and detailing.",
    features: ["12 vegan brushes", "Labeled handles", "Soft synthetic fibers", "Travel case included"],
    specifications: { Pieces: "12", Material: "Synthetic", Case: "Zippered", Color: "Rose Gold" },
    price: 29.99,
    rating: 4.6,
    reviews: 189,
    stock: 95,
    sku: "BAS-BT-002",
  },
  {
    id: "p16",
    slug: "facial-steam-spa",
    name: "Nano Facial Steam Spa",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/facial-steam-spa-1.jpg", "/products/facial-steam-spa-2.jpg"],
    description:
      "Nano ionic facial steamer with adjustable nozzle and auto shut-off for at-home spa sessions.",
    features: ["Nano ionic steam", "Adjustable nozzle", "Auto shut-off", "Large water tank"],
    specifications: { Runtime: "20 min", Capacity: "120ml", Power: "USB-C", Color: "Soft White" },
    price: 44.99,
    salePrice: 36.99,
    rating: 4.5,
    reviews: 132,
    stock: 70,
    badge: "Sale",
    newArrival: true,
    sku: "BAS-BT-003",
  },

  // ——— Family (2 reused + 1 new) ———
  {
    id: "p17",
    slug: "baby-monitor",
    name: "HD Video Baby Monitor",
    category: "Family",
    categorySlug: "family",
    images: ["/products/baby-monitor-1.jpg", "/products/baby-monitor-2.jpg"],
    description: "1080p HD baby monitor with night vision, two-way audio, temperature sensor, and 1000ft range for peace of mind.",
    features: ["1080p HD video", "Night vision", "Two-way audio", "Temperature sensor"],
    specifications: { Resolution: "1080p HD", Range: "1000 ft", Display: "5 inch", Color: "White" },
    price: 89.99,
    rating: 4.7,
    reviews: 267,
    stock: 35,
    featured: true,
    bestseller: true,
    sku: "BAS-FM-001",
  },
  {
    id: "p18",
    slug: "soft-plush-blanket",
    name: "Soft Plush Baby Blanket",
    category: "Family",
    categorySlug: "family",
    images: ["/products/soft-plush-blanket-1.jpg", "/products/soft-plush-blanket-2.jpg"],
    description: "Ultra-soft microfleece baby blanket that's gentle on sensitive skin. Machine washable and hypoallergenic.",
    features: ["Ultra-soft microfleece", "Hypoallergenic", "Machine washable", "Generous 40×30 in size"],
    specifications: { Material: "Microfleece", Size: "40×30 in", Care: "Machine wash cold", Color: "Soft Pink" },
    price: 22.99,
    rating: 4.8,
    reviews: 198,
    stock: 110,
    sku: "BAS-FM-002",
  },
  {
    id: "p19",
    slug: "kids-activity-table",
    name: "Kids Activity Table Set",
    category: "Family",
    categorySlug: "family",
    images: ["/products/kids-activity-table-1.jpg", "/products/kids-activity-table-2.jpg"],
    description:
      "Child-height activity table with two stools, dual storage bins, and a wipe-clean surface for crafts and homework.",
    features: ["Table + 2 stools", "Dual storage bins", "Wipe-clean top", "Rounded safe edges"],
    specifications: { "Age Range": "3–8 years", Material: "Engineered wood", Finish: "Non-toxic", Color: "Natural/Teal" },
    price: 79.99,
    rating: 4.6,
    reviews: 145,
    stock: 48,
    newArrival: true,
    featured: true,
    sku: "BAS-FM-003",
  },

  // ——— Sports (1 reused + 2 new) ———
  {
    id: "p20",
    slug: "yoga-mat",
    name: "Premium Non-Slip Yoga Mat",
    category: "Sports",
    categorySlug: "sports",
    images: ["/products/yoga-mat-1.jpg", "/products/yoga-mat-2.jpg"],
    description: "Extra-thick 6mm yoga mat with alignment lines, superior grip, and carrying strap. Ideal for yoga, pilates, and stretching.",
    features: ["6mm extra cushioning", "Alignment guide lines", "Non-slip texture", "Includes carrying strap"],
    specifications: { Thickness: "6mm", Dimensions: "72×24 in", Material: "TPE", Color: "Deep Teal" },
    price: 34.99,
    rating: 4.7,
    reviews: 389,
    stock: 100,
    featured: true,
    bestseller: true,
    sku: "BAS-SP-001",
  },
  {
    id: "p21",
    slug: "adjustable-kettlebell",
    name: "Adjustable Kettlebell 35lb",
    category: "Sports",
    categorySlug: "sports",
    images: ["/products/adjustable-kettlebell-1.jpg", "/products/adjustable-kettlebell-2.jpg"],
    description:
      "Space-saving adjustable kettlebell from 5–35 lb with quick-lock dial for strength training at home.",
    features: ["5–35 lb adjustable", "Quick-lock dial", "Ergonomic handle", "Compact footprint"],
    specifications: { Range: "5–35 lb", Material: "Cast iron + polymer", Grip: "Textured", Color: "Black" },
    price: 89.99,
    salePrice: 74.99,
    rating: 4.6,
    reviews: 211,
    stock: 40,
    badge: "Sale",
    bestseller: true,
    sku: "BAS-SP-002",
  },
  {
    id: "p22",
    slug: "speed-jump-rope",
    name: "Digital Speed Jump Rope",
    category: "Sports",
    categorySlug: "sports",
    images: ["/products/speed-jump-rope-1.jpg", "/products/speed-jump-rope-2.jpg"],
    description:
      "Weighted speed rope with digital jump counter, adjustable length, and ball-bearing handles for HIIT workouts.",
    features: ["Digital jump counter", "Ball-bearing spin", "Adjustable length", "Weighted cable"],
    specifications: { Length: "Adjustable to 10 ft", Display: "LCD", Battery: "CR2032", Color: "Orange/Black" },
    price: 19.99,
    rating: 4.4,
    reviews: 167,
    stock: 150,
    sku: "BAS-SP-003",
  },

  // ——— Outdoor (new) ———
  {
    id: "p23",
    slug: "rechargeable-camp-lantern",
    name: "Rechargeable Camp Lantern",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/rechargeable-camp-lantern-1.jpg", "/products/rechargeable-camp-lantern-2.jpg"],
    description:
      "1000-lumen rechargeable lantern with power-bank USB-C port, hanging hook, and weather-sealed housing.",
    features: ["1000 lumen output", "USB-C power bank", "Hanging hook", "IPX5 weather seal"],
    specifications: { Lumens: "1000", Runtime: "Up to 40 hrs", Battery: "5000mAh", Color: "Olive" },
    price: 36.99,
    rating: 4.7,
    reviews: 134,
    stock: 90,
    featured: true,
    newArrival: true,
    sku: "BAS-OD-001",
  },
  {
    id: "p24",
    slug: "insulated-picnic-cooler",
    name: "Insulated Picnic Cooler Tote",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/insulated-picnic-cooler-1.jpg", "/products/insulated-picnic-cooler-2.jpg"],
    description:
      "Soft-sided cooler tote with leak-proof liner, bottle holders, and shoulder strap for parks and road trips.",
    features: ["Leak-proof liner", "24-can capacity", "Bottle holders", "Shoulder strap"],
    specifications: { Capacity: "24 cans", Insulation: "PE foam", Material: "Polyester", Color: "Navy" },
    price: 42.99,
    rating: 4.5,
    reviews: 98,
    stock: 75,
    sku: "BAS-OD-002",
  },

  // ——— Pets (1 reused + 2 new) ———
  {
    id: "p25",
    slug: "dog-bed",
    name: "Orthopedic Dog Bed",
    category: "Pets",
    categorySlug: "pets",
    images: ["/products/dog-bed-1.jpg", "/products/dog-bed-2.jpg"],
    description: "Memory foam dog bed with removable washable cover and non-slip base. Supports joints for dogs of all sizes.",
    features: ["Memory foam core", "Removable washable cover", "Non-slip bottom", "Water-resistant liner"],
    specifications: { Size: "Large (36×28 in)", Material: "Memory Foam", Cover: "Plush Polyester", Color: "Grey" },
    price: 64.99,
    salePrice: 52.99,
    rating: 4.9,
    reviews: 445,
    stock: 50,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "BAS-PT-001",
  },
  {
    id: "p26",
    slug: "modular-cat-tower",
    name: "Modular Cat Tower Stack",
    category: "Pets",
    categorySlug: "pets",
    images: ["/products/modular-cat-tower-1.jpg", "/products/modular-cat-tower-2.jpg"],
    description:
      "Configurable cat tower with sisal posts, hideaway condo, and perch platforms that expand as your setup grows.",
    features: ["Modular stack design", "Sisal scratching posts", "Hideaway condo", "Plush perches"],
    specifications: { Height: "52 in", Material: "Particleboard + Sisal", Levels: "4", Color: "Beige/Grey" },
    price: 99.99,
    rating: 4.6,
    reviews: 178,
    stock: 35,
    newArrival: true,
    sku: "BAS-PT-002",
  },
  {
    id: "p27",
    slug: "pet-grooming-kit",
    name: "Everyday Pet Grooming Kit",
    category: "Pets",
    categorySlug: "pets",
    images: ["/products/pet-grooming-kit-1.jpg", "/products/pet-grooming-kit-2.jpg"],
    description:
      "Complete grooming kit with deshedding brush, nail clippers, comb, and storage pouch for dogs and cats.",
    features: ["Deshedding brush", "Nail clippers", "Fine-tooth comb", "Travel pouch"],
    specifications: { Pieces: "5", "Pet Size": "Small–Large", Material: "Stainless + ABS", Color: "Teal" },
    price: 27.99,
    rating: 4.5,
    reviews: 112,
    stock: 130,
    sku: "BAS-PT-003",
  },

  // ——— Travel (new) ———
  {
    id: "p28",
    slug: "compression-packing-cubes",
    name: "Compression Packing Cubes Set",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/compression-packing-cubes-1.jpg", "/products/compression-packing-cubes-2.jpg"],
    description:
      "Six-piece compression packing cube set that halves luggage volume and keeps outfits organized on the go.",
    features: ["6-piece set", "Compression zippers", "Mesh ID windows", "Water-resistant fabric"],
    specifications: { Pieces: "6", Material: "Nylon", Compression: "Yes", Color: "Slate Mix" },
    price: 34.99,
    rating: 4.8,
    reviews: 256,
    stock: 100,
    featured: true,
    bestseller: true,
    newArrival: true,
    sku: "BAS-TR-001",
  },
  {
    id: "p29",
    slug: "memory-foam-neck-pillow",
    name: "Contour Memory Foam Neck Pillow",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/memory-foam-neck-pillow-1.jpg", "/products/memory-foam-neck-pillow-2.jpg"],
    description:
      "Ergonomic travel neck pillow with washable cover, snap closure, and compact carry bag for flights and trains.",
    features: ["Contour memory foam", "Washable cover", "Snap closure", "Carry bag included"],
    specifications: { Material: "Memory Foam", Cover: "Velvet", Pack: "Yes", Color: "Charcoal" },
    price: 24.99,
    rating: 4.6,
    reviews: 201,
    stock: 120,
    sku: "BAS-TR-002",
  },
  {
    id: "p30",
    slug: "hangable-toiletry-kit",
    name: "Hangable Toiletry Kit",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/hangable-toiletry-kit-1.jpg", "/products/hangable-toiletry-kit-2.jpg"],
    description:
      "Waterproof toiletry kit with hanging hook, clear pockets, and zip compartments for TSA-friendly packing.",
    features: ["Hanging hook", "Clear wet pocket", "Multiple zip compartments", "Waterproof shell"],
    specifications: { Material: "TPU + Polyester", Hook: "Metal", Pockets: "6", Color: "Black" },
    price: 29.99,
    salePrice: 24.99,
    rating: 4.5,
    reviews: 143,
    stock: 95,
    badge: "Sale",
    sku: "BAS-TR-003",
  },

  // ——— Wellness (new) ———
  {
    id: "p31",
    slug: "compact-massage-gun",
    name: "Compact Percussion Massage Gun",
    category: "Wellness",
    categorySlug: "wellness",
    images: ["/products/compact-massage-gun-1.jpg", "/products/compact-massage-gun-2.jpg"],
    description:
      "Quiet percussion massage gun with four heads and five speeds for post-workout recovery at home or travel.",
    features: ["5 speed levels", "4 interchangeable heads", "Quiet brushless motor", "USB-C rechargeable"],
    specifications: { Speeds: "5", Heads: "4", Battery: "Up to 6 hrs", Color: "Midnight Blue" },
    price: 69.99,
    salePrice: 54.99,
    rating: 4.7,
    reviews: 312,
    stock: 65,
    badge: "Sale",
    featured: true,
    bestseller: true,
    newArrival: true,
    sku: "BAS-WL-001",
  },
  {
    id: "p32",
    slug: "weighted-sleep-mask",
    name: "Weighted Contour Sleep Mask",
    category: "Wellness",
    categorySlug: "wellness",
    images: ["/products/weighted-sleep-mask-1.jpg", "/products/weighted-sleep-mask-2.jpg"],
    description:
      "100% blackout sleep mask with gentle weighting and contoured eye cups for pressure-free rest.",
    features: ["100% blackout", "Gentle weighted design", "Contoured eye cups", "Adjustable strap"],
    specifications: { Weight: "120g", Material: "Silk blend", Fit: "One size", Color: "Midnight" },
    price: 22.99,
    rating: 4.6,
    reviews: 188,
    stock: 140,
    sku: "BAS-WL-002",
  },
  {
    id: "p33",
    slug: "posture-support-brace",
    name: "Adjustable Posture Support Brace",
    category: "Wellness",
    categorySlug: "wellness",
    images: ["/products/posture-support-brace-1.jpg", "/products/posture-support-brace-2.jpg"],
    description:
      "Breathable posture brace with adjustable straps to encourage upright alignment during desk work.",
    features: ["Breathable mesh", "Adjustable straps", "Discreet under clothes", "Unisex sizing"],
    specifications: { Sizes: "S–XL", Material: "Mesh + Nylon", Wear: "Under clothing", Color: "Black" },
    price: 27.99,
    rating: 4.4,
    reviews: 156,
    stock: 100,
    sku: "BAS-WL-003",
  },

  // ——— Toys & Games (new) ———
  {
    id: "p34",
    slug: "magnetic-tile-builders",
    name: "Magnetic Tile Builders 100pc",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/magnetic-tile-builders-1.jpg", "/products/magnetic-tile-builders-2.jpg"],
    description:
      "100-piece magnetic tile set with strong magnets and translucent shapes for open-ended STEM building.",
    features: ["100 magnetic tiles", "Strong safe magnets", "Translucent colors", "Idea booklet included"],
    specifications: { Pieces: "100", "Age Range": "3+ years", Material: "ABS + Magnets", Color: "Multi" },
    price: 49.99,
    rating: 4.8,
    reviews: 221,
    stock: 70,
    featured: true,
    bestseller: true,
    newArrival: true,
    sku: "BAS-TG-001",
  },
  {
    id: "p35",
    slug: "strategy-puzzle-adventure",
    name: "Strategy Puzzle Adventure Box",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/strategy-puzzle-adventure-1.jpg", "/products/strategy-puzzle-adventure-2.jpg"],
    description:
      "Family strategy puzzle box with five escalating challenge boards for cooperative problem-solving nights.",
    features: ["5 challenge boards", "Cooperative play", "Ages 8+", "Replayable scenarios"],
    specifications: { Challenges: "5", "Age Range": "8+ years", Players: "1–4", Color: "Multi" },
    price: 32.99,
    rating: 4.5,
    reviews: 94,
    stock: 80,
    sku: "BAS-TG-002",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
