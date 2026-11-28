export interface StartupEquipmentItem {
  id: string;
  name: string;
  category: 'cooking' | 'prep' | 'temperature' | 'packaging_tool' | 'compliance';
  spec: string;
  supplier: string;
  supplierUrlHint: string;
  unitCostGbp: number;
  qtyNeeded: number;
  totalCostGbp: number;
  essentialForDrop1: boolean;
  chefTommyTip: string;
}

export interface LuxuryPackagingItem {
  id: string;
  name: string;
  role: 'outer_box' | 'thermal_liner' | 'ice_pack' | 'soup_pouch' | 'bread_sleeve' | 'glass_jar' | 'pipette' | 'print_collateral' | 'tamper_seal';
  luxuryDetails: string;
  dimensionOrVolume: string;
  supplier: string;
  supplierWebsite: string;
  packSize: number;
  unitCostGbp: number;
  qtyFor50Kits: number;
  batchCost50Gbp: number;
  thermalSafetyRating: string;
}

export interface WholesaleIngredientItem {
  id: string;
  ingredient: string;
  category: 'fresh_produce' | 'dairy_fats' | 'stocks_reductions' | 'artisan_bakery' | 'molecular_oils' | 'dry_stores';
  qtyPerKitDisplay: string;
  qtyFor50Kits: number;
  unit: 'kg' | 'L' | 'units' | 'bottles' | 'tubs';
  supplier: string;
  supplierPackSize: string;
  supplierPackPriceGbp: number;
  totalCost50KitsGbp: number;
  allergens: string[];
  chefTommyNote: string;
}

// Fixed Equipment Needed To Start
export const STARTUP_EQUIPMENT_ITEMS: StartupEquipmentItem[] = [
  {
    id: 'eq-stockpot-20l',
    name: '3x Heavy Catering Stockpots (20L–30L) [ALREADY OWNED]',
    category: 'cooking',
    spec: 'Triple-layer sandwich induction base commercial stockpots. Prevents dairy and starch scorching across 3 concurrent batches.',
    supplier: 'Chef TKW Fortress Inventory (Already In Kitchen)',
    supplierUrlHint: 'Saved £78.50! Chef already owns 3 high-quality pots',
    unitCostGbp: 0.00,
    qtyNeeded: 3,
    totalCostGbp: 0.00,
    essentialForDrop1: true,
    chefTommyTip: 'SAVED £78.50: You already have 3 quality pots! This eliminates your biggest equipment expense. Having 3 pots means you can simmer Ayrshire Leek & Potato in Pot 1, Crème de Barry in Pot 2, and bone broth in Pot 3 simultaneously.'
  },
  {
    id: 'eq-stick-blender-750w',
    name: 'High-Torque Commercial Immersion Stick Blender',
    category: 'prep',
    spec: '750W motor with 400mm stainless blending shaft, titanium-coated blades for micro-emulsion velocity.',
    supplier: 'Cater-Kwik / Nisbets (Dynamic or Waring Heavy Duty)',
    supplierUrlHint: 'caterkwik.co.uk · Dynamic Master series',
    unitCostGbp: 95.00,
    qtyNeeded: 1,
    totalCostGbp: 95.00,
    essentialForDrop1: true,
    chefTommyTip: 'Domestic 200W hand blenders will overheat and burn their motors out on a 15-litre stockpot. A commercial 750W stick creates that silky coat-your-spoon French velouté texture.'
  },
  {
    id: 'eq-digital-probe-thermapen',
    name: 'Calibrated SuperFast Food Probe Thermometer',
    category: 'temperature',
    spec: '±0.4°C certified accuracy, 1-second ultra-fast thermal response with UKAS calibration certificate.',
    supplier: 'Electronic Temperature Instruments (ETI Ltd) Worthing',
    supplierUrlHint: 'thermometer.co.uk · Thermapen Classic / Food Check',
    unitCostGbp: 38.00,
    qtyNeeded: 1,
    totalCostGbp: 38.00,
    essentialForDrop1: true,
    chefTommyTip: 'Your probe is your legal shield with the EHO. Probe every batch at 82°C cook temp, and verify rapid chill to below 5°C before sealing into pouches.'
  },
  {
    id: 'eq-precision-scale',
    name: 'Dual-Range Precision Digital Kitchen Scale',
    category: 'prep',
    spec: '0.1g resolution for seasonings/gums up to 5kg heavy platform for bulk veg with one-touch tare.',
    supplier: 'Amazon Business / Nisbets Salter',
    supplierUrlHint: 'nisbets.co.uk · High-precision platform scale',
    unitCostGbp: 22.00,
    qtyNeeded: 1,
    totalCostGbp: 22.00,
    essentialForDrop1: true,
    chefTommyTip: 'Weigh every single gram of salt, shallots, and butter. Batch 1 must taste identical to Batch 50.'
  },
  {
    id: 'eq-portion-ladle-500ml',
    name: 'One-Piece Stainless Steel Portion Ladle (500ml)',
    category: 'prep',
    spec: '18/10 stainless steel, hooked handle, pouring rim to eliminate drips during pouching.',
    supplier: 'Nisbets Catering Supplies',
    supplierUrlHint: 'nisbets.co.uk · Vogue heavy ladle',
    unitCostGbp: 12.50,
    qtyNeeded: 1,
    totalCostGbp: 12.50,
    essentialForDrop1: true,
    chefTommyTip: 'One scoop = exactly one 500ml portion. Speeds up pouch filling to under 4 seconds per bag.'
  },
  {
    id: 'eq-impulse-heat-sealer',
    name: '300mm Heavy-Duty Impulse Bag Heat Sealer',
    category: 'packaging_tool',
    spec: '300W impulse element with 3mm wide waterproof seal line and adjustable timer for heavy vacuum pouches.',
    supplier: 'Raja Pack UK / We-Can-Source-It',
    supplierUrlHint: 'rajapack.co.uk · Impulse sealer FS-300',
    unitCostGbp: 39.99,
    qtyNeeded: 1,
    totalCostGbp: 39.99,
    essentialForDrop1: true,
    chefTommyTip: 'Hermetically seals the soup pouch mouth. Gives customers confidence with 100% leak-proof transit on courier vans.'
  },
  {
    id: 'eq-hygiene-cert-sfbb',
    name: 'Level 2 Food Hygiene Cert & FSA Council Registration',
    category: 'compliance',
    spec: 'City & Guilds accredited Level 2 Food Safety and Hygiene for Catering + FSA SFBB pack binder.',
    supplier: 'High Speed Training UK / Local Council FSA',
    supplierUrlHint: 'highspeedtraining.co.uk (£15 online course, takes 2h)',
    unitCostGbp: 15.00,
    qtyNeeded: 1,
    totalCostGbp: 15.00,
    essentialForDrop1: true,
    chefTommyTip: 'Registration with your local council is free by law. Doing the Level 2 course online takes 2 hours and proves professional credentials.'
  },
  {
    id: 'eq-sanitizer-boards',
    name: 'BS EN 1276 Sanitizer Spray + Colour-Coded Boards',
    category: 'compliance',
    spec: '3x High-density polyethylene cutting boards (Green for veg, Yellow for cooked, Blue for bakery) + food-contact sanitizer spray & blue catering paper roll.',
    supplier: 'Nisbets Catering Supplies',
    supplierUrlHint: 'nisbets.co.uk · Hygiplas board set & Evans sanitizer',
    unitCostGbp: 24.00,
    qtyNeeded: 1,
    totalCostGbp: 24.00,
    essentialForDrop1: true,
    chefTommyTip: 'EHO inspectors always inspect board separation and blue roll. Keep raw potatoes away from cooked garnish surfaces.'
  }
];

// High-Luxury Packaging Suite for 50 Kits (Plain Black & Woolcool System)
export const LUXURY_PACKAGING_ITEMS: LuxuryPackagingItem[] = [
  {
    id: 'pkg-outer-carton',
    name: 'Plain Matte Black Luxury Courier Box (Double-Wall Flute)',
    role: 'outer_box',
    luxuryDetails: 'Heavyweight fluted rigid mailer box finished in satin matte black. Understated, stealth luxury aesthetic. Plain black exterior eliminates expensive £350 custom printing plate charges while providing a stunning canvas for metallic or gold tamper seals.',
    dimensionOrVolume: '280mm (L) x 220mm (W) x 180mm (H)',
    supplier: 'Tiny Box Company / Raja Pack UK / Kite Packaging',
    supplierWebsite: 'tinyboxcompany.co.uk / kitepackaging.co.uk',
    packSize: 50,
    unitCostGbp: 1.38,
    qtyFor50Kits: 50,
    batchCost50Gbp: 69.00,
    thermalSafetyRating: 'Rigid puncture-resistant courier barrier'
  },
  {
    id: 'pkg-woolcool-liner',
    name: 'Woolcool 100% British Sheep Wool Insulated Liners',
    role: 'thermal_liner',
    luxuryDetails: 'Pure natural British sheep wool sealed in micro-perforated food-grade wrap. Ultra-luxurious tactile unboxing feel, 100% biodegradable and compostable. Unbeatable natural insulation.',
    dimensionOrVolume: 'Pre-fitted for 2-portion chilled carton',
    supplier: 'Woolcool Ltd (Stone, Staffordshire)',
    supplierWebsite: 'woolcool.com / hydropac.co.uk',
    packSize: 50,
    unitCostGbp: 1.85,
    qtyFor50Kits: 50,
    batchCost50Gbp: 92.50,
    thermalSafetyRating: 'Certified 48-Hour Sub-4°C Thermal Buffer'
  },
  {
    id: 'pkg-gel-ice-packs',
    name: 'Hydropac 500g Ultra-Chilled Ice Gel Packs (x2 per Kit)',
    role: 'ice_pack',
    luxuryDetails: 'Non-toxic, high-density polymer refrigerant gel packs. Freeze solid at -18°C. Do not sweat or leak water onto sourdough like raw ice cubes.',
    dimensionOrVolume: '2x 500g packs per kit (100 packs total for 50 kits)',
    supplier: 'Hydropac Ltd / Kite Packaging',
    supplierWebsite: 'hydropac.co.uk',
    packSize: 100,
    unitCostGbp: 0.42,
    qtyFor50Kits: 100,
    batchCost50Gbp: 42.00,
    thermalSafetyRating: 'Refrigerated Cold Chain Anchor (<2°C hold)'
  },
  {
    id: 'pkg-soup-pouches',
    name: 'Stand-Up Cryovac Heat-Seal Pouches (Saves on Plastic Containers)',
    role: 'soup_pouch',
    luxuryDetails: 'SAVES £20+ PER BATCH VS BULKY PLASTIC TUBS (£0.19 vs £0.65 each). High-barrier, puncture-proof stand-up pouches with tear notch and heat-sealable mouth. Stores completely flat in kitchen, 100% leak-proof during courier transit, and fits snugly inside Woolcool wrap.',
    dimensionOrVolume: '750ml – 1000ml liquid capacity (160 x 260 + 80mm)',
    supplier: 'PouchDirect UK / We-Can-Source-It UK',
    supplierWebsite: 'pouchdirect.co.uk',
    packSize: 100,
    unitCostGbp: 0.19,
    qtyFor50Kits: 50,
    batchCost50Gbp: 9.50,
    thermalSafetyRating: 'Food-safe 95°C hot-fill and -25°C freeze rated'
  },
  {
    id: 'pkg-sourdough-sleeve',
    name: 'Micro-Perforated Artisan Sourdough Bakery Sleeve',
    role: 'bread_sleeve',
    luxuryDetails: 'Unbleached natural kraft paper sleeve with micro-perforations to allow artisan sourdough crust to breathe while preventing moisture condensation. Branded with gold label seal.',
    dimensionOrVolume: 'Fits 550g artisan sourdough boule',
    supplier: 'BioPak UK / Planglow Packaging',
    supplierWebsite: 'biopak.co.uk',
    packSize: 50,
    unitCostGbp: 0.24,
    qtyFor50Kits: 50,
    batchCost50Gbp: 12.00,
    thermalSafetyRating: 'Non-refrigerated ambient bakery barrier'
  },
  {
    id: 'pkg-amber-glass-jars',
    name: 'Amber Glass Pots with Black Aluminium Lids (60ml / 90ml)',
    role: 'glass_jar',
    luxuryDetails: 'Apothecary-style amber UV-shield glass jars containing estate cultured chive butter or toasted garlic brioche croutons. Reusable, premium luxury tactile weight in hand.',
    dimensionOrVolume: '60ml / 90ml amber pharmaceutical glass',
    supplier: 'Ampulla Packaging (Hyde, Cheshire)',
    supplierWebsite: 'ampulla.co.uk',
    packSize: 50,
    unitCostGbp: 0.55,
    qtyFor50Kits: 50,
    batchCost50Gbp: 27.50,
    thermalSafetyRating: 'Airtight leak-proof food glass'
  },
  {
    id: 'pkg-molecular-pipette',
    name: 'Sterile Amber Laboratory Dropper Pipettes (15ml)',
    role: 'pipette',
    luxuryDetails: 'Sterile amber food vial with squeezer bulb. Contains smoked oak infused cold-pressed oil or white truffle extract. Creates interactive culinary flair when drizzled at the dining table.',
    dimensionOrVolume: '15ml capacity with graduated measure lines',
    supplier: 'Laboratory Direct UK / Ampulla Packaging',
    supplierWebsite: 'ampulla.co.uk',
    packSize: 50,
    unitCostGbp: 0.18,
    qtyFor50Kits: 50,
    batchCost50Gbp: 9.00,
    thermalSafetyRating: 'Sealed food-grade polymer'
  },
  {
    id: 'pkg-chef-finishing-card',
    name: '350gsm Silk Finish Chef Reheating & Provenance Card',
    role: 'print_collateral',
    luxuryDetails: 'Heavyweight matte-laminated silk A5 card featuring Chef TKW’s 8-minute reheating guide, historical dish story, allergen table, and hand-stamped batch certification number.',
    dimensionOrVolume: 'A5 (148 x 210mm) double-sided full colour',
    supplier: 'Solopress UK / Instantprint',
    supplierWebsite: 'solopress.com',
    packSize: 50,
    unitCostGbp: 0.32,
    qtyFor50Kits: 50,
    batchCost50Gbp: 16.00,
    thermalSafetyRating: 'Waterproof matte varnish coated'
  },
  {
    id: 'pkg-natashas-law-labels',
    name: 'Natasha’s Law Compliant Waterproof Vinyl Labels (100x75mm)',
    role: 'print_collateral',
    luxuryDetails: 'Gloss vinyl waterproof adhesive label with ingredients in descending weight, 14 statutory allergens highlighted in bold black font, storage advice, and batch expiry date.',
    dimensionOrVolume: '100mm x 75mm waterproof vinyl',
    supplier: 'Avery WePrint UK / Label Planet',
    supplierWebsite: 'avery.co.uk',
    packSize: 50,
    unitCostGbp: 0.26,
    qtyFor50Kits: 50,
    batchCost50Gbp: 13.00,
    thermalSafetyRating: 'Moisture and condensation resistant'
  },
  {
    id: 'pkg-security-tape',
    name: 'Reinforced Cold-Chain Tamper-Evident Box Tape',
    role: 'tamper_seal',
    luxuryDetails: 'Heavy fiberglass reinforced Kraft tape printed "PERISHABLE COLD-CHAIN CHILLED FOOD · KEEP UPRIGHT · DELIVER WITHIN 24 HOURS". Shows immediate visual evidence if tampered with.',
    dimensionOrVolume: '50mm wide x 50m heavy roll',
    supplier: 'Raja Pack UK',
    supplierWebsite: 'rajapack.co.uk',
    packSize: 1,
    unitCostGbp: 6.00,
    qtyFor50Kits: 1,
    batchCost50Gbp: 6.00,
    thermalSafetyRating: 'Industrial adhesive seal'
  }
];

// Wholesale Ingredients Needed for 50 Kits of Ayrshire Leek & Potato Velouté (75 Litres)
export const WHOLESALE_INGREDIENTS_50_KITS: WholesaleIngredientItem[] = [
  {
    id: 'ing-ayrshire-potatoes',
    ingredient: 'Ayrshire New Potatoes (Washed & Selected)',
    category: 'fresh_produce',
    qtyPerKitDisplay: '420g',
    qtyFor50Kits: 21.0,
    unit: 'kg',
    supplier: 'New Covent Garden / Spitalfields / Booker Produce',
    supplierPackSize: '25kg Hessian Sack',
    supplierPackPriceGbp: 23.10,
    totalCost50KitsGbp: 23.10,
    allergens: [],
    chefTommyNote: 'Natural starch source. Simmering at low flame extracts velvety smoothness so you do not need heavy flour thickeners.'
  },
  {
    id: 'ing-garden-leeks',
    ingredient: 'Fresh British Garden Leeks (Trimmed)',
    category: 'fresh_produce',
    qtyPerKitDisplay: '320g',
    qtyFor50Kits: 16.0,
    unit: 'kg',
    supplier: 'Booker Wholesale / City Produce Market',
    supplierPackSize: '5kg Wholesale Box x 3.5',
    supplierPackPriceGbp: 7.55,
    totalCost50KitsGbp: 26.40,
    allergens: [],
    chefTommyNote: 'Sweat low and slow in unsalted butter with the lid on for 15 minutes until sweet and melted before adding stock.'
  },
  {
    id: 'ing-onions-shallots',
    ingredient: 'Sweet Spanish Onions & French Banana Shallots',
    category: 'fresh_produce',
    qtyPerKitDisplay: '120g',
    qtyFor50Kits: 6.0,
    unit: 'kg',
    supplier: 'Booker Wholesale / Bestway',
    supplierPackSize: '10kg Sack',
    supplierPackPriceGbp: 7.20,
    totalCost50KitsGbp: 7.20,
    allergens: [],
    chefTommyNote: 'Adds natural sweetness and aromatic foundation.'
  },
  {
    id: 'ing-veg-stock-paste',
    ingredient: 'Rich Golden Vegetable Stock Reduction Paste',
    category: 'stocks_reductions',
    qtyPerKitDisplay: '80g concentrated paste (reconstitutes to 32.5L stock)',
    qtyFor50Kits: 4.0,
    unit: 'kg',
    supplier: 'Essential Cuisine / Booker Catering Hub',
    supplierPackSize: '1kg Chef Tub x 4',
    supplierPackPriceGbp: 7.50,
    totalCost50KitsGbp: 30.00,
    allergens: ['CELERY'],
    chefTommyNote: 'Using high-gelatin chef paste guarantees depth of umami without watery thin stock.'
  },
  {
    id: 'ing-farm-butter',
    ingredient: 'West Country Salted Farm Butter (82% Butterfat)',
    category: 'dairy_fats',
    qtyPerKitDisplay: '90g (40g for sweat + 50g for whipped cultured butter pot)',
    qtyFor50Kits: 4.5,
    unit: 'kg',
    supplier: 'Booker Wholesale / Arla Dairy Foodservice',
    supplierPackSize: '250g Blocks x 18 (Catering Case)',
    supplierPackPriceGbp: 23.40,
    totalCost50KitsGbp: 23.40,
    allergens: ['MILK'],
    chefTommyNote: 'Whip 2.5kg with sea salt flakes and fresh chopped chives for the luxury glass butter pots.'
  },
  {
    id: 'ing-double-cream',
    ingredient: 'Jersey / West Country Heavy Double Cream',
    category: 'dairy_fats',
    qtyPerKitDisplay: '160ml',
    qtyFor50Kits: 8.0,
    unit: 'L',
    supplier: 'Booker Wholesale Catering Hub',
    supplierPackSize: '2-Litre Catering Carton x 4',
    supplierPackPriceGbp: 6.20,
    totalCost50KitsGbp: 24.80,
    allergens: ['MILK'],
    chefTommyNote: 'Stirred in at the very end of blending off the heat. Never boil double cream violently or it curdles.'
  },
  {
    id: 'ing-white-wine',
    ingredient: 'Dry Crisp French White Wine (Sauvignon / Ugni Blanc)',
    category: 'stocks_reductions',
    qtyPerKitDisplay: '60ml',
    qtyFor50Kits: 3.0,
    unit: 'L',
    supplier: 'Booker Wholesale (Trade Wine Box)',
    supplierPackSize: '3-Litre Bag-in-Box',
    supplierPackPriceGbp: 12.50,
    totalCost50KitsGbp: 12.50,
    allergens: ['SULPHITES'],
    chefTommyNote: 'Deglaze the sweated leeks and onions with white wine and reduce by half to unlock bright acidity.'
  },
  {
    id: 'ing-fresh-chives-thyme',
    ingredient: 'Fresh Garden Chives & Sprigs of English Thyme',
    category: 'fresh_produce',
    qtyPerKitDisplay: '20g',
    qtyFor50Kits: 1.0,
    unit: 'kg',
    supplier: 'City Produce Market / Booker',
    supplierPackSize: '500g Bunch x 2',
    supplierPackPriceGbp: 4.50,
    totalCost50KitsGbp: 9.00,
    allergens: [],
    chefTommyNote: 'Finely snipped chives folded into the whipped butter pot.'
  },
  {
    id: 'ing-smoked-oil',
    ingredient: 'Smoked Oak Cold-Pressed Finishing Oil',
    category: 'molecular_oils',
    qtyPerKitDisplay: '15ml (filled into amber pipette)',
    qtyFor50Kits: 750,
    unit: 'bottles',
    supplier: 'Oak Smoked Specialties / Cotswold Gold',
    supplierPackSize: '750ml Chef Bottle x 1',
    supplierPackPriceGbp: 18.00,
    totalCost50KitsGbp: 18.00,
    allergens: [],
    chefTommyNote: 'Siphoned directly into the 15ml pipettes. Customer drops 3 drops over hot soup for instant campfire oak perfume.'
  },
  {
    id: 'ing-artisan-sourdough',
    ingredient: 'Par-Baked Artisan Sourdough Boules (550g each)',
    category: 'artisan_bakery',
    qtyPerKitDisplay: '1 Whole Boule (550g)',
    qtyFor50Kits: 50,
    unit: 'units',
    supplier: 'Specialty Craft Wholesale Bakery / Brakes Artisan',
    supplierPackSize: 'Case of 25 x 2 cases',
    supplierPackPriceGbp: 35.00,
    totalCost50KitsGbp: 70.00,
    allergens: ['WHEAT / GLUTEN'],
    chefTommyNote: 'Par-baked at 85%. Customer mists with water and bakes 10 mins at home for blistering hot sourdough crust.'
  },
  {
    id: 'ing-seasonings-garlic',
    ingredient: 'Maldon Sea Salt Flakes, White Pepper & Garlic Confit',
    category: 'dry_stores',
    qtyPerKitDisplay: '15g',
    qtyFor50Kits: 1.0,
    unit: 'kg',
    supplier: 'Store Cupboard / Booker',
    supplierPackSize: 'Bulk Pack',
    supplierPackPriceGbp: 6.50,
    totalCost50KitsGbp: 6.50,
    allergens: [],
    chefTommyNote: 'White pepper maintains immaculate pale velvet appearance without black specks.'
  }
];

// Financial Summary Engine Constants
export const VALIDATION_25_PROFILE = {
  standardKitPriceGbp: 29.50,
  targetThresholdKits: 25,
  preOrderGrossRevenueGbp: 737.50, // 25 * 29.50
  
  // Total Costs for 25 Kits Batch (Funded 100% by Pre-Orders)
  totalIngredientsCost25Gbp: 125.45, // £5.02 per kit
  totalLuxuryPackagingCost25Gbp: 140.00, // £5.60 per kit (plain black box + pouches + woolcool)
  totalDhlCourierCost25Gbp: 148.75, // 25 * £5.95
  totalPaymentMerchantFees25Gbp: 18.44, // 2.5% on £737.50
  
  totalBatchFulfillmentCostGbp: 432.64, // £17.31 per kit
  batchNetProfitGbp: 304.86, // £737.50 - £432.64 (41.3% net margin!)
  outOfPocketRequiredGbp: 0.00, // £0.00 of personal money needed!
  refundGuaranteeNotice: 'If 25 pre-orders are not reached by Wednesday 23:59, all customer payments are refunded in full with zero fee.'
};

export const BATCH_FINANCIAL_PROFILE = {
  standardKitPriceGbp: 29.50,
  targetBatchKits: 50,
  preOrderGrossRevenueGbp: 1475.00, // 50 * 29.50
  
  // Total Costs for 50 Kits Batch
  totalIngredientsCost50Gbp: 250.90, // £5.02 per kit
  totalLuxuryPackagingCost50Gbp: 280.00, // £5.60 per kit (saved on soup containers!)
  totalDhlCourierCost50Gbp: 297.50, // 50 * £5.95
  totalPaymentMerchantFees50Gbp: 36.88, // 2.5% on £1,475.00
  
  totalBatchFulfillmentCostGbp: 865.28, // £17.31 per kit
  batchNetProfitGbp: 609.72, // £1,475.00 - £865.28 = £12.19 net profit per kit (41.3% net margin)
  
  // One-Time Fixed Equipment (Reduced: Chef TKW already owns 3 commercial pots!)
  oneTimeStartupEquipmentCostGbp: 246.49, // Down from £324.99 (Saved £78.50)
  
  // Day 1 Net Pocket After Buying Equipment
  dayOneCashRemainingAfterToolsGbp: 363.23 // £609.72 - £246.49
};

export interface YumblesChannelData {
  marketplaceName: string;
  commissionPct: number;
  audienceReach: string;
  verdictSummary: string;
  whyItWorksForTommy: string[];
  watchOuts: string[];
  approvalRequirements: string[];
  unitEconomicsComparison: {
    channel: string;
    sellingPrice: number;
    platformCut: number;
    ingredientsCost: number;
    packagingCost: number;
    courierCost: number;
    paymentFees: number;
    netProfit: number;
    netMarginPct: number;
    customerAcquisitionCost: string;
  }[];
  launchRoadmap: {
    step: number;
    title: string;
    detail: string;
    status: 'ready' | 'in_progress' | 'action_required';
  }[];
}

export const YUMBLES_MARKETPLACE_PROFILE: YumblesChannelData = {
  marketplaceName: 'Yumbles UK Artisan Food Marketplace (yumbles.com)',
  commissionPct: 18.0,
  audienceReach: '250,000+ Active UK Artisan Food Lovers, Foodies & Luxury Gifting Buyers',
  verdictSummary: 'HIGHLY RECOMMENDED AS AN IMMEDIATE SECOND CHANNEL. Yumbles is the UK\'s #1 marketplace for independent artisan food makers. You pay £0 in upfront advertising—Yumbles only takes an 18% cut when an order is completed. Because your gross margins are over 70%, you still pocket £12.13–£16.50 clean profit per box while gaining immediate access to 250,000 UK food shoppers without running expensive Facebook/Google ads.',
  whyItWorksForTommy: [
    'Zero Upfront Ad Spend Risk: No burning £300–£500 on Facebook ads trying to target strangers. Yumbles customers are already browsing specifically to buy gourmet meal kits, artisan bakery, and luxury hampers.',
    'Massive Demand for the 5-Cupcake Collection: Yumbles is huge for sweet gifting and celebratory boxes. Your 5-flavor artisan cupcake boxes (4-pack & 6-pack) fit their customer demographics like a glove.',
    'Direct Dispatch on Your Terms: Unlike Deliveroo or UberEats, Yumbles operates on postal dispatch. You choose your own dispatch days (e.g. "Cooked fresh to order by Chef TKW: Dispatched every Thursday via DHL Next-Day Cold Chain").',
    'High Average Order Value (£35–£65): Yumbles buyers routinely buy multi-dish hampers or add dessert boxes to dinner party meal kits.',
    'Builds Brand Authority & Google Ranking: Having a verified maker profile on Yumbles ranks at the top of Google searches for artisan gourmet soups and drives referral traffic to your own website.'
  ],
  watchOuts: [
    'Price with Commission in Mind: Never discount below £32.50 on Yumbles. Price the kits at £35.00 on Yumbles to preserve your 35%+ net margin after their 18% fee.',
    'Strict Fulfillment Deadlines: You must upload DHL tracking numbers within 24 hours of dispatch so Yumbles customers can monitor their parcel.',
    'Plain Black Box & Woolcool is Crucial: Yumbles shoppers review unboxings ruthlessly. The plain black box, Woolcool fleece, and leak-proof Cryovac pouches guarantee 5-star customer reviews.'
  ],
  approvalRequirements: [
    'Local Council Food Business Registration (Free online with your local council borough under FSA rules)',
    'Level 2 Food Safety & Hygiene for Catering Certificate (£15 online, 2 hours to complete)',
    'Natasha\'s Law Ingredient & Allergen Compliance (Already 100% drafted in our system)',
    'Professional Product Photography (Our showroom assets and 5 cupcake images are ready)',
    'Temperature Controlled Delivery Guarantee (Our 48-hour Woolcool + ice gel setup exceeds their courier requirements)'
  ],
  unitEconomicsComparison: [
    {
      channel: 'Direct Pre-Orders (Showroom / WhatsApp / VIP List)',
      sellingPrice: 32.50,
      platformCut: 0.00,
      ingredientsCost: 5.02,
      packagingCost: 5.60,
      courierCost: 5.95,
      paymentFees: 0.81, // 2.5% Stripe/Square
      netProfit: 15.12,
      netMarginPct: 46.5,
      customerAcquisitionCost: '£0 (Your own network, word-of-mouth, WhatsApp pre-order drops)'
    },
    {
      channel: 'Yumbles Marketplace (yumbles.com)',
      sellingPrice: 35.00,
      platformCut: 6.30, // 18% success fee
      ingredientsCost: 5.02,
      packagingCost: 5.60,
      courierCost: 5.95,
      paymentFees: 0.00, // Included in Yumbles platform fee
      netProfit: 12.13,
      netMarginPct: 34.7,
      customerAcquisitionCost: '£0 upfront (Yumbles markets to 250,000 foodies; only paid when you sell)'
    },
    {
      channel: 'Deliveroo / UberEats (Local Dark Kitchen Style)',
      sellingPrice: 35.00,
      platformCut: 10.50, // 30% commission
      ingredientsCost: 5.02,
      packagingCost: 5.60,
      courierCost: 4.50,
      paymentFees: 0.00,
      netProfit: 9.38,
      netMarginPct: 26.8,
      customerAcquisitionCost: 'Expensive in-app bids, restricted to 3-mile radius only'
    }
  ],
  launchRoadmap: [
    {
      step: 1,
      title: 'Run Direct 25-Kit Drop First (This Week)',
      detail: 'Validate your kitchen process, prove the DHL cold chain with 25 friends/family/local foodies, and test your Woolcool packing flow.',
      status: 'ready'
    },
    {
      step: 2,
      title: 'Apply to Yumbles as an Artisan Maker',
      detail: 'Visit yumbles.com/sell. Submit your application showcasing your 41-year chef background, 3 soup veloutés, and 5-cupcake sweet collection.',
      status: 'ready'
    },
    {
      step: 3,
      title: 'Upload Product Listings with Our Pre-Built Copy',
      detail: 'Use the Natasha\'s Law allergen copy, culinary technique stories, and unboxing checklists already built in this system.',
      status: 'ready'
    },
    {
      step: 4,
      title: 'Schedule Thursday Courier Dispatches',
      detail: 'Batch-cook once per week on Wednesday, chill overnight, and dispatch DHL cold-chain on Thursday for nationwide Friday dinner unboxings.',
      status: 'in_progress'
    }
  ]
};

export interface UniversalCreditComplianceGuide {
  headline: string;
  verdict: string;
  gracePeriodMonths: number;
  taperRatePct: number;
  tradingAllowanceGbp: number;
  keyRules: {
    rule: string;
    explanation: string;
    actionForTommy: string;
  }[];
  allowableBusinessExpenses: {
    item: string;
    whyDeductible: string;
  }[];
  earningsExampleMonthly: {
    boxesSold: number;
    grossSalesGbp: number;
    allowableExpensesGbp: number;
    netProfitGbp: number;
    ucReductionGbp: number;
    profitKeptInHandGbp: number;
    whyYouAreBetterOff: string;
  }[];
  stepsToRegisterWithDWP: string[];
}

export const UNIVERSAL_CREDIT_GUIDE: UniversalCreditComplianceGuide = {
  headline: 'Universal Credit (UC) & UK Self-Employment Rules for Chef TKW',
  verdict: 'YES! You can 100% register as self-employed without your benefits being stopped.',
  gracePeriodMonths: 12,
  taperRatePct: 55,
  tradingAllowanceGbp: 1000,
  keyRules: [
    {
      rule: '12-Month Start-up Grace Period (Minimum Income Floor Suspended)',
      explanation: 'When you declare self-employment to DWP, you attend a Gateway Interview. Once accepted as "Gainfully Self-Employed", you receive a 12-Month Start-up Period. During these 12 months, the Minimum Income Floor (MIF) is completely suspended. Your UC is calculated strictly on what you actually pocket each month, not an artificial full-time wage.',
      actionForTommy: 'Bring your Gourmet Soup Lab menu, pricing breakdown, supplier lists, and hygiene certificate to show you are running an authentic commercial trade.'
    },
    {
      rule: 'The 55p Taper Rate (You Are ALWAYS Better Off Working)',
      explanation: 'For every £1.00 of net business profit you earn above any work allowance, your Universal Credit payment only reduces by 55p. You keep the remaining 45p PLUS your entire profit. You never lose pound-for-pound.',
      actionForTommy: 'Every single box you sell leaves you with MORE cash in hand than staying inactive.'
    },
    {
      rule: 'Allowable Business Expenses Offset Revenue 100%',
      explanation: 'Universal Credit only taxes your NET PROFIT (Money In minus Allowable Business Expenses). If you sell £812.50 of kits but spend £432.64 on ingredients, packaging, and courier, your taxable self-employed earnings are only £379.86.',
      actionForTommy: 'Keep every single receipt from Booker Wholesale, Kite Packaging, Woolcool, and DHL to deduct from your monthly gross.'
    },
    {
      rule: '£1,000 UK HMRC Trading Allowance',
      explanation: 'Under UK tax legislation, you can earn up to £1,000 in gross self-employment income per tax year before you are legally required to file a Self Assessment tax return with HMRC.',
      actionForTommy: 'You can launch your first 25-kit drop immediately without complex tax accounting.'
    }
  ],
  allowableBusinessExpenses: [
    { item: 'Wholesale Food Ingredients', whyDeductible: 'Ayrshire potatoes, leeks, double cream, butter, sourdough boules (100% deductible).' },
    { item: 'Plain Black Boxes & Woolcool Fleece', whyDeductible: 'Essential packaging required to ship food safely under cold-chain regulations.' },
    { item: 'Stand-Up Heat-Seal Pouches & Sealer', whyDeductible: 'Packaging consumables and equipment used exclusively for trading.' },
    { item: 'DHL Next-Day Chilled Courier Waybills', whyDeductible: 'Direct delivery freight cost charged to fulfill customer orders.' },
    { item: 'Food Hygiene Certification (£15.00)', whyDeductible: 'Mandatory statutory compliance cost required to trade legally.' },
    { item: 'Portion of Mobile & Home Broadband', whyDeductible: 'Business percentage of phone/internet used for order processing.' }
  ],
  earningsExampleMonthly: [
    {
      boxesSold: 25,
      grossSalesGbp: 812.50, // 25 kits @ £32.50
      allowableExpensesGbp: 432.64,
      netProfitGbp: 379.86,
      ucReductionGbp: 208.92, // 55% of £379.86
      profitKeptInHandGbp: 170.94,
      whyYouAreBetterOff: 'You pocket £170.94 of extra spendable cash above your standard Universal Credit allowance.'
    },
    {
      boxesSold: 50,
      grossSalesGbp: 1625.00, // 50 kits @ £32.50
      allowableExpensesGbp: 865.28,
      netProfitGbp: 759.72,
      ucReductionGbp: 417.85, // 55% of £759.72
      profitKeptInHandGbp: 341.87,
      whyYouAreBetterOff: 'You take home £341.87 in pure net extra profit while your UC continues to cover housing and living costs.'
    }
  ],
  stepsToRegisterWithDWP: [
    'Log into your online Universal Credit account at gov.uk/sign-in-universal-credit.',
    'Under "Report a change", click "Work and earnings" and select "Self-employment".',
    'Report: "Starting independent food business (Gourmet Soup Lab) producing chilled artisan soups and patisserie for courier dispatch."',
    'Book the Gateway Interview with your Work Coach. Present your menu, pricing, and 48-hour Woolcool packaging proof.',
    'The Work Coach activates your 12-Month Start-up Grace Period, turning OFF the Minimum Income Floor.'
  ]
};
