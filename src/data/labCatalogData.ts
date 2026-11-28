export interface CoreSoupItem {
  id: string;
  name: string;
  frenchTitle?: string;
  historySubtitle: string;
  historyText: string;
  royalTagline?: string;
  soloBoxPrice: number;
  sharingBoxPrice: number;
  volumePots: string;
  croutonsTub: string;
  frozenButterRosette: string;
  molecularPipette: {
    name: string;
    description: string;
  };
  technique: string;
  profile: string;
  ingredientsText: string;
  dietary: string;
  allergensBold: string[];
  isVegetarian: boolean;
  image?: string;
}

export interface DredgeProfile {
  name: string;
  flourRatio: string;
  cornstarchRatio: string;
  bakingPowderRatio?: string;
  spiceMatrix: string;
  textureNote: string;
}

export interface BrineLogic {
  duration: string;
  ingredients: string;
  phMechanism: string;
  moistureLockPct: string;
}

export interface ChickenFeastKit {
  id: string;
  kitNumber: number;
  title: string;
  badge: string;
  metric: string;
  marinade: string;
  dredgeProfile?: DredgeProfile;
  brineLogic?: BrineLogic;
  glazesIncluded: string[];
  sidesIncluded: string[];
  soloPrice: number;
  sharingPrice: number;
  cookingInstruction: {
    airFry: string;
    shallowFryOrPanSear: string;
    ovenBake: string;
    glazeToss: string;
  };
  image: string;
  description: string;
}

export interface GlazeFormula {
  batchNumber: number;
  name: string;
  profile: string;
  science: string;
  aromatics: string;
  chefFinish: string;
  ingredients: string[];
  allergens: string[];
}

export interface SavouryLogItem {
  id: string;
  title: string;
  weightGrams: number;
  portions: string;
  price: number;
  description: string;
  chefFilling: string;
  pastry: string;
  airFryerMagic: string;
  miniRollAddOnPrice: number;
}

export interface CupcakeTier {
  id: string;
  packSize: number;
  name: string;
  price: number;
  target: string;
  freeShippingTrigger?: boolean;
}

export const CORE_SOUPS: CoreSoupItem[] = [
  {
    id: 'creme-de-barry',
    name: 'Crème de Barry: A Royal Formula',
    frenchTitle: 'La Reine des Potages',
    historySubtitle: 'Versailles Winter Garden Classic for Madame du Barry & King Louis XV',
    historyText: 'Legend has it that this elegant dish was originally crafted in Versailles for Madame du Barry, the favorite of King Louis XV, to celebrate her favorite winter garden vegetable: white cauliflower. We simmer strictly—never boiled—to lock in the natural, nutty sweetness.',
    royalTagline: '“INVENTED FOR THE MOST BEAUTIFUL WOMEN OF HER TIME”',
    soloBoxPrice: 35.50,
    sharingBoxPrice: 62.00,
    volumePots: '500ml nutrient-locked pot (2x 500ml for sharing box)',
    croutonsTub: 'Separate tub of signature crispy, seasoned golden croutons',
    frozenButterRosette: 'Hand-piped garlic & parsley butter rosette (10g flash-frozen)',
    molecularPipette: {
      name: 'White Truffle Infused Extract',
      description: 'Squeeze dropper of cold-infused white truffle extract to inject luxury aroma over velvety broth right before eating.'
    },
    technique: 'White cauliflower florets gently simmered in a rich, white-velvet stock and double-sieved for a flawlessly smooth coat-your-spoon texture.',
    profile: 'Elegant, creamy, deeply comforting and nutty.',
    ingredientsText: 'Cauliflower (45%), Water, Milk (MILK), Double Cream (MILK), Onions, Butter (MILK), White Wine (SULPHITES), Vegetable Stock, Salt, White Pepper, Fresh Chives.',
    dietary: 'Delivers 2 of your 5-a-day. High fibre, low sugar, nutrient-dense clean fuel.',
    allergensBold: ['MILK', 'SULPHITES'],
    isVegetarian: true,
    image: '/images/creme_de_barry_kit_1791568492169.jpg'
  },
  {
    id: 'french-onion',
    name: 'The Classical French Onion Soup',
    frenchTitle: "soupe à l'oignon gratinée",
    historySubtitle: 'Midnight Kitchens of Versailles (King Louis XV Hunting Lodge Formula)',
    historyText: 'Born in the midnight kitchens of Versailles when King Louis XV, gripped by late-night hunger, found only sweet onions, butter, and champagne in his hunting lodge. Sliced sweet onions melted down over a low steady flame for 60 minutes to unlock deep Maillard caramelisation without burning.',
    soloBoxPrice: 35.50,
    sharingBoxPrice: 62.00,
    volumePots: '500ml nutrient-locked pot (2x 500ml for sharing box)',
    croutonsTub: 'Gruyère-ready toasted artisan croutons tub',
    frozenButterRosette: 'Hand-piped garlic & herb butter rosette (10g)',
    molecularPipette: {
      name: 'Cold-Pressed Fresh Thyme & Sherry Infused Oil',
      description: 'Bright, aromatic punch that cuts beautifully through the rich beef marrow broth.'
    },
    technique: 'Meticulous 60-minute slow caramelisation triggering precise Maillard reactions, deglazed with dry white wine and rich beef bone marrow reduction.',
    profile: 'Intensely savory, rich, sweet, and complex.',
    ingredientsText: 'Beef Stock (52%) [Beef Bones, Water, Onions, Carrots, Leeks, Parsley, Garlic], Yellow Onions (38%), Dry White Wine (SULPHITES), Unsalted Butter (MILK), Olive Oil, Plain Flour (WHEAT), Garlic, Fresh Thyme, Bay Leaf, Salt, Black Pepper.',
    dietary: 'High protein bone broth foundation, clean fuel.',
    allergensBold: ['MILK', 'WHEAT', 'SULPHITES'],
    isVegetarian: false,
    image: '/images/french_onion_mealkit_1791568510543.jpg'
  },
  {
    id: 'ayrshire-potato-leek',
    name: 'Ayrshire New Potato & Garden Leek Gourmet Velouté',
    frenchTitle: "Velouté Parmentier d'Ayrshire",
    historySubtitle: 'Scottish Western Coast Grand Estate Harvest · Nextdoor Pilot Tested',
    historyText: 'This rustic cold-weather staple was elevated to culinary high art celebrating the harvest of western Scotland’s prized earthy Ayrshire new potatoes. Sweating garden leeks gently breaks down sulfur compounds into sweet aromatic notes before extracting natural starches via low-temperature simmering.',
    royalTagline: '“THE 22% THAMESMEAD PILOT WINNER · PURE ARTISAN VELVET”',
    soloBoxPrice: 30.00,
    sharingBoxPrice: 58.00,
    volumePots: '500ml nutrient-locked pot (2x 500ml for sharing box)',
    croutonsTub: 'Signature seasoned crunch croutons',
    frozenButterRosette: 'Garlic parsley butter rosette (10g)',
    molecularPipette: {
      name: 'Smoked Oak Infused Oil',
      description: 'Introduces a subtle rustic open-flame aroma to the smooth potato base.'
    },
    technique: 'Kinetic starch synthesis: slow-temperature simmer extracts silky natural starches rather than relying on heavy cream.',
    profile: 'Naturally silky, velvety rustic warmth with sweet leek perfume.',
    ingredientsText: 'Ayrshire New Potatoes (40%), Garden Leeks (25%), Water, Vegetable Stock, Onions, Butter (MILK), White Wine (SULPHITES), Salt, White Pepper, Fresh Chives.',
    dietary: 'Delivers 2 of your 5-a-day. High fibre, clean energy.',
    allergensBold: ['MILK', 'SULPHITES'],
    isVegetarian: true,
    image: '/images/ayrshire_leek_potato_kit_1791568475922.jpg'
  }
];

export const CHICKEN_FEAST_KITS: ChickenFeastKit[] = [
  {
    id: 'tunnel-boned-roast-showstopper',
    kitNumber: 4,
    title: 'The Tunnel-Boned Roast Showstopper (Whole 1.8kg+ Bird)',
    badge: 'Blast-Frozen (-18°C) · Feeds 6–8 Guests',
    metric: 'Whole 1.8kg+ hand-deboned free-range chicken with drumsticks intact',
    marinade: 'Glazed Smoked Bacon Lattice + Cumberland Sausage, Wild Mushroom, Charred Asparagus, Pistachio & Brandy Apricot Farce',
    glazesIncluded: [
      'Maple-Mustard Glaze (Brush on final 10–15 mins for deep mahogany crisp)',
      'Concentrated Cider & Tarragon Jus (Warm gently while resting 25–30 mins)'
    ],
    sidesIncluded: [
      'Heavy Silk Cardstock Cooking & Carving Guide',
      'Woolcool 48h Sub-Zero Courier Packaging'
    ],
    soloPrice: 79.00,
    sharingPrice: 79.00,
    cookingInstruction: {
      airFry: 'Thaw 24–36h in fridge, rest 45 mins at room temp. Roast in Fan Oven at 190°C (covered in foil tent 45m, uncovered 20m, glazed 10–15m to 74°C core).',
      shallowFryOrPanSear: 'Lightly oil bacon lattice & season with pepper. Tent loosely in foil on wire rack over snug tin.',
      ovenBake: '190°C Fan (210°C Conv / Gas 6) for ~1hr 15–20m total from thawed; brush Maple-Mustard Glaze in final 10–15m.',
      glazeToss: 'Rest 25–30 mins, warm Cider & Tarragon Jus, snip twine, twist off drumsticks, carve straight down breast in 2cm pinwheel slices.'
    },
    image: '/assets/aistudio/image_5bc03757_c85c3454.jpg',
    description: 'Hand-deboned 1.8kg+ free-range chicken with drumsticks intact. Woven in a glazed smoked bacon lattice and stuffed with Cumberland sausage, wild mushrooms, chopped charred asparagus, pistachios & brandy-soaked apricots. Blast-frozen (-18°C); oven roast from thawed.'
  },
  {
    id: 'original-crispy-chicken-fingers',
    kitNumber: 1,
    title: 'Original Crispy Chicken Fingers (10-Piece Portion)',
    badge: 'Heritage Gastropub Crunch',
    metric: '10 Jumbo Prime British Chicken Breast Tenderloins (~500g)',
    marinade: '24-Hour Whole Milk & Herb Saline Brine',
    dredgeProfile: {
      name: 'Classic Heritage Gastropub Dredge',
      flourRatio: '75% Unbleached Wheat Flour',
      cornstarchRatio: '20% Pure Cornstarch',
      spiceMatrix: '5% Seasoning Blend (Smoked Spanish Paprika, Roasted Garlic, Onion Powder, Sea Salt, Tellicherry Black Pepper)',
      textureNote: 'Sturdy, craggy golden crust with hearty crunch that holds up under hot glazes without softening'
    },
    brineLogic: {
      duration: '24 Hours slow-cure at 2°C',
      ingredients: 'Whole British milk, 1.8% sea salt aromatics, crushed bay leaf, cracked Tellicherry black pepper, fresh thyme',
      phMechanism: 'Gentle non-acidic protein relaxation: calcium & saline equilibrium breaks down muscle tension while locking intracellular moisture',
      moistureLockPct: '+18% Core Water Retention'
    },
    glazesIncluded: [
      'Dripping Hot Honey, Mustard & Coriander Glaze (120ml pot)',
      'Sweet Chilli, Roasted Garlic & Fresh Lime Glaze (120ml pot)'
    ],
    sidesIncluded: [
      'Crispy seasoned Maris Piper potato wedges (400g)',
      '2x Artisan Bakery Crust Dinner Rolls'
    ],
    soloPrice: 28.50,
    sharingPrice: 46.00,
    cookingInstruction: {
      airFry: 'Toss fingers in seasoned dredge. Air fry at 190°C for 12–14 minutes, shaking basket at 7 mins for golden craggy ridges.',
      shallowFryOrPanSear: 'Shallow fry in 1.5cm groundnut oil at 175°C for 3–4 minutes per side until deep golden and shatter-crisp.',
      ovenBake: 'Bake on wire rack over baking sheet at 200°C Fan for 15–17 minutes until internal core reaches 75°C.',
      glazeToss: 'Dunk half in Hot Honey Mustard, keep other half for Sweet Chilli Garlic dipping glaze.'
    },
    image: '/images/buttermilk_chicken_fingers_1793031614747.jpg',
    description: 'Chef TKW’s heritage gastropub formula: 10 tender British chicken breast fingers steeped in milk-herb brine, coated in a 75/20 flour-cornstarch dredge, served with both signature glazes.'
  },
  {
    id: 'buttermilk-brined-chicken-fingers',
    kitNumber: 2,
    title: 'Buttermilk-Brined Chicken Fingers (10-Piece Portion)',
    badge: 'Ultra-Shatter Lactic Crunch',
    metric: '10 Jumbo Prime British Chicken Breast Tenderloins (~500g)',
    marinade: '24-Hour Cultured Buttermilk Enzyme Brine',
    dredgeProfile: {
      name: 'Signature Shatter-Ridge Buttermilk Dredge',
      flourRatio: '62% Unbleached Wheat Flour',
      cornstarchRatio: '32% Pure Cornstarch',
      bakingPowderRatio: '2% Double-Acting Baking Powder (steam-blister expander)',
      spiceMatrix: '4% Seasoning Matrix (Sweet Paprika, Garlic Salt, Onion, White Pepper, Cayenne)',
      textureNote: 'Deep shaggy flakes with microscopic air bubbles that shatter like glass on the bite'
    },
    brineLogic: {
      duration: '24 Hours cryogenic chill at 2°C',
      ingredients: 'Cultured whole British buttermilk, roasted garlic paste, sea salt, cracked peppercorns, lemon peel extract',
      phMechanism: 'Lactic acid (pH 4.5) activates natural proteolytic enzymes to dissolve tough connective tissue into succulent gelatin',
      moistureLockPct: '+26% Intracellular Hydration'
    },
    glazesIncluded: [
      'Dripping Hot Honey, Mustard & Coriander Glaze (120ml pot)',
      'Sweet Chilli, Roasted Garlic & Fresh Lime Glaze (120ml pot)'
    ],
    sidesIncluded: [
      'Crispy seasoned Maris Piper potato wedges (400g)',
      '2x Artisan Bakery Crust Dinner Rolls'
    ],
    soloPrice: 28.50,
    sharingPrice: 48.00,
    cookingInstruction: {
      airFry: 'Dip buttermilk fingers directly into dredge shaker bag. Air fry at 190°C for 12–14 minutes for extreme craggy ridges.',
      shallowFryOrPanSear: 'Flash fry in 180°C oil for 3 minutes per side until golden amber flakes blister on the surface.',
      ovenBake: 'Bake on wire rack at 200°C Fan for 16 minutes with a light mist of olive oil spray.',
      glazeToss: 'Drizzle sticky Hot Honey over 5 fingers and dunk the remaining 5 into zesty Sweet Chilli Lime.'
    },
    image: '/images/buttermilk_chicken_fingers_1793031614747.jpg',
    description: 'The pinnacle of buttermilk science: 10 tenderloins brined for 24 hours in real cultured buttermilk for maximum juiciness, coated in our 32% cornstarch glass-shatter dredge with double glazes.'
  },
  {
    id: 'boneless-chicken-fillet',
    kitNumber: 3,
    title: 'The Standalone Boneless Chicken Fillet Kit',
    badge: 'Clean High-Speed Desktop Protein',
    metric: 'Heavyweight 250g prime boneless breast cut per serving',
    marinade: '24-Hour Lab Buttermilk Brine for supreme tenderness',
    glazesIncluded: [
      'Dripping Hot Honey, Mustard & Coriander Glaze (Tub 1)',
      'Sweet Chilli, Roasted Garlic & Fresh Lime Glaze (Tub 2)'
    ],
    sidesIncluded: [
      'Crispy seasoned potato wedges',
      '1x Brakes Artisan Roll',
      '1x Premium Fruit-Filled Cupcake'
    ],
    soloPrice: 38.00,
    sharingPrice: 65.00,
    cookingInstruction: {
      airFry: 'Air fry at 180°C for 16–18 minutes, flipping halfway until high-shatter golden crust forms.',
      shallowFryOrPanSear: 'The Chef’s Way: Sear in foaming butter/ghee with herbs & garlic 7 mins, oven blast 10 mins at 190°C, deglaze pan with white wine & glaze.',
      ovenBake: 'Bake on wire rack over tray at 190°C Fan for 20–22 minutes.',
      glazeToss: 'Slice into thick luxury medallions; drizzle Hot Honey on meat, use Garlic-Lime as high-velocity crunchy dip.'
    },
    image: '/images/crunch_glaze_chicken_1791387613581.jpg',
    description: 'Built specifically for remote corporate workers who want a flawless, premium crunch with zero bones to worry about at their keyboard.'
  },
  {
    id: 'ultimate-crunch-dark-meat',
    kitNumber: 2,
    title: 'The Ultimate Crunch Kit (Wings, Thighs & Legs)',
    badge: 'The Ultimate Desktop Fry-Up',
    metric: 'Massive 500g mix of bone-in dark-meat cuts per single serving',
    marinade: '24-Hour Lab Buttermilk Brine',
    glazesIncluded: [
      'Dripping Hot Honey, Mustard & Coriander Glaze',
      'Sweet Chilli, Roasted Garlic & Fresh Lime Glaze'
    ],
    sidesIncluded: [
      'Crispy seasoned potato wedges',
      '1x Brakes Artisan Roll',
      '1x Premium Fruit-Filled Cupcake'
    ],
    soloPrice: 42.00,
    sharingPrice: 72.00,
    cookingInstruction: {
      airFry: 'Heavy air-fryer vortex blast at 180°C for 22–25 minutes until skin and fat render down to deep crunch.',
      shallowFryOrPanSear: 'Shallow fry in 2cm high-heat neutral oil at 170°C for 6–8 minutes per side for dark mahogany shatter-crunch.',
      ovenBake: 'Bake at 190°C Fan on wire rack for 25–30 minutes.',
      glazeToss: 'Drop hot chicken into large bowl, pour Savory Glaze over top, aggressively toss until coated in sticky mahogany lacquer.'
    },
    image: '/images/crunch_glaze_chicken_1791387613581.jpg',
    description: 'Bone-in dark meat retains massive moisture, engineered for the deep-crunch gastropub lover.'
  },
  {
    id: 'elite-balmoral-feast',
    kitNumber: 3,
    title: 'The Elite Balmoral Chicken Feast',
    badge: 'British Gastropub Luxury Classic',
    metric: '250g+ premium breast stuffed with peppery haggis, wrapped in smoky back bacon',
    marinade: '24-Hour Lab Buttermilk Brine',
    glazesIncluded: [
      'Signature Rich Whiskey Sauce Tub',
      'Mustard, Garden Herb & Fresh Mint Glaze (Pre-tossed on potatoes)'
    ],
    sidesIncluded: [
      'Par-cooked new potatoes in mustard-herb-mint glaze (caramelize in oven)',
      '1x Brakes Artisan Roll',
      '1x Premium Fruit-Filled Cupcake'
    ],
    soloPrice: 36.00,
    sharingPrice: 62.00,
    cookingInstruction: {
      airFry: 'Air Fry at 180°C for 18 minutes after quick pan-sear.',
      shallowFryOrPanSear: 'Pan-sear seam-side down first for 2–3 mins to shrink & seal bacon, flip and sear top 2 mins. Roast in oven at 180°C Fan for 20–22 mins.',
      ovenBake: 'Bake Balmoral alongside glazed potatoes for final 12–15 mins to caramelize mustard-mint glaze.',
      glazeToss: 'Warm Signature Whiskey Sauce 45s, slice Balmoral into thick medallions, ladle sauce directly over haggis core.'
    },
    image: '/images/balmoral_chicken_feast_1791387625926.jpg',
    description: 'A showstopping British luxury classic. Prime breast stuffed with rich artisan haggis and wrapped in crisp bacon with velvety whiskey sauce.'
  }
];

export const GLAZE_LAB_FORMULAS: GlazeFormula[] = [
  {
    batchNumber: 1,
    name: 'The Dripping Hot Honey, Mustard & Coriander Glaze',
    profile: 'Velvety, rich, sweet-and-sharp luxury glaze with gentle warming finish and vibrant herbaceous notes.',
    science: 'Harvested pure British honey (52%) emulsified with stone-ground whole-grain mustard seeds (24%). Retains thick, glossy coating properties without burning or splitting.',
    aromatics: 'Infused with fine-crushed coriander seeds and a multi-stage micro-dose of aged cayenne pepper.',
    chefFinish: 'Thick, sticky, heat-reactive. Basted over hot chicken breast fillet or tossed aggressively with hot dark-meat cuts.',
    ingredients: ['Pure British Honey (52%)', 'Whole-Grain Mustard (24%)', 'Cider Vinegar', 'Aged Cayenne Pepper', 'Crushed Coriander Seeds', 'Sea Salt', 'Fresh Parsley'],
    allergens: ['MUSTARD']
  },
  {
    batchNumber: 2,
    name: 'The Sweet Chilli, Roasted Garlic & Fresh Lime Glaze',
    profile: 'High-vibrancy, zesty, citrus-forward masterpiece designed to contrast rich fats with sharp aromatic punch.',
    science: 'Slow-roast whole bulbs of British garlic in skins for 90 minutes until cloves turn into sweet rich paste. Spun into small-batch sweet chilli reduction.',
    aromatics: 'Fresh-squeezed lime juice (8%) and fine-grate lime zest injected at final reduction stage to lock volatile citrus oils.',
    chefFinish: 'Light, high-acid, punchy dipping sauce or high-speed drizzle that slices through rich crunch with clean zesty heat.',
    ingredients: ['Sugar', 'Water', 'Spirit Vinegar', 'Red Chilli Paste (15%)', 'Slow-Roasted Garlic Paste (12%)', 'Fresh Lime Juice (8%)', 'Lime Zest', 'Sea Salt', 'Cornflour'],
    allergens: []
  }
];

export const SAVOURY_LOG_PRODUCT: SavouryLogItem = {
  id: 'foraged-forest-smoke-sausage-log',
  title: 'The Foraged Forest & Smoke 1KG Artisan Log',
  weightGrams: 1000,
  portions: 'Pre-Cut Into 4 Heavyweight 10cm Workspace Portions',
  price: 34.50,
  description: 'A structural masterclass in texture, smoke, and sheer volume. Built specifically for busy professionals who want artisan fuel prepped for the entire week.',
  chefFilling: 'Hand-blended smooth British sausage meat with coarse-minced heritage pork, aromatic sage, roasted garlic, bittersweet smoked paprika, sweet onions, and garden thyme.',
  pastry: 'Multi-layered flaky puff pastry, hand-scored on top, meticulously pre-cut before blast-cooling for zero mess at keyboard.',
  airFryerMagic: 'Pull out 1 portion from fridge, drop into desktop air fryer for 12 mins. Exposed edges caramelize into a crispy gastropub crust while locking inner juices.',
  miniRollAddOnPrice: 9.50
};

export const CUPCAKE_TIERS: CupcakeTier[] = [
  { id: 'solo-box-2', packSize: 2, name: 'Solo Indulgence Box', price: 11.50, target: 'Individual desktop treat or late-night luxury' },
  { id: 'sharing-box-4', packSize: 4, name: 'The Sharing Box', price: 18.00, target: 'Couples or upscale office gifting' },
  { id: 'connoisseur-6', packSize: 6, name: 'The Connoisseur Vault', price: 24.00, target: 'Ultimate spread featuring our entire flavor pipeline' },
  { id: 'mega-tub-12', packSize: 12, name: 'The "Share the Wealth" Mega Tub', price: 44.00, target: 'Boardroom meetings & fridge stocking', freeShippingTrigger: true }
];

export const LUXURY_DINNER_PARTY_6 = {
  id: 'luxury-dinner-party-6',
  title: 'Plan A: The Luxury Dinner Party for 6',
  tagline: 'Effortless Entertaining · Six Complete Dining Boxes · Professionally Prepared, Finished by You',
  baseGuests: 6,
  basePriceGbp: 325.00,
  pricePerGuestGbp: 54.17,
  backdropImage: '/src/assets/images/luxury_dinner_table_backdrop_1793390992635.jpg',
  executiveDescription: 'Engineered specifically for hosts who demand Michelin-grade dining without spending all evening trapped over a hot stove. Six individually numbered, luxury cold-pack dining crates arrive at your door on dry ice. Every element is prepped, seasoned, and portioned by Executive Chef TKW (40 years masterclass culinary pedigree). You simply reheat, finish with signature molecular droppers and glazes, and present a breathtaking 3-course feast.',
  customGuestNote: 'We cater for any guest count! Order the 6-person foundation box or scale dynamically for 8, 10, 12, or bespoke corporate banquets.',
  courseSpread: [
    {
      courseNumber: 'Course 1: The Royal Cold Opening',
      title: 'Ayrshire New Potato & Garden Leek Velouté Parmentier (6x 350ml Pots)',
      description: 'Slow-simmered Scottish western coast Ayrshire potatoes with sweet garden leeks, double-sieved to silk velvet. Paired with 6 tubs of seasoned golden garlic brioche croutons and 6 frozen smoked parsley butter rosettes.',
      chefFinishingTouch: '6x Molecular Dropper Pipettes of cold-infused White Truffle Extract for guests to inject table-side.'
    },
    {
      courseNumber: 'Course 2: The Centrepiece Main Event',
      title: '6x Individual Luxury Bone-In Poultry Ballotine & Buttermilk Crunch Supremes',
      description: 'Prime British chicken supremes stuffed with wild foraged forest mushroom duxelles, wrapped in crispy Italian pancetta, paired with 18 Jumbo 24-hr Buttermilk Brined Crunch Tenders in signature shatter-dredge.',
      chefFinishingTouch: 'Two full-sized heated decanters of Dripping Hot Honey-Mustard Glaze & Roasted Sweet Chilli-Garlic Lime reduction, plus Duck-Fat Roast Fondant Potatoes.'
    },
    {
      courseNumber: 'Course 3: The Artisan Dessert Finale',
      title: '6x Gourmet Grand Cru Fruit-Filled Patisserie Cupcakes',
      description: 'Handcrafted sponge filled with small-batch Isle of Arran fruit compotes, topped with vanilla bean velvet ganache and freeze-dried raspberry crunch.',
      chefFinishingTouch: 'Single-origin dark chocolate dusting with gold leaf flakes and artisan shortbread crumble.'
    }
  ],
  hostCateringKitIncluded: [
    '6 Complete Personal Cold-Pack Dining Crates with personalized guest place cards',
    'Chef TKW’s Step-by-Step 12-Minute "Host Finishing Guide" with timing schedule',
    '3x Brass-finish culinary plating tweezers & 6 table-side molecular droppers',
    'Direct DHL Chilled VIP Timed Delivery in thermal Woolcool containers'
  ]
};

export interface CustomerFinishStep {
  stepNumber: number;
  title: string;
  instruction: string;
  chefSecret: string;
  timing: string;
}

export interface ScottishSteakFeast {
  id: string;
  title: string;
  cut: string;
  thickness: string;
  serves: string;
  priceGbp: number;
  singleServePriceGbp: number;
  backdropImage: string;
  tagline: string;
  marinadeProfile: string;
  butterRosette: string;
  saucePouch: string;
  sidesIncluded: string[];
  whyBoneInNotTomahawk: string;
  homeDeglazeMasterstroke: string;
  provenance: {
    drimsynsieEstatesStory: string;
    whyScotchBeefBeatsWagyu: string;
    farmPartner: {
      name: string;
      location: string;
      region: string;
      membership: string;
      memberUrl: string;
      breed: string;
      feedingRegime: string;
      agingDays: string;
    };
    tradePriceEconomics: {
      tradeBuyingCostPerSteak: string;
      totalBoxCOGS: string;
      retailPriceGbp: number;
      chefGrossProfitPct: string;
      chefExplanation: string;
    };
  };
  pricingEconomics: {
    targetPriceGbp: number;
    cogsEstimate: string;
    grossProfitPct: string;
    marketplaceCommissionShield: string;
    steakCutCost: string;
    laborCraftNote: string;
  };
  logisticalBreakthroughs: {
    ayrshireTechnique: string;
    courgetteWarning: string;
    honeyMustardTossingGlaze: string;
  };
  packingAssemblySteps: string[];
  customerFinishSteps: CustomerFinishStep[];
  logisticsTimeline: {
    day: string;
    stage: string;
    action: string;
    badge: string;
  }[];
}

export const SCOTTISH_COTE_DE_BOEUF_FEAST: ScottishSteakFeast = {
  id: 'scottish-cote-de-boeuf-feast',
  title: 'The Chef’s Table Box: Lochgoilhead Scottish Côte de Boeuf Masterclass for Two',
  cut: 'Prime Scottish Bone-in Forerib (Dry-Aged Côte de Boeuf)',
  thickness: '2 Inches Thick-Cut (850g–1000g Center Cut)',
  serves: '2 Generous Fine-Dining Portions',
  priceGbp: 110.00,
  singleServePriceGbp: 55.00,
  backdropImage: '/src/assets/images/scottish_cote_de_boeuf_steak_1793392877283.jpg',
  tagline: '24-Hour Herb Oil Submersion · Duck-Fat Ayrshire Potatoes · Hand-Turned Chateau Veg · Squeezy Honey-Mustard Glaze · Peppercorn-Whisky Jus Finished with Your Pan Deglaze',
  marinadeProfile: '100% Pure Cold-Pressed Herb Oil, Coarse-Cracked Black & Green Peppercorns, Smashed Garlic, Fresh French Tarragon & Mountain Thyme (Zero transit acid to protect delicate muscle fibers)',
  butterRosette: 'Frozen-Solid Maître d’Hôtel Butter Rosette (French butter, fine parsley, fresh lemon zest & sea salt flakes placed directly on the eye of fat)',
  saucePouch: 'Concentrated Highland Peppercorn & Single Malt Whisky Reduction Jus (180ml Stand-Up Barrier Pouch)',
  sidesIncluded: [
    '500g Par-Boiled Ayrshire Potatoes (Steam-dried & basted in high-temp duck fat with rosemary sea salt)',
    'Fresh Hand-Turned Chateau Heritage Carrots & Courgettes (Shipped raw to protect cell structure & prevent water bleed)',
    '80ml Chef TKW\'s Signature Honey-Mustard & Fresh Herb Tossing Glaze (Squeezy pouch for warm pot-shake finish)',
    '180ml Concentrated Peppercorn & Single-Malt Whisky Reduction Jus',
    'Frozen-Solid Maître d’Hôtel Butter Rosette (French butter, fine parsley, fresh lemon zest & Maldon flakes)',
    'Artesian Garlic & Herb Sourdough Dinner Loaf'
  ],
  whyBoneInNotTomahawk: 'A Tomahawk is purely theatrical circus: the 12-inch exposed bone punctures vacuum bags during courier transit and forces oversized parcel boxes that triple shipping fees. Our Côte de Boeuf gives you the exact same deeply marbled forerib eye and melting fat cap, French-trimmed flush so it packs vacuum-tight into standard Woolcool chill boxes without a single puncture.',
  homeDeglazeMasterstroke: 'Instead of shipping fragile double cream that curdles in transit or charging £15+ in alcohol licensing fees for miniature spirits, you splash your own favourite Brandy or Cognac into the hot pan after searing the steak, stir in our concentrated Peppercorn-Whisky jus, and swirl with 2 spoonfuls of fresh double cream. This creates a glossy, restaurant-grade sauce table-side and eliminates all transport risks!',
  provenance: {
    drimsynsieEstatesStory: 'Many years ago, I worked in Drimsynsie Estates in Lochgoilhead, Argyll. It was there I discovered the absolute finest hung Scottish beef I have ever tasted in my 41-year catering life. The Atlantic sea rain, the mineral-packed mountain grass, the unhurried Highland climate, and the patient slow growth of native cattle produce an incomparable, deeply aged beef flavour. Factory grain feedlots can never replicate what nature builds in the Argyll hills.',
    whyScotchBeefBeatsWagyu: 'Even Japanese Wagyu cannot touch authentic dry-aged Scotch beef. Wagyu has extreme fatty webbing, but it was engineered for 2-ounce micro-slivers on tasting menus. You cannot eat an 8oz or 12oz Wagyu steak without feeling sickeningly rich; it coats your tongue in grease and lacks genuine bovine depth. Properly hung Scotch beef gives you lush natural intramuscular marbling paired with an intense, iron-rich, pasture-fed complexity that satisfies from the first bite to the last. Wagyu is modern marketing theater; Scotch beef is true gastronomy.',
    farmPartner: {
      name: 'Auchnasaul Farm',
      location: '9 miles South of Oban, Argyll, West Coast of Scotland',
      region: 'Overlooking the Atlantic islands of Seil, Luing, Torsa, and Scarba',
      membership: 'Food from Argyll Co-operative',
      memberUrl: 'https://foodfromargyll.com/member/auchnasaul-farm/',
      breed: 'Farm-Assured Highland & Highland-Cross Native Cattle',
      feedingRegime: '100% Traditional Pasture & Coastal Hill Grazing',
      agingDays: '28–35 Days Traditional Dry Aging on the Bone'
    },
    tradePriceEconomics: {
      tradeBuyingCostPerSteak: '£26.00 – £32.00 (850g–1kg cut 2-inch Bone-in Côte de Boeuf at Argyll trade wholesale / £28–£32/kg)',
      totalBoxCOGS: '£55.00 – £62.00 (Steak + Duck-Fat Ayrshire Spuds + Hand-Turned Chateau Veg + Butter Rosette + Jus + Glaze + Woolcool + Courier)',
      retailPriceGbp: 110.00,
      chefGrossProfitPct: '52% Target Gross Profit',
      chefExplanation: 'Chef TKW’s intuition of "about 65ish" was spot-on: that is the exact total box production cost (£55–£62). Buying our dry-aged Côte de Boeuf at an Argyll trade wholesale rate of £28–£32/steak gives us a healthy 50%+ Gross Profit margin at £110.00 while staying more competitive against UK luxury steak boxes.'
    }
  },
  pricingEconomics: {
    targetPriceGbp: 110.00,
    cogsEstimate: '£55.00 – £62.00 per 2-person box',
    grossProfitPct: '52% Target Gross Profit',
    marketplaceCommissionShield: 'Absorbs 15%–20% Yumbles / Noths commissions comfortably',
    steakCutCost: '£40.00 – £50.00 (1kg dry-aged Scottish bone-in forerib)',
    laborCraftNote: 'Meticulously hand-turning carrots & courgettes, par-boiling & steam-drying Ayrshire potatoes in duck fat, 24-hour herb infusion, and packing Woolcool insulation eliminates 90% of home chef prep while securing healthy profitability.'
  },
  logisticalBreakthroughs: {
    ayrshireTechnique: 'Ayrshire potatoes are par-boiled, then spread to rigorously steam dry completely so all surface moisture evaporates before being tossed in high-heat duck fat and vacuum sealed. The fat forms an airtight protective barrier in transit, stopping the potatoes from oxidizing or turning gray, and guarantees rapid edge-crisping in the oven.',
    courgetteWarning: 'CRITICAL CHEF PROTOCOL: Courgettes are 95% water. If blanched or pre-cooked before vacuum packing, the negative pressure crushes cellular walls and leaks water into the bag during shipping, turning them to mush. We turn carrots and courgettes completely raw into elegant 7-sided chateau barrels; the customer boils them together for 4–5 minutes at home, ensuring crisp bite and pristine carved shape.',
    honeyMustardTossingGlaze: 'Instead of pre-dressing vegetables where moisture wilts the texture, our Honey-Mustard & Herb Glaze is sealed in a standalone 80ml squeezy pouch. Once drained, hot boiled veg and roasted spuds are returned to the hot pot off the heat, squirted with glaze, and vigorously shaken. Residual heat instantly melts the honey and emulsifies the mustard into a gleaming, restaurant-grade sheen.'
  },
  packingAssemblySteps: [
    'Step 1: 2-inch Bone-in Côte de Boeuf submerged in pure Tarragon, Peppercorn, Garlic & Thyme herb oil for 24 hours at 2°C (Zero acid transit formula).',
    'Step 2: Meat lifted and rigorously drained (no pooling liquid, preserving dry sear ability).',
    'Step 3: Chef-piped Maître d’Hôtel butter rosette frozen solid at -20°C beforehand.',
    'Step 4: Frozen rosette placed flat directly over the steak eye inside heavy-duty 140µm vacuum bag alongside fresh aromatic herbs and chamber-sealed.',
    'Step 5: Par-boiled Ayrshire spuds steam-dried and coated in duck fat; Heritage carrots and courgettes hand-turned completely raw and vacuum packed.',
    'Step 6: Insulated into Woolcool box with Sub-Zero gel packs alongside 80ml squeezy Honey-Mustard glaze pouch, 180ml Peppercorn-Whisky Jus, and Sourdough loaf.'
  ],
  customerFinishSteps: [
    {
      stepNumber: 1,
      title: 'Tempering Steak & Roasting Ayrshire Duck-Fat Spuds',
      instruction: 'Take the Côte de Boeuf out of the vacuum pouch 35 minutes before cooking so the core relaxes to room temperature. Season the exterior generously with coarse sea salt. Preheat your oven to 200°C Fan. Empty the duck-fat coated Ayrshire potatoes onto a roasting tray and roast for 22–25 minutes until deeply golden, crispy-edged, and fragrant with rosemary.',
      chefSecret: 'Cooking steak straight from the fridge tightens muscle fibers and drops pan temperature, preventing that deep mahogany crust. Meanwhile, the duck fat on the spuds sizzles immediately without sticking.',
      timing: '35 mins before cook'
    },
    {
      stepNumber: 2,
      title: 'The Hard Searing & Butter Basting',
      instruction: 'Heat a heavy cast iron or stainless steel skillet until smoking hot. Sear the Côte de Boeuf for 4 minutes on the first side without moving it. Flip, then place the included Maître d’Hôtel herb butter rosette on top to melt over the fat cap while basting continuously with a spoon for 3–4 minutes for medium-rare (core 52°C–54°C).',
      chefSecret: 'Tilt the pan slightly toward you to pool the foaming herbed butter, spooning it rhythmically over the bone and meat.',
      timing: '8–10 mins total sear'
    },
    {
      stepNumber: 3,
      title: 'The Essential Rest',
      instruction: 'Transfer steak to a warm wooden carving board. Tent loosely with foil and let it rest undisturbed for 8–10 minutes so internal juices redistribute throughout the fibers.',
      chefSecret: 'Never skip resting: slicing too early lets 30% of natural savoury juices bleed onto the cutting board instead of staying inside the meat.',
      timing: '8–10 mins rest'
    },
    {
      stepNumber: 4,
      title: 'The Theatrical Brandy Deglaze & Highland Sauce',
      instruction: 'Keep the same hot skillet on medium-low heat with the browned pan fond. Splash in 2 tablespoons (30ml) of your own Brandy, Cognac, or Highland Single Malt. Let it sizzle and reduce for 20 seconds. Pour in Chef TKW’s Peppercorn-Whisky Reduction Jus and bring to a gentle bubble for 30 seconds. Turn off heat and stir in 2–3 tablespoons of fresh double cream until velvety, glossy, and emulsified.',
      chefSecret: 'Deglazing lifts all the caramelized meat sediment from the skillet bottom, infusing deep umami directly into the peppercorn reduction.',
      timing: '90 seconds'
    },
    {
      stepNumber: 5,
      title: 'Boil Raw Chateau Veg & Squeezy Honey-Mustard Pot-Toss',
      instruction: 'Bring a pot of salted water to a rolling boil. Drop in the raw hand-turned carrots and courgettes together for precisely 4–5 minutes until tender-crisp. Drain completely in a colander. Return hot veg to the dry pot off the heat. Snip the 80ml squeezy Honey-Mustard & Herb Glaze pouch, pour over the vegetables (and roasted potatoes if desired), and give the pot an aggressive chef-shake to emulsify into a gleaming golden coat.',
      chefSecret: 'The residual heat of the hot pan and drained vegetables instantly melts the honey and emulsifies the whole grain mustard, coating every facet of the hand-turned vegetables in a mirror-like shine.',
      timing: '5 mins'
    },
    {
      stepNumber: 6,
      title: 'Carve & Grand Presentation',
      instruction: 'Slice the thick Côte de Boeuf across the grain in thick 1/2-inch ribbons against the bone. Arrange the glazed hand-turned chateau vegetables and crispy duck-fat Ayrshire potatoes alongside. Spoon the piping hot glossy peppercorn-brandy cream sauce over the meat and serve with crusty garlic-herb sourdough.',
      chefSecret: 'Garnish with the wet tarragon sprigs from the pack and sprinkle coarse Maldon flaky salt over the pink center.',
      timing: 'Table-side presentation'
    }
  ],
  logisticsTimeline: [
    {
      day: 'Monday 23:59',
      stage: 'Order Cut-Off',
      action: 'Batch drop orders lock in. Exact head count sent to Argyll Highland trade butcher. Zero surplus meat purchased.',
      badge: 'Zero Food Waste'
    },
    {
      day: 'Wednesday 08:00',
      stage: 'Butcher Arrival & 24h Oil Submersion',
      action: 'Hand-selected 2-inch foreribs arrive fresh at Thamesmead hub. Steaks submerged into cold-pressed tarragon, peppercorn & garlic oil.',
      badge: '24-Hour Herb Oil'
    },
    {
      day: 'Thursday 10:00',
      stage: 'Assembly & Craft Veg Turning',
      action: 'Hand-turning heritage carrots & courgettes raw; par-boiling & steam-drying Ayrshire spuds in duck fat; vacuum packing with frozen butter rosettes into Woolcool crates.',
      badge: 'Bespoke Craft Assembly'
    },
    {
      day: 'Friday 09:00 - 13:00',
      stage: 'Tracked VIP Delivery',
      action: 'Delivered directly to customer door in pristine refrigerated cold-chain condition, ready for an effortless Friday night feast.',
      badge: 'DHL Cryo-Safe'
    }
  ]
};

export interface ScottishLambCutOption {
  id: string;
  name: string;
  badge: string;
  cutDescription: string;
  isBoneIn: boolean;
  priceGbp: number;
  singleServePriceGbp: number;
  serves: string;
  prepDetails: string;
  chefTechnique: string;
  crustOrWrap: string;
  homeSteps: string[];
}

export interface ScottishLambFeast {
  id: string;
  title: string;
  tagline: string;
  backdropImage: string;
  options: ScottishLambCutOption[];
  sharedSides: string[];
  sauceDescription: string;
  whyTwoCutsPhilosophy: string;
  sidesLogisticsNote: string;
}

export const SCOTTISH_LAMB_FEAST_DATA: ScottishLambFeast = {
  id: 'scottish-lamb-showpiece',
  title: 'The Highland & Argyll Scottish Lamb Showpiece Feast',
  tagline: 'French-Trimmed Herb-Crust Half Racks & Bacon-Wrapped Stuffed Cannon · Duck-Fat Ayrshire Potatoes · Raw Chateau Veg · Squeezy Honey-Mustard Pot Toss',
  backdropImage: '/src/assets/images/luxury_scottish_lamb_feast_1793395946007.jpg',
  whyTwoCutsPhilosophy: 'Lamb divides dining tables into two distinct camps: traditionalists who adore the theatrical ceremony of chewing sweet meat right off French-trimmed rack bones, and guests who dread cutting around bones and want nothing but 100% pure, tender, boneless loin. Chef TKW engineered two masterclass cuts to solve this forever—plus a Grand Duo box containing both.',
  sauceDescription: '180ml Concentrated Rosemary & Tart Redcurrant Rich Reduction Jus (Stand-up barrier pouch). Engineered for an effortless restaurant pan deglaze: splash your own red wine into the searing skillet fond, pour in Chef TKW’s redcurrant jus, bubble for 30s, remove OFF heat and swirl in 2 knobs of cold butter for an ultra-glossy, velvety mirror finish.',
  sidesLogisticsNote: 'Served with our signature par-boiled steam-dried duck-fat Ayrshire potatoes, raw-turned chateau carrots & courgettes (zero pre-cooked moisture bleed), and an 80ml squeezy honey-mustard herb glaze for the warm pot-shake table finish.',
  sharedSides: [
    '500g Par-Boiled Ayrshire Potatoes (Steam-dried & basted in high-temp duck fat with rosemary sea salt)',
    'Fresh Hand-Turned Chateau Heritage Carrots & Courgettes (Shipped raw to preserve cellular crunch)',
    '80ml Chef TKW\'s Signature Honey-Mustard & Fresh Herb Tossing Glaze (Squeezy pouch for warm pot-shake finish)',
    '180ml Standalone Pouch Concentrated Rosemary & Redcurrant Rich Reduction Jus',
    '2 × Farmhouse Cold Butter Quenelles (For the off-heat glossy pan glaze swirl)',
    'Artisanal Garlic & Herb Sourdough Dinner Loaf'
  ],
  options: [
    {
      id: 'herb-crusted-half-rack',
      name: 'French-Trimmed Half Rack with Herb Crush',
      badge: 'Classic Bone-In Elegance (£79)',
      cutDescription: 'Prime Scottish grass-fed lamb rack, French-trimmed flush to expose pristine bone handles, marinated in cold-pressed garlic-herb oil.',
      isBoneIn: true,
      priceGbp: 79.00,
      singleServePriceGbp: 39.50,
      serves: '2 Generous Fine-Dining Servings (2 × 4-Bone Racks)',
      prepDetails: 'Submerged 24h in rosemary, garlic, and cold-pressed rapeseed oil. Delivered with separate tub of Chef TKW’s Toasted Sourdough, Rosemary, Parsley & Dijon Mustard Herb Crush, plus 180ml Rosemary-Redcurrant Jus.',
      chefTechnique: 'Hard sear in a hot skillet for 3 minutes on the fat cap to render golden fat and caramelize. Remove from heat, brush with Dijon adhesive glaze, firmly press the herb crush onto the fat cap, and finish in a 190°C oven for 12–14 minutes for blushing ruby-pink tenderness.',
      crustOrWrap: 'Sourdough panko, fresh flat-leaf parsley, mountain thyme, crushed garlic, and sea salt crust pressed onto a Dijon mustard adhesive glaze.',
      homeSteps: [
        'Preheat oven to 200°C Fan. Roast duck-fat Ayrshire spuds on a tray for 22–25 mins until blistered golden.',
        'Hard sear lamb racks on fat side for 3–4 mins in hot skillet until golden. Transfer to plate (keep the hot pan with caramelized fond on the stove).',
        'Brush fat cap generously with Dijon mustard; pack the herb crush firmly over the surface.',
        'Roast in oven for 12–14 minutes (core 54°C–56°C for medium-rare). Rest on carving board 6 mins.',
        'THE THEATRICAL RED WINE & REDCURRANT DEGLAZE: Keep the searing skillet on medium heat. Splash in 30ml (2 tbsp) of your own dry red wine to sizzle for 20 seconds, scraping up caramelized fond. Pour in Chef TKW’s Rosemary & Redcurrant Jus and bubble for 30 seconds. Turn OFF the heat, drop in the 2 knobs of cold butter, and vigorously swirl until the jus transforms into an ultra-glossy, velvety mirror reduction.',
        'Boil raw turned carrots & courgettes 4–5 mins, drain into hot pot off heat, squirt honey-mustard glaze, and shake vigorously.',
        'Carve between cutlet bones, arrange beside glistening chateau veg and spuds, and spoon velvety hot redcurrant-rosemary reduction jus table-side.'
      ]
    },
    {
      id: 'bacon-wrapped-stuffed-cannon',
      name: 'Luxury Bacon-Wrapped Stuffed Cannon of Lamb',
      badge: '100% Boneless Luxury (£89)',
      cutDescription: 'The prized boneless loin eye muscle—the most tender, succulent cut on the entire lamb with zero bone, zero gristle, and zero waste.',
      isBoneIn: false,
      priceGbp: 89.00,
      singleServePriceGbp: 44.50,
      serves: '2 Generous Fine-Dining Servings (Whole Stuffed Cannon / 500g+)',
      prepDetails: 'Butterflied down the center, packed with wild garlic, spinach, rosemary & mushroom farce, then wrapped tightly in dry-cured smoked British streaky bacon.',
      chefTechnique: 'Simple pan-fry in foaming butter for 4 minutes to turn the bacon jacket golden and crisp. Transfer to oven at 180°C for 14 minutes, rest for 8 minutes to lock in moisture, then slice into thick, juicy pink medallions.',
      crustOrWrap: 'Smoked dry-cured streaky bacon jacket basting the lean loin muscle continuously during roasting, keeping the core meltingly tender.',
      homeSteps: [
        'Preheat oven to 200°C Fan. Roast duck-fat Ayrshire potatoes for 22–25 mins.',
        'Place wrapped lamb cannon seam-side down in a medium-hot pan with a knob of butter. Sear all sides for 4–5 mins until bacon is crisp and caramelized.',
        'Transfer pan or baking tray to oven at 180°C for 14–16 minutes for pink medium-rare.',
        'Rest on warm carving board for 8 minutes (crucial for juices to settle inside the farce).',
        'THE RED WINE & REDCURRANT PAN DEGLAZE: Put the hot bacon searing pan back on medium heat. Splash in 30ml of your own red wine for 20 seconds. Add Chef TKW’s Rosemary & Redcurrant Jus, bubble for 30s. Turn OFF heat, drop in the 2 knobs of cold butter, and swirl continuously until lustrous and mirror-glossy.',
        'Boil raw turned veg 4–5 mins, drain into pot off heat, squirt honey-mustard glaze, and pot-shake into a golden sheen.',
        'Carve cannon on the bias into 1-inch succulent rounds, revealing the herb spiral stuffing, and spoon glossy redcurrant jus over top.'
      ]
    },
    {
      id: 'grand-lamb-banquet-duo',
      name: 'The Grand Scottish Lamb Banquet Duo (Both Cuts)',
      badge: 'The Complete Experience (£105)',
      cutDescription: 'The ultimate culinary showcase: One French-trimmed Herb-Crusted Half Rack + One Bacon-Wrapped Stuffed Cannon of Lamb together in one feast.',
      isBoneIn: true,
      priceGbp: 105.00,
      singleServePriceGbp: 52.50,
      serves: '2–4 Fine-Dining Guests (Best of Both Worlds)',
      prepDetails: 'Includes both the 4-bone herb-crusted rack AND the stuffed bacon-wrapped loin cannon, providing the drama of bone-in cutlets alongside melt-in-mouth boneless medallions.',
      chefTechnique: 'Both cuts are seared in the skillet and roasted together in the oven, resting simultaneously before carving into a magnificent multi-texture banquet platter.',
      crustOrWrap: 'Dual finishes: Golden sourdough parsley-herb crust on the bone-in cutlets + savory smoked streaky bacon wrap on the stuffed loin.',
      homeSteps: [
        'Preheat oven to 200°C Fan. Start duck-fat Ayrshire potatoes.',
        'Sear the bacon-wrapped cannon and the rack together in a large skillet until golden.',
        'Brush Dijon glaze and press herb crush onto the rack.',
        'Roast both together for 14 minutes at 185°C. Rest both for 8 minutes on carving board.',
        'THE MASTER DEGLAZE & BUTTER SWIRL: Splash 30ml of your own dry red wine into the hot meat fond, sizzle for 20 seconds. Pour in Chef TKW’s Rosemary & Redcurrant Jus and bring to a simmer. Turn OFF heat, drop in 2 knobs of cold butter, and swirl until velvety and mirror-glossy.',
        'Execute the 5-minute raw chateau veg boil and squeezy honey-mustard pot-toss.',
        'Plate sliced pink cannon medallions on one side and carved cutlets on the other, bathed in hot glossy redcurrant reduction jus.'
      ]
    }
  ]
};

export const FOUNDER_MANIFESTO = {
  headline: '“THE CORPORATE MACHINE ALMOST WON.”',
  subheadline: 'Why The Gourmet Lab Exists (The Truth)',
  quote: 'They almost made me quit before I even turned on the stove.',
  bodyText: `I have 41 years of elite catering experience. Give me a knife, a piece of premium buttermilk-brined chicken, or a fresh rack of ingredients, and I can engineer a world-class meal with my eyes closed. But to launch this independent business, the corporate tech world forced me to fight with a mobile phone screen for an hour just to add an email address. They want independent operators to give up. They want everything locked inside corporate apps, factory assembly lines, and processed food filled with E-numbers.

They want you to eat mass-produced corporate garbage, and they want guys like me working in their factories. Well, I refused. I fought the tech, I bypassed their hidden fees, and I built this independent fortress kitchen anyway. When you buy one of my 20 weekly boxes, you aren't paying a corporate boardroom. You are buying pure, unadulterated gastronomy from a chef who fought the system to get it to your table. This is the way.`
};


