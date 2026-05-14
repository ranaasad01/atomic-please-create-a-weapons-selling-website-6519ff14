import { Product } from "../types";

export const products: Product[] = [
  {
    id: "1",
    slug: "glock-17-gen5",
    name: "Glock 17 Gen5",
    brand: "Glock",
    category: "firearms",
    subcategory: "Pistols",
    price: 649.99,
    originalPrice: 749.99,
    image: "https://www.sportsmans.com/medias/glock-17-g5-front-serrations-9mm-luger-449in-black-ndlc-pistol-171-rounds-1538557-1.jpg?context=bWFzdGVyfGltYWdlc3w3MTU2NnxpbWFnZS9qcGVnfGFEa3lMMmd6Tnk4eE1qWTROVFkzT0RRM056TTBNaTh4TWpBd0xXTnZiblpsY25OcGIyNUdiM0p0WVhSZlltRnpaUzFqYjI1MlpYSnphVzl1Um05eWJXRjBYM050ZHkweE5UTTROVFUzTFRFdWFuQm58Yzc4ZDA2YWZlYzEzNzk4NGFlMTdkOWU2MWY1NTRjMzRlZTI0NjAyYjk0ZmMxZTAxZWY4YTY3YzBiYWQ3MTVmMw",
    images: [
      "https://www.sportsmans.com/medias/glock-17-g5-front-serrations-9mm-luger-449in-black-ndlc-pistol-171-rounds-1538557-1.jpg?context=bWFzdGVyfGltYWdlc3w3MTU2NnxpbWFnZS9qcGVnfGFEa3lMMmd6Tnk4eE1qWTROVFkzT0RRM056TTBNaTh4TWpBd0xXTnZiblpsY25OcGIyNUdiM0p0WVhSZlltRnpaUzFqYjI1MlpYSnphVzl1Um05eWJXRjBYM050ZHkweE5UTTROVFUzTFRFdWFuQm58Yzc4ZDA2YWZlYzEzNzk4NGFlMTdkOWU2MWY1NTRjMzRlZTI0NjAyYjk0ZmMxZTAxZWY4YTY3YzBiYWQ3MTVmMw",
      "/images/glock-17-gen5-side.jpg",
      "/images/glock-17-gen5-detail.jpg",
    ],
    description:
      "The Glock 17 Gen5 is the pinnacle of striker-fired pistol engineering. Featuring the MARKSMAN BARREL for enhanced accuracy, ambidextrous slide stop lever, and the nDLC finish for superior corrosion resistance. Trusted by law enforcement worldwide.",
    specs: {
      Caliber: "9x19mm",
      "Barrel Length": "4.49 in",
      "Overall Length": "7.95 in",
      Weight: "24.69 oz (unloaded)",
      Capacity: "17+1 rounds",
      "Frame Material": "Polymer",
      "Slide Material": "Steel (nDLC finish)",
      Action: "Safe Action",
      Sights: "Fixed / Adjustable",
    },
    badge: "sale",
    inStock: true,
    rating: 4.9,
    reviewCount: 312,
    featured: true,
    bestSeller: true,
  },
  {
    id: "2",
    slug: "ar15-tactical-rifle",
    name: "AR-15 Tactical Rifle",
    brand: "Smith & Wesson",
    category: "firearms",
    subcategory: "Rifles",
    price: 1299.99,
    image: "https://jtactical-images.s3.us-west-1.amazonaws.com/products/1722920541-kgmc0C62viXPNgx3mpNOGioUGU6Ra2M1BgyijZhH.jpg",
    images: [
      "https://jtactical-images.s3.us-west-1.amazonaws.com/products/1722920541-kgmc0C62viXPNgx3mpNOGioUGU6Ra2M1BgyijZhH.jpg",
      "/images/ar15-tactical-rifle-scope.jpg",
    ],
    description:
      "The M&P15 Sport II is built for reliability and performance. Features a 16-inch barrel, 6-position telescoping stock, and Magpul MOE handguard. Perfect for sport shooting, home defense, and tactical applications.",
    specs: {
      Caliber: "5.56 NATO / .223 Rem",
      "Barrel Length": "16 in",
      "Overall Length": "32-35 in",
      Weight: "6.45 lbs",
      Capacity: "30 rounds",
      "Stock Type": "6-Position Telescoping",
      Handguard: "Magpul MOE",
      Action: "Semi-Automatic",
      Finish: "Matte Black",
    },
    badge: "new",
    inStock: true,
    rating: 4.8,
    reviewCount: 187,
    featured: true,
    bestSeller: false,
  },
  {
    id: "3",
    slug: "remington-870-shotgun",
    name: "Remington 870 Express",
    brand: "Remington",
    category: "firearms",
    subcategory: "Shotguns",
    price: 449.99,
    image: "https://griffinhowe.com/wp-content/uploads/2025/06/REMD570397M_3-scaled.jpg",
    images: ["https://griffinhowe.com/wp-content/uploads/2025/06/REMD570397M_3-scaled.jpg"],
    description:
      "The Remington 870 is America's best-selling shotgun. Pump-action reliability with a 28-inch barrel, hardwood stock, and twin action bars for smooth cycling. Ideal for hunting, home defense, and sport shooting.",
    specs: {
      Gauge: "12 Gauge",
      "Barrel Length": "28 in",
      "Overall Length": "48 in",
      Weight: "7.5 lbs",
      Capacity: "4+1 rounds",
      Action: "Pump-Action",
      Stock: "Hardwood",
      Finish: "Matte Blued",
      Choke: "Modified RemChoke",
    },
    inStock: true,
    rating: 4.7,
    reviewCount: 254,
    featured: false,
    bestSeller: true,
  },
  {
    id: "4",
    slug: "ka-bar-usmc-knife",
    name: "Ka-Bar USMC Fighting Knife",
    brand: "Ka-Bar",
    category: "knives",
    subcategory: "Fixed Blade",
    price: 89.99,
    image: "https://m.media-amazon.com/images/I/51jdMP4F65L._AC_UF1000,1000_QL80_.jpg",
    images: [
      "https://m.media-amazon.com/images/I/51jdMP4F65L._AC_UF1000,1000_QL80_.jpg",
      "/images/kabar-usmc-knife-sheath.jpg",
    ],
    description:
      "The legendary Ka-Bar USMC Fighting Knife has been trusted by Marines since WWII. Features a 7-inch 1095 Cro-Van steel blade with a leather handle and leather sheath. Built for combat, survival, and utility.",
    specs: {
      "Blade Length": "7 in",
      "Overall Length": "11.875 in",
      "Blade Material": "1095 Cro-Van Steel",
      Handle: "Leather Stacked",
      Sheath: "Leather",
      Weight: "11.2 oz",
      "Blade Thickness": "0.165 in",
      Finish: "Black Epoxy Powder Coat",
      Origin: "USA",
    },
    badge: "best-seller",
    inStock: true,
    rating: 4.9,
    reviewCount: 891,
    featured: true,
    bestSeller: true,
  },
  {
    id: "5",
    slug: "benchmade-940-osborne",
    name: "Benchmade 940 Osborne",
    brand: "Benchmade",
    category: "knives",
    subcategory: "Folding Knife",
    price: 199.99,
    image: "https://cdn.shopify.com/s/files/1/0574/8041/3232/files/cytgscjf3huduwyt6xg0.jpg?v=1775863356",
    images: ["https://cdn.shopify.com/s/files/1/0574/8041/3232/files/cytgscjf3huduwyt6xg0.jpg?v=1775863356"],
    description:
      "The Benchmade 940 Osborne is a masterpiece of everyday carry design. Reverse tanto blade in CPM-S30V steel with an anodized aluminum handle. AXIS lock mechanism for one-handed operation.",
    specs: {
      "Blade Length": "3.4 in",
      "Overall Length": "7.87 in",
      "Blade Material": "CPM-S30V Stainless Steel",
      Handle: "Anodized Aluminum",
      "Lock Type": "AXIS Lock",
      Weight: "2.9 oz",
      "Blade Thickness": "0.115 in",
      Finish: "Satin",
      Origin: "USA",
    },
    badge: "new",
    inStock: true,
    rating: 4.8,
    reviewCount: 445,
    featured: false,
    bestSeller: false,
  },
  {
    id: "6",
    slug: "federal-9mm-ammo-50rd",
    name: "Federal Premium 9mm 124gr FMJ (50 Rounds)",
    brand: "Federal",
    category: "ammunition",
    subcategory: "Pistol Ammo",
    price: 24.99,
    image: "https://cdn11.bigcommerce.com/s-llwpiff/images/stencil/1280x1280/products/9874/36320/federal_premium_9mm__P_124gr_hst_point_50_box_P9HST3__02188.1755029967.png?c=2",
    images: ["https://cdn11.bigcommerce.com/s-llwpiff/images/stencil/1280x1280/products/9874/36320/federal_premium_9mm__P_124gr_hst_point_50_box_P9HST3__02188.1755029967.png?c=2"],
    description:
      "Federal Premium 9mm Luger 124-grain Full Metal Jacket ammunition. Consistent performance, reliable feeding, and clean burning powder. Ideal for range training and target shooting.",
    specs: {
      Caliber: "9mm Luger",
      "Bullet Weight": "124 gr",
      "Bullet Type": "Full Metal Jacket (FMJ)",
      "Muzzle Velocity": "1150 fps",
      "Muzzle Energy": "364 ft-lbs",
      "Round Count": "50 rounds",
      Primer: "Boxer",
      Casing: "Brass",
      Brand: "Federal Premium",
    },
    inStock: true,
    rating: 4.6,
    reviewCount: 1203,
    featured: false,
    bestSeller: true,
  },
  {
    id: "7",
    slug: "hornady-223-ammo-20rd",
    name: "Hornady .223 Rem 55gr V-MAX (20 Rounds)",
    brand: "Hornady",
    category: "ammunition",
    subcategory: "Rifle Ammo",
    price: 19.99,
    image: "https://alexandersstore.com/wp-content/uploads/2025/12/H8327_1.jpg",
    images: ["https://alexandersstore.com/wp-content/uploads/2025/12/H8327_1.jpg"],
    description:
      "Hornady Varmint Express .223 Remington with the legendary V-MAX bullet. Polymer tip initiates rapid, violent expansion for devastating terminal performance on varmints and predators.",
    specs: {
      Caliber: ".223 Remington",
      "Bullet Weight": "55 gr",
      "Bullet Type": "V-MAX Polymer Tip",
      "Muzzle Velocity": "3240 fps",
      "Muzzle Energy": "1282 ft-lbs",
      "Round Count": "20 rounds",
      Primer: "Boxer",
      Casing: "Brass",
      Brand: "Hornady",
    },
    badge: "sale",
    inStock: true,
    rating: 4.7,
    reviewCount: 567,
    featured: false,
    bestSeller: false,
  },
  {
    id: "8",
    slug: "tactical-plate-carrier",
    name: "Tactical Plate Carrier Vest",
    brand: "Condor",
    category: "accessories",
    subcategory: "Body Armor",
    price: 189.99,
    originalPrice: 249.99,
    image: "https://acelinkarmor.com/wp-content/uploads/2022/09/quadrelease-plate-carrier-2.0-1.jpg",
    images: ["https://acelinkarmor.com/wp-content/uploads/2022/09/quadrelease-plate-carrier-2.0-1.jpg"],
    description:
      "The Condor Sentry Plate Carrier is a lightweight, low-profile carrier designed for maximum mobility. MOLLE webbing throughout, quick-release shoulder straps, and compatibility with standard SAPI plates.",
    specs: {
      Material: "500D Nylon",
      "Plate Size": "10x12 in (SAPI)",
      "MOLLE Webbing": "Yes",
      "Quick Release": "Yes",
      Sizes: "S/M, L/XL",
      Weight: "2.1 lbs",
      Colors: "Black, Coyote, OD Green",
      "Hydration Compatible": "Yes",
      Origin: "USA",
    },
    badge: "sale",
    inStock: true,
    rating: 4.5,
    reviewCount: 234,
    featured: true,
    bestSeller: false,
  },
  {
    id: "9",
    slug: "red-dot-sight-holosun",
    name: "Holosun HS510C Red Dot Sight",
    brand: "Holosun",
    category: "accessories",
    subcategory: "Optics",
    price: 329.99,
    image: "https://i.ebayimg.com/images/g/~40AAOSwpaZlA1nc/s-l1200.jpg",
    images: ["https://i.ebayimg.com/images/g/~40AAOSwpaZlA1nc/s-l1200.jpg"],
    description:
      "The Holosun HS510C features a 2 MOA dot with 65 MOA circle reticle, solar failsafe, and shake-awake technology. Titanium housing with IP67 waterproofing. Compatible with AR-15 and most rifles.",
    specs: {
      Reticle: "2 MOA Dot / 65 MOA Circle",
      Magnification: "1x",
      "Battery Life": "50,000 hours",
      "Solar Panel": "Yes",
      "Shake Awake": "Yes",
      Waterproof: "IP67",
      Housing: "Titanium",
      Mount: "Picatinny Rail",
      Weight: "3.7 oz",
    },
    badge: "new",
    inStock: true,
    rating: 4.8,
    reviewCount: 389,
    featured: true,
    bestSeller: false,
  },
  {
    id: "10",
    slug: "sig-sauer-p320",
    name: "Sig Sauer P320 Full Size",
    brand: "Sig Sauer",
    category: "firearms",
    subcategory: "Pistols",
    price: 699.99,
    image: "https://www.sigsauer.com/media/catalog/product/cache/2f7933e2ff16f0ec074a16ab6b6195f2/3/2/320f-9-bss_1-new-trigger.jpg",
    images: ["https://www.sigsauer.com/media/catalog/product/cache/2f7933e2ff16f0ec074a16ab6b6195f2/3/2/320f-9-bss_1-new-trigger.jpg"],
    description:
      "The Sig Sauer P320 is the US Army's M17 service pistol. Modular design allows caliber and size changes. Striker-fired with a crisp, consistent trigger pull. Available in multiple configurations.",
    specs: {
      Caliber: "9mm",
      "Barrel Length": "4.7 in",
      "Overall Length": "8 in",
      Weight: "29.4 oz",
      Capacity: "17+1 rounds",
      Action: "Striker-Fired",
      Frame: "Polymer",
      Slide: "Stainless Steel",
      Finish: "Nitron",
    },
    inStock: true,
    rating: 4.8,
    reviewCount: 276,
    featured: false,
    bestSeller: true,
  },
  {
    id: "11",
    slug: "gerber-strongarm-knife",
    name: "Gerber StrongArm Fixed Blade",
    brand: "Gerber",
    category: "knives",
    subcategory: "Fixed Blade",
    price: 79.99,
    image: "https://www.gerbergear.com/-/media/products/2019/10/24/15/00/resource_gerberamericas_30-001058.jpg",
    images: ["https://www.gerbergear.com/-/media/products/2019/10/24/15/00/resource_gerberamericas_30-001058.jpg"],
    description:
      "The Gerber StrongArm is a full-tang fixed blade built for military and survival use. 420HC steel blade with a ceramic coating, rubberized handle, and multi-mount sheath system.",
    specs: {
      "Blade Length": "4.8 in",
      "Overall Length": "9.8 in",
      "Blade Material": "420HC Steel",
      Handle: "Rubberized Overmold",
      Sheath: "MOLLE Compatible",
      Weight: "7.2 oz",
      "Blade Thickness": "0.12 in",
      Finish: "Ceramic Coat",
      Origin: "USA",
    },
    inStock: true,
    rating: 4.6,
    reviewCount: 678,
    featured: false,
    bestSeller: true,
  },
  {
    id: "12",
    slug: "tactical-flashlight-streamlight",
    name: "Streamlight TLR-1 HL Weapon Light",
    brand: "Streamlight",
    category: "accessories",
    subcategory: "Lighting",
    price: 129.99,
    image: "https://www.streamlight.com/images/default-source/product-large-images/tlr-1-hl_black-new.jpg?sfvrsn=2b2bbcf0_42",
    images: ["https://www.streamlight.com/images/default-source/product-large-images/tlr-1-hl_black-new.jpg?sfvrsn=2b2bbcf0_42"],
    description:
      "The Streamlight TLR-1 HL delivers 1000 lumens of blinding white light. Rail-mounted design fits Glock, 1911, and most Picatinny rails. IPX7 waterproof with a 1.5-hour runtime.",
    specs: {
      Lumens: "1000",
      "Beam Distance": "200 m",
      Runtime: "1.5 hours",
      Waterproof: "IPX7",
      Battery: "2x CR123A",
      Mount: "Universal Rail",
      Weight: "4.18 oz",
      Housing: "Aluminum",
      Finish: "Matte Black",
    },
    badge: "best-seller",
    inStock: true,
    rating: 4.9,
    reviewCount: 512,
    featured: false,
    bestSeller: true,
  },
  {
    id: "13",
    slug: "winchester-12ga-ammo",
    name: "Winchester 12 Gauge 00 Buck (25 Rounds)",
    brand: "Winchester",
    category: "ammunition",
    subcategory: "Shotgun Ammo",
    price: 18.99,
    image: "https://cdn11.bigcommerce.com/s-ytlhuutjyr/images/stencil/1280x1280/products/9502/17791/226774529__27125.1759786839.jpg?c=1",
    images: ["https://cdn11.bigcommerce.com/s-ytlhuutjyr/images/stencil/1280x1280/products/9502/17791/226774529__27125.1759786839.jpg?c=1"],
    description:
      "Winchester Super-X 12 Gauge 00 Buckshot. 9 pellets per shell with consistent patterns and reliable cycling. The go-to choice for home defense and law enforcement.",
    specs: {
      Gauge: "12 Gauge",
      "Shot Size": "00 Buck",
      "Pellet Count": "9",
      "Muzzle Velocity": "1325 fps",
      "Shell Length": "2.75 in",
      "Round Count": "25 rounds",
      Wad: "Grex Buffered",
      Casing: "Plastic",
      Brand: "Winchester",
    },
    inStock: true,
    rating: 4.7,
    reviewCount: 834,
    featured: false,
    bestSeller: false,
  },
  {
    id: "14",
    slug: "colt-1911-classic",
    name: "Colt 1911 Classic Government",
    brand: "Colt",
    category: "firearms",
    subcategory: "Pistols",
    price: 999.99,
    image: "https://www.colt.com/wp-content/uploads/2022/12/1911-classic-.45.jpg",
    images: ["https://www.colt.com/wp-content/uploads/2022/12/1911-classic-.45.jpg"],
    description:
      "The Colt 1911 Government Model — over 100 years of proven performance. .45 ACP stopping power with a classic blued finish, rosewood grips, and the iconic single-action trigger. A true American legend.",
    specs: {
      Caliber: ".45 ACP",
      "Barrel Length": "5 in",
      "Overall Length": "8.5 in",
      Weight: "38 oz",
      Capacity: "7+1 rounds",
      Action: "Single-Action",
      Frame: "Steel",
      Grips: "Rosewood",
      Finish: "Blued",
    },
    badge: "new",
    inStock: true,
    rating: 4.9,
    reviewCount: 198,
    featured: true,
    bestSeller: false,
  },
  {
    id: "15",
    slug: "tactical-gun-cleaning-kit",
    name: "Otis Elite Cleaning System",
    brand: "Otis",
    category: "accessories",
    subcategory: "Maintenance",
    price: 59.99,
    image: "https://cdn11.bigcommerce.com/s-bbli6tc1w6/images/stencil/original/products/268/6117/FG-1000_PRODUCT_FRONT_REV250515_WEB__84617.1770672332.jpg?c=2",
    images: ["https://cdn11.bigcommerce.com/s-bbli6tc1w6/images/stencil/original/products/268/6117/FG-1000_PRODUCT_FRONT_REV250515_WEB__84617.1770672332.jpg?c=2"],
    description:
      "The Otis Elite Cleaning System is the most comprehensive portable cleaning kit available. Includes bronze brushes, slotted tips, T-handles, and Memory-Flex cables for all calibers from .17 to 12 gauge.",
    specs: {
      Calibers: ".17 to 12 Gauge",
      Pieces: "65+",
      Case: "Soft-Sided Nylon",
      Cables: "Memory-Flex",
      Brushes: "Bronze & Nylon",
      Solvents: "Not Included",
      Weight: "1.2 lbs",
      Dimensions: "9x6x2 in",
      Origin: "USA",
    },
    inStock: false,
    badge: "out-of-stock",
    rating: 4.7,
    reviewCount: 423,
    featured: false,
    bestSeller: false,
  },
];

export const categories = [
  {
    id: "firearms",
    name: "Firearms",
    description: "Pistols, rifles, shotguns & more",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/M16_and_AK-47_comparison.png",
    count: products.filter((p) => p.category === "firearms").length,
  },
  {
    id: "knives",
    name: "Knives",
    description: "Fixed blade, folding & tactical",
    image: "http://seidoknives.com/cdn/shop/files/SeidoHero5-PieceMasterChefKnifeSet_1_1.jpg?v=1762439577",
    count: products.filter((p) => p.category === "knives").length,
  },
  {
    id: "ammunition",
    name: "Ammunition",
    description: "Pistol, rifle & shotgun ammo",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7c/A_close_up_of_0.50_Caliber_%2812.7_mm%29_Browning_Ball_M33_Ammunition_loaded_onto_a_Browning_M2_HB_0.50_caliber_heavy_machine.JPEG",
    count: products.filter((p) => p.category === "ammunition").length,
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Optics, lights, gear & more",
    image: "https://panaxmart.com/cdn/shop/articles/Jewelry-laydown-two.jpg?v=1695801014&width=1100",
    count: products.filter((p) => p.category === "accessories").length,
  },
];

export const brands = [...new Set(products.map((p) => p.brand))].sort();

export const mockOrders = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered" as const,
    items: [
      { product: products[0], quantity: 1 },
      { product: products[5], quantity: 2 },
    ],
    total: 699.97,
    shippingAddress: {
      firstName: "John",
      lastName: "Doe",
      street: "123 Tactical Ave",
      city: "Phoenix",
      state: "AZ",
      zip: "85001",
      country: "USA",
    },
    trackingNumber: "1Z999AA10123456784",
  },
  {
    id: "ORD-2024-002",
    date: "2024-02-20",
    status: "shipped" as const,
    items: [{ product: products[3], quantity: 1 }],
    total: 89.99,
    shippingAddress: {
      firstName: "John",
      lastName: "Doe",
      street: "123 Tactical Ave",
      city: "Phoenix",
      state: "AZ",
      zip: "85001",
      country: "USA",
    },
    trackingNumber: "1Z999AA10123456785",
  },
  {
    id: "ORD-2024-003",
    date: "2024-03-05",
    status: "processing" as const,
    items: [
      { product: products[8], quantity: 1 },
      { product: products[11], quantity: 1 },
    ],
    total: 459.98,
    shippingAddress: {
      firstName: "John",
      lastName: "Doe",
      street: "123 Tactical Ave",
      city: "Phoenix",
      state: "AZ",
      zip: "85001",
      country: "USA",
    },
  },
];
