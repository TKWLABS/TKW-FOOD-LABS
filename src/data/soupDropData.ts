import { MealKitDrop, PreOrderBooking, DhlZoneLookupResult } from '../types/soupDrop';

export const MEAL_KIT_DROPS: MealKitDrop[] = [
  {
    id: 'drop-ayrshire-leek-potato',
    title: 'Ayrshire Leek & Potato Gourmet Velouté Kit',
    subtitle: 'Slow-simmered Ayrshire new potatoes, tender garden leeks, rich velvety vegetable stock, par-baked sourdough boule, cultured farm butter & smoked oak infused oil pipette.',
    badge: 'Active Drop',
    priceGbp: 29.50,
    servesDescription: 'Generously serves 2–4 (restaurant-course dinner for 2 or hearty lunch for 4)',
    totalKitCap: 25,
    kitsBooked: 18, // 18 of 25 booked (7 remaining to unlock production)
    cutoffCountdownIso: '2026-10-09T23:59:59Z',
    cutoffLabel: 'Wednesday 23:59 (Hard Order Lock)',
    dispatchDateLabel: 'Thursday 14:00 (Packed in Chilled Woolcool & DHL Collected)',
    deliveryDateLabel: 'Friday Nationwide (DHL Next Day Tracked 24 Before 16:00)',
    heroImage: '/images/ayrshire_leek_potato_kit_1791568475922.jpg',
    description: 'Elevated Western Scotland harvest classic: silky Ayrshire new potatoes simmered low and slow with sweet melted garden leeks. Kinetic starch synthesis creates a natural velvety texture without heavy flour fillers. Warmed at home in 8 minutes with blistered artisan sourdough.',
    chefNotes: 'Chefs, these soups have been costed out, but feel free to use your own favourites and swap or change each dish to suit your kitchen style.',
    whatIsInside: [
      { item: 'Ayrshire Leek & Potato Velouté (Blast-chilled pouch)', qty: '2 × 750ml (1.5L total)', packaging: 'BPA-free vacuum food pouch' },
      { item: 'Bake-at-Home Artisan Sourdough Boule', qty: '1 whole boule (550g)', packaging: 'Micro-perforated bakery sleeve' },
      { item: 'Estate Cultured Farm Butter & Fresh Chives', qty: '1 jar (90g)', packaging: 'Recyclable amber glass jar' },
      { item: 'Smoked Oak Infused Finishing Oil Pipette', qty: '1 injector pipette (15ml)', packaging: 'Sterile amber food vial' }
    ],
    finishingSteps: [
      'Preheat oven to 200°C (180°C fan). Mist sourdough boule with cold water and bake 10 mins until crust crackles.',
      'Pour chilled Ayrshire leek & potato velouté into saucepan over medium heat; bring to gentle simmer for 6–8 minutes (do not boil hard).',
      'Ladle into warm bowls. Float estate cultured chive butter in centre, drizzle smoked oak finishing oil from pipette, and serve with hot sliced sourdough.'
    ],
    ingredientFormula: [
      { ingredient: 'Earthy Ayrshire New Potatoes (40%)', qtyPerKitGrams: 420, unit: 'g', supplierType: 'Organic Farm' },
      { ingredient: 'Sweet Braised Garden Leeks (25%)', qtyPerKitGrams: 320, unit: 'g', supplierType: 'Organic Farm' },
      { ingredient: 'Rich Golden Vegetable & Herb Stock', qtyPerKitGrams: 650, unit: 'ml', supplierType: 'Organic Farm' },
      { ingredient: 'West Country Double Cream & Butter', qtyPerKitGrams: 160, unit: 'ml', supplierType: 'Dairy Creamery' },
      { ingredient: 'Artisan Par-Baked Sourdough Boule', qtyPerKitGrams: 550, unit: 'g', supplierType: 'Artisan Bakery' },
      { ingredient: 'Smoked Oak Finishing Oil Pipette', qtyPerKitGrams: 15, unit: 'ml', supplierType: 'Organic Farm' },
      { ingredient: 'Sweet Onions, White Wine Confit & Sea Salt', qtyPerKitGrams: 80, unit: 'g', supplierType: 'Organic Farm' }
    ],
    declaredAllergens: ['Gluten / Wheat', 'Dairy / Milk', 'Sulphites'],
    status: 'open'
  },
  {
    id: 'drop-creme-de-barry',
    title: 'Crème de Barry: Royal Cauliflower & White Truffle Pipette Kit',
    subtitle: 'Simmered Versailles white cauliflower velvet, double cream, golden crunch croutons, hand-piped herb rosette & molecular white truffle pipette.',
    badge: 'Active Drop',
    priceGbp: 35.50,
    servesDescription: 'Serves 2 generous royal portions or 4 dinner party courses',
    totalKitCap: 40,
    kitsBooked: 28,
    cutoffCountdownIso: '2026-10-09T23:59:59Z',
    cutoffLabel: 'Wednesday 23:59 (Hard Order Lock)',
    dispatchDateLabel: 'Thursday 14:00 (Packed in Chilled Woolcool)',
    deliveryDateLabel: 'Friday Daytime (Nationwide DHL Next-Day)',
    heroImage: '/images/creme_de_barry_kit_1791568492169.jpg',
    description: 'Invented for Madame du Barry and King Louis XV at Versailles. Silky white cauliflower gently simmered in velvety stock, double-sieved for flawless coat-your-spoon texture. Finished at home with an injectable white truffle essence pipette.',
    chefNotes: 'Contains 2 of your statutory 5-a-day. High fibre, clean fuel. Blast cooled immediately on -18°C Gastronorms.',
    whatIsInside: [
      { item: 'Crème de Barry Velouté Pouch', qty: '2 × 500ml', packaging: 'Cryo-safe vacuum pouch' },
      { item: 'Signature Crispy Golden Croutons Tub', qty: '1 tub (80g)', packaging: 'Sealed recyclable tub' },
      { item: 'Hand-Piped Garlic & Parsley Butter Rosette', qty: '2 rosettes (20g)', packaging: 'Foil-sealed chill cup' },
      { item: 'Molecular White Truffle Essence Pipette', qty: '1 injector pipette', packaging: 'Sterile amber food vial' }
    ],
    finishingSteps: [
      'Gently heat the velouté in a heavy-bottom saucepan for 6 minutes (do not hard boil).',
      'Ladle into warmed wide-rim bowls; float garlic-parsley butter rosette in the centre.',
      'Scatter golden croutons around the edge and squeeze truffle pipette across the surface right before dining.'
    ],
    ingredientFormula: [
      { ingredient: 'White Cauliflower Florets (Organic)', qtyPerKitGrams: 450, unit: 'g', supplierType: 'Organic Farm' },
      { ingredient: 'White Velvet Vegetable Stock', qtyPerKitGrams: 600, unit: 'ml', supplierType: 'Organic Farm' },
      { ingredient: 'West Country Double Cream', qtyPerKitGrams: 180, unit: 'ml', supplierType: 'Dairy Creamery' },
      { ingredient: 'White Wine & Shallot Reduction', qtyPerKitGrams: 60, unit: 'ml', supplierType: 'Organic Farm' },
      { ingredient: 'Artisan Croutons & Sea Salt', qtyPerKitGrams: 80, unit: 'g', supplierType: 'Artisan Bakery' },
      { ingredient: 'White Truffle Essence Extract', qtyPerKitGrams: 15, unit: 'ml', supplierType: 'Organic Farm' }
    ],
    declaredAllergens: ['Dairy / Milk', 'Sulphites', 'Gluten / Wheat'],
    status: 'open'
  },
  {
    id: 'drop-french-onion',
    title: 'Classical French Onion Gratinée & Gruyère Sourdough Kit',
    subtitle: '60-minute slow-caramelized sweet yellow onions, 48-hour beef bone marrow stock, cognac deglaze, Gruyère toastie topper & thyme-sherry pipette.',
    badge: 'Active Drop',
    priceGbp: 35.50,
    servesDescription: 'Serves 2 generous pub-caliber feast portions',
    totalKitCap: 30,
    kitsBooked: 24,
    cutoffCountdownIso: '2026-10-09T23:59:59Z',
    cutoffLabel: 'Wednesday 23:59 (Hard Order Lock)',
    dispatchDateLabel: 'Thursday 14:00 (Packed in Chilled Woolcool)',
    deliveryDateLabel: 'Friday Daytime (Nationwide DHL Next-Day)',
    heroImage: '/images/french_onion_mealkit_1791568510543.jpg',
    description: 'Born in the midnight kitchens of Versailles. Sliced sweet onions melted down over low flame for 60 minutes to unlock deep Maillard caramelization without bitterness, then deglazed with Cognac and rich beef marrow reduction.',
    chefNotes: 'High protein bone broth foundation. Rich in natural collagen. Unlocks immense savory umami.',
    whatIsInside: [
      { item: 'Maillard Onion & Bone Marrow Broth', qty: '2 × 500ml', packaging: 'Cryo-safe vacuum pouch' },
      { item: 'Aged Swiss Gruyère Sourdough Croutes', qty: '2 thick croutes (180g)', packaging: 'Bakery pouch' },
      { item: 'Aged Gruyère Shredded Finishing Cup', qty: '1 cup (80g)', packaging: 'Chilled deli pot' },
      { item: 'Cold-Pressed Thyme & Sherry Pipette', qty: '1 injector pipette', packaging: 'Sterile amber vial' }
    ],
    finishingSteps: [
      'Warm the French onion broth in a pot over medium flame for 7 minutes until piping hot (80°C).',
      'Place sourdough croutes into oven-safe bowls, top with shredded Gruyère, and grill under oven broiler for 3 minutes until bubbling golden.',
      'Squeeze the thyme-sherry pipette over the molten cheese and serve immediately.'
    ],
    ingredientFormula: [
      { ingredient: '48h Beef Bone Marrow Broth', qtyPerKitGrams: 650, unit: 'ml', supplierType: 'Fishmonger / Butcher' },
      { ingredient: 'Slow-Caramelized Sweet Onions', qtyPerKitGrams: 420, unit: 'g', supplierType: 'Organic Farm' },
      { ingredient: 'Dry White Wine & Cognac deglaze', qtyPerKitGrams: 70, unit: 'ml', supplierType: 'Organic Farm' },
      { ingredient: 'Aged Cave-Ripened Gruyère AOC', qtyPerKitGrams: 120, unit: 'g', supplierType: 'Dairy Creamery' },
      { ingredient: 'Artisan Sourdough Thick Croutes', qtyPerKitGrams: 180, unit: 'g', supplierType: 'Artisan Bakery' }
    ],
    declaredAllergens: ['Gluten / Wheat', 'Dairy / Milk', 'Sulphites'],
    status: 'open'
  },
  {
    id: 'drop-chicken-crunch',
    title: 'Crunch & Glaze Buttermilk Chicken Feast Box',
    subtitle: '24-hour buttermilk-brined chicken fillets, dipping hot honey & coriander glaze, sweet chilli garlic glaze, seasoned wedges & artisan roll.',
    badge: 'Active Drop',
    priceGbp: 38.00,
    servesDescription: 'Generously serves 2 large dinner appetites',
    totalKitCap: 30,
    kitsBooked: 26,
    cutoffCountdownIso: '2026-10-09T23:59:59Z',
    cutoffLabel: 'Wednesday 23:59 (Hard Order Lock)',
    dispatchDateLabel: 'Thursday 14:00 (Packed in Chilled Woolcool)',
    deliveryDateLabel: 'Friday Daytime (Nationwide DHL Next-Day)',
    heroImage: '/images/crunch_glaze_chicken_1791387613581.jpg',
    description: 'Part of Chef TKW’s Phase 2 Crunch & Glaze expansion. 250g prime boneless chicken fillets brined for 24 hours in cultured buttermilk, dredged in high-shatter seasoned coating. Air-fry or pan-sear at home in 16 minutes.',
    chefNotes: 'The premier desktop protein kit for corporate Friday home workers. Zero bones, extreme crunch.',
    whatIsInside: [
      { item: 'Buttermilk-Brined Prime Fillets (vacuum pack)', qty: '2 × 250g (500g total)', packaging: 'Cryovac sealed pouch' },
      { item: 'Dripping Hot Honey, Mustard & Coriander Glaze', qty: '1 tub (120ml)', packaging: 'Recyclable sauce pot' },
      { item: 'Sweet Chilli, Roasted Garlic & Fresh Lime Glaze', qty: '1 tub (120ml)', packaging: 'Recyclable sauce pot' },
      { item: 'Par-Cooked Seasoned Crispy Potato Wedges', qty: '1 bag (400g)', packaging: 'Insulated deli sleeve' },
      { item: 'Brakes Artisan Bakery Rolls', qty: '2 rolls', packaging: 'Bakery sleeve' }
    ],
    finishingSteps: [
      'Air-fry chicken fillets at 180°C for 16 minutes (or oven bake at 190°C fan for 20 minutes) until golden shatter-crust forms.',
      'Drop crispy wedges in air-fryer for final 8 minutes.',
      'Drizzle Hot Honey glaze over sliced medallions; use Sweet Chilli Garlic as high-velocity crunchy dipping sauce.'
    ],
    ingredientFormula: [
      { ingredient: 'Prime British Chicken Breast Fillets', qtyPerKitGrams: 500, unit: 'g', supplierType: 'Fishmonger / Butcher' },
      { ingredient: 'Cultured Farm Buttermilk Marinade', qtyPerKitGrams: 200, unit: 'ml', supplierType: 'Dairy Creamery' },
      { ingredient: 'High-Shatter Seasoned Dredge Coating', qtyPerKitGrams: 140, unit: 'g', supplierType: 'Artisan Bakery' },
      { ingredient: 'Artisan Wild Honey, Mustard & Herbs', qtyPerKitGrams: 120, unit: 'g', supplierType: 'Organic Farm' },
      { ingredient: 'Seasoned British Maris Piper Wedges', qtyPerKitGrams: 400, unit: 'g', supplierType: 'Organic Farm' }
    ],
    declaredAllergens: ['Gluten / Wheat', 'Dairy / Milk', 'Mustard'],
    status: 'open'
  }
];

export const INITIAL_BOOKINGS: PreOrderBooking[] = [
  {
    id: 'BK-9912',
    dropId: 'drop-ayrshire-leek-potato',
    customerName: 'Eleanor Vance',
    customerEmail: 'eleanor.vance@example.co.uk',
    customerPhone: '+44 7911 123456',
    shippingAddress: {
      line1: '42 Regent Street, Clifton',
      city: 'Bristol',
      ukPostcode: 'BS8 4HG'
    },
    quantityKits: 1,
    totalGbp: 29.50,
    paymentMethod: 'PayPal 1-Click Express',
    paypalTransactionId: 'PP-TXN-88192301A',
    bookingTimestamp: '2026-10-06 14:22',
    dhlTrackingNumber: 'DHL-UK-8829104',
    dhlCourierStatus: 'Out for Delivery on Van',
    temperatureCompliance: 'Target <4°C · Woolcool 48h Certified'
  },
  {
    id: 'BK-9913',
    dropId: 'drop-ayrshire-leek-potato',
    customerName: 'Marcus Holloway',
    customerEmail: 'm.holloway@example.co.uk',
    customerPhone: '+44 7822 654321',
    shippingAddress: {
      line1: '18 Deansgate',
      city: 'Manchester',
      ukPostcode: 'M3 2NW'
    },
    quantityKits: 2,
    totalGbp: 59.00,
    paymentMethod: 'PayPal 1-Click Express',
    paypalTransactionId: 'PP-TXN-88192302B',
    bookingTimestamp: '2026-10-06 16:45',
    dhlTrackingNumber: 'DHL-UK-8829105',
    dhlCourierStatus: 'In Sorting Hub (Birmingham)',
    temperatureCompliance: 'Target <4°C · Woolcool 48h Certified'
  },
  {
    id: 'BK-9914',
    dropId: 'drop-ayrshire-leek-potato',
    customerName: 'Fiona MacLeod',
    customerEmail: 'fiona.m@example.co.uk',
    customerPhone: '+44 7733 998877',
    shippingAddress: {
      line1: '9 Dundas Street, New Town',
      city: 'Edinburgh',
      ukPostcode: 'EH3 6QG'
    },
    quantityKits: 1,
    totalGbp: 29.50,
    paymentMethod: 'PayPal 1-Click Express',
    paypalTransactionId: 'PP-TXN-88192303C',
    bookingTimestamp: '2026-10-07 09:12',
    dhlTrackingNumber: 'DHL-UK-8829106',
    dhlCourierStatus: 'Collected from Kitchen',
    temperatureCompliance: 'Target <4°C · Woolcool 48h Certified'
  }
];

export function checkDhlZone(postcode: string): DhlZoneLookupResult {
  const clean = postcode.toUpperCase().replace(/\s+/g, '');
  if (!clean || clean.length < 3) {
    return {
      postcode,
      valid: false,
      zone: 'UK Mainland Next Day Guaranteed',
      nextDayEligible: false,
      transitHours: 24,
      serviceCode: 'DHL_DOM_EXPRESS_24',
      thermalAdvice: 'Enter a valid UK postcode to verify courier slot.'
    };
  }

  // Check Scottish Highlands / Islands prefixes
  const highlandPrefixes = ['IV', 'KW', 'HS', 'ZE', 'PA20', 'PA40', 'PH30', 'PH40'];
  const isHighland = highlandPrefixes.some((p) => clean.startsWith(p));

  // Check Northern Ireland or Channel Islands
  const isOffshore = clean.startsWith('BT') || clean.startsWith('JE') || clean.startsWith('GY') || clean.startsWith('IM');

  if (isOffshore) {
    return {
      postcode,
      valid: true,
      zone: 'Unsupported Offshore',
      nextDayEligible: false,
      transitHours: 48,
      serviceCode: 'UNSUPPORTED_OFFSHORE',
      thermalAdvice: 'Perishable soup kits cannot maintain <4°C cold-chain over 48h sea transit. Delivery not available for offshore islands.'
    };
  }

  if (isHighland) {
    return {
      postcode,
      valid: true,
      zone: 'Highlands & Islands Surcharge',
      nextDayEligible: false,
      transitHours: 48,
      serviceCode: 'DHL_HIGHLAND_2D',
      thermalAdvice: 'Remote zone requires 48h courier routing. Fresh meal kit pre-orders not recommended to preserve cold chain.'
    };
  }

  return {
    postcode,
    valid: true,
    zone: 'UK Mainland Next Day Guaranteed',
    nextDayEligible: true,
    transitHours: 24,
    serviceCode: 'DHL_PARCEL_UK_NEXT_DAY_24',
    thermalAdvice: '100% Guaranteed 24h Mainland UK Transit. Woolcool thermal liner + 2x ice gel packs will keep food below 3.8°C.'
  };
}
