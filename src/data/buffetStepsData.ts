export interface BuffetStepItem {
  stepNumber: number;
  courseTitle: string;
  courseId: 'foundation' | 'coldchain' | 'thepass' | 'service';
  title: string;
  frenchCulinaryTitle: string;
  subtitle: string;
  chefTommyRule: string;
  actionProtocol: string[];
  equipmentNeeded: string[];
  estimatedCost: string;
  estimatedTime: string;
  redFlagWarning: string;
  targetLinkView?: 'menu' | 'foh' | 'boh' | 'freeze' | 'tools' | 'roadmap' | 'startup';
  targetLinkText?: string;
  ehoLegalNote: string;
}

export interface BuffetCourseSection {
  id: 'foundation' | 'coldchain' | 'thepass' | 'service';
  courseNumber: string;
  courseName: string;
  culinaryStation: string;
  brigadeQuote: string;
  stepRange: string;
  accentColor: string;
  badgeBg: string;
}

export const BUFFET_COURSES: BuffetCourseSection[] = [
  {
    id: 'foundation',
    courseNumber: 'Course I',
    courseName: 'Dry Stores, Legal Clearances & Heavy Pots',
    culinaryStation: 'Station 1 · Le Fond & Mise En Place',
    brigadeQuote: 'On a 1,000-cover banquet, if you fire the beef before the stocks are strained and seasoned, service will collapse into chaos within twenty minutes. Master your foundational setup first.',
    stepRange: 'Steps 01 – 05',
    accentColor: 'text-amber-400',
    badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-300'
  },
  {
    id: 'coldchain',
    courseNumber: 'Course II',
    courseName: 'Thermodynamics, Cold Larder & Packaging',
    culinaryStation: 'Station 2 · Le Garde-Manger & La Chaîne du Froid',
    brigadeQuote: 'Food poisoning does not happen in the pan; it happens in careless cooling. The cold chain is non-negotiable. Drop below 5°C in 90 minutes or pour it down the drain.',
    stepRange: 'Steps 06 – 10',
    accentColor: 'text-sky-400',
    badgeBg: 'bg-sky-500/10 border-sky-500/30 text-sky-300'
  },
  {
    id: 'thepass',
    courseNumber: 'Course III',
    courseName: 'The Pass, Tickets & Cash Pre-Book Engine',
    culinaryStation: 'Station 3 · L’Aboyeur & Le Passe de Commande',
    brigadeQuote: 'Never buy an onion hoping someone will walk through the door. The customer pays in advance on Monday, their money sits safe in your bank, and you buy ingredients with their capital.',
    stepRange: 'Steps 11 – 15',
    accentColor: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
  },
  {
    id: 'service',
    courseNumber: 'Course IV',
    courseName: 'Grand Service, Plating Line & Nationwide Dispatch',
    culinaryStation: 'Station 4 · Le Grand Service & L’Expédition',
    brigadeQuote: 'Plating for 1,000 covers is pure choreography. One chef ladles, one seals, one boxes, one slaps DHL barcodes. Calm, quiet, disciplined. You finish at 11am with zero waste.',
    stepRange: 'Steps 16 – 20',
    accentColor: 'text-rose-400',
    badgeBg: 'bg-rose-500/10 border-rose-500/30 text-rose-300'
  }
];

export const BUFFET_20_STEPS: BuffetStepItem[] = [
  // COURSE I: Steps 1 to 5
  {
    stepNumber: 1,
    courseTitle: 'Course I: Mise En Place Foundation',
    courseId: 'foundation',
    title: 'Select Your Single Hero Formula (The Tasting Declaration)',
    frenchCulinaryTitle: 'La Déclaration du Plat Unique',
    subtitle: 'Do not attempt a 12-item menu. Perfect one signature soup kit that you can execute in 50 portions with absolute precision.',
    chefTommyRule: 'A rookie chef tries to cook a 15-item menu on Day 1 and burns every pan. A Michelin chef picks one signature velouté, gets it flawless, and sells out in two hours.',
    actionProtocol: [
      'Choose one high-margin, high-demand hero kit (e.g. Ayrshire Leek & Potato Gourmet Velouté Kit or Royal Crème de Barry).',
      'Standardize the recipe yield to exactly 10 litres (translates directly to 20 x 500ml portions).',
      'Write down the exact grams per portion: 450ml soup pouch + 30ml truffle oil pipette + 40g herb brioche croutons.',
      'Photograph the finished plated bowl with steam rising, alongside the packaging pouch.'
    ],
    equipmentNeeded: ['Gram scale (0.1g accuracy)', 'Notebook / Kitchen ledger', 'Camera / Smartphone'],
    estimatedCost: '£0.00 (Zero software cost)',
    estimatedTime: '2 Hours',
    redFlagWarning: 'Never offer 5 different soups in your first week. You will drown in prep dishes and waste half your ingredients.',
    targetLinkView: 'menu',
    targetLinkText: 'Browse Gourmet Lab Master Formulas',
    ehoLegalNote: 'Standardized recipes make Natasha\'s Law allergen declaration straightforward and 100% compliant.'
  },
  {
    stepNumber: 2,
    courseTitle: 'Course I: Mise En Place Foundation',
    courseId: 'foundation',
    title: 'Council Food Business Registration & Level 2 Hygiene',
    frenchCulinaryTitle: 'L’Enregistrement Légal & L’Hygiène Alimentaire',
    subtitle: 'Register your domestic kitchen with your local council 28 days before trading. It is 100% legal to cook from home in the UK.',
    chefTommyRule: 'Never hide from the Environmental Health Officer (EHO). When you welcome them with a clean kitchen and probe logs, they give you a 5-Star sticker that doubles your sales.',
    actionProtocol: [
      'Complete the UK Food Standards Agency (FSA) free online Food Business Registration on your local council website.',
      'Obtain or renew your City & Guilds / RoSPA accredited Level 2 Food Hygiene and Safety Certificate (£15 online, takes 2 hours).',
      'Download and print the FSA Safer Food, Better Business (SFBB) caterers pack or digital log.',
      'Set up a dedicated folder with proof of registration, insurance, and hygiene certificates.'
    ],
    equipmentNeeded: ['Level 2 Hygiene certificate', 'SFBB Binder or digital folder', 'Public liability insurance (£5m standard)'],
    estimatedCost: '£15 – £60 (Registration is free; cert & basic insurance)',
    estimatedTime: '3 Hours',
    redFlagWarning: 'Do not start selling food without council registration. It takes 10 minutes to submit and keeps your business entirely legitimate.',
    targetLinkView: 'boh',
    targetLinkText: 'View EHO 5-Star Hygiene Checklist in Clipboard',
    ehoLegalNote: 'Mandatory UK legal requirement under Regulation (EC) No 852/2004 on the hygiene of foodstuffs.'
  },
  {
    stepNumber: 3,
    courseTitle: 'Course I: Mise En Place Foundation',
    courseId: 'foundation',
    title: 'Domestic Kitchen Spatial Zoning (Raw vs Ready-to-Eat)',
    frenchCulinaryTitle: 'Le Zonage Spatial & La Séparation Sanitaire',
    subtitle: 'Physically divide your home kitchen into 3 strict zones to eliminate any possibility of cross-contamination.',
    chefTommyRule: 'On a busy banquet line, cross-contamination is the kiss of death. In your home kitchen, raw dirty root veg must never touch the surface where cooked soup is pouched.',
    actionProtocol: [
      'Zone 1 (Raw Prep): Dedicated counter space and green chopping board for raw mushrooms, leeks, shallots, and herbs.',
      'Zone 2 (Cooking & Thermal): Stove top, 20L stockpot, induction burner, and digital temperature probe station.',
      'Zone 3 (Chilled Assembly & Pouching): Sanitized counter dedicated solely to cooked soup pouch filling, heat sealing, and box packing.',
      'Color-code your cleaning cloths (Blue for food contact, Red for wash-up) and set up anti-bacterial hand wash with paper towels.'
    ],
    equipmentNeeded: ['Colour-coded chopping boards (Green veg, Red raw meat, Yellow cooked)', 'Sanitizer spray (BS EN 1276 certified)', 'Roll of blue catering paper towels'],
    estimatedCost: '£25 – £40',
    estimatedTime: '1 Hour',
    redFlagWarning: 'Never allow household pets or family members into the kitchen while commercial batch prep is active.',
    targetLinkView: 'boh',
    targetLinkText: 'Check HACCP Surface Sanitization Protocols',
    ehoLegalNote: 'EHO inspectors specifically look for physical separation of raw and ready-to-eat processes.'
  },
  {
    stepNumber: 4,
    courseTitle: 'Course I: Mise En Place Foundation',
    courseId: 'foundation',
    title: 'Assemble the 1-Pot Equipment Brigade',
    frenchCulinaryTitle: 'La Batterie de Cuisine de Base',
    subtitle: 'You do not need a commercial combi-oven. You only need 4 heavy-duty tools to produce 50 restaurant-grade kits.',
    chefTommyRule: 'I’ve seen amateur cooks blow £5,000 on fancy gadgetry before cooking a single meal. Stick to the essentials: heavy steel pot, high-torque stick blender, and a digital probe.',
    actionProtocol: [
      'Acquire 1x 20-Litre heavy-gauge stainless steel stockpot with triple-layer sandwich base (prevents scorching dairy & starch).',
      'Invest in 1x high-power stick immersion blender (minimum 500W–750W motor for silk-smooth velouté micro-emulsion).',
      'Calibrate 1x digital probe thermometer (accurate to ±0.5°C with boiling water test at 100°C and ice water at 0°C).',
      'Source 1x heavy 500ml stainless steel portioning ladle with pouring spout to eliminate dripping.'
    ],
    equipmentNeeded: ['20L Stainless Stockpot', '750W Immersion Stick Blender', 'Calibrated Food Digital Probe', '500ml Portion Ladle'],
    estimatedCost: '£120 – £180 total',
    estimatedTime: '1 Day (Delivery / Cash & Carry visit)',
    redFlagWarning: 'Never use cheap thin aluminium pots for creamy soups; dairy will scorch on the bottom within 3 minutes.',
    targetLinkView: 'startup',
    targetLinkText: 'Open £324 Equipment & Tools BOM',
    ehoLegalNote: 'Equipment must be non-porous, corrosion-resistant, and easily sanitizable.'
  },
  {
    stepNumber: 5,
    courseTitle: 'Course I: Mise En Place Foundation',
    courseId: 'foundation',
    title: 'Open Wholesale Cash & Carry Account & Cost Your Batch',
    frenchCulinaryTitle: 'L’Achat en Gros & La Fiche Technique de Coût',
    subtitle: 'Never buy ingredients at retail supermarkets. Buy 5kg bags of shallots and 2L cartons of double cream to lock 72%+ margins.',
    chefTommyRule: 'If you buy your double cream at Tesco at £2.40 for 300ml, you are working for the supermarket. Buy 2-litre commercial cartons at Booker for £6.50 and pocket the difference.',
    actionProtocol: [
      'Register for a trade card at Booker, Bestway, Costco, or your city produce market (e.g. New Covent Garden, Smithfield).',
      'Download price list for core dairy, shallots, garlic, leeks, butter, and vegetable bouillon pastes.',
      'Enter raw prices into the Unit Economics Calculator: aim for <£3.50 raw food cost per £24.00–£29.50 meal kit.',
      'Verify supplier batch traceability codes and allergen specification sheets.'
    ],
    equipmentNeeded: ['Trade business account card / proof of registration', 'Batch costing spreadsheet or calculator'],
    estimatedCost: '£0.00 (Account registration is free)',
    estimatedTime: '2 Hours',
    redFlagWarning: 'Do not estimate ingredient weights. Weigh every pinch of salt and gram of butter so batch 1 tastes identical to batch 50.',
    targetLinkView: 'roadmap',
    targetLinkText: 'Launch Unit Economics & Escalation Calculator',
    ehoLegalNote: 'Keep supplier invoices on file for 12 months for ingredient traceability.'
  },

  // COURSE II: Steps 6 to 10
  {
    stepNumber: 6,
    courseTitle: 'Course II: The Cold Chain & Cellar',
    courseId: 'coldchain',
    title: 'The Thermodynamic 90-Minute Rapid-Cooling Protocol',
    frenchCulinaryTitle: 'Le Refroidissement Rapide Thermodynamique (<5°C)',
    subtitle: 'Never put 20 litres of hot 85°C soup into a domestic fridge. Master the ice-bath sink technique.',
    chefTommyRule: 'Putting a hot 20L stockpot in your domestic fridge turns the fridge into an incubator, warms the milk, and turns your soup sour overnight. Rapid cool it in an ice bath first.',
    actionProtocol: [
      'Fill your clean kitchen sink with 50% cold tap water and 50% ice cubes plus 200g coarse salt (accelerates thermal heat transfer).',
      'Transfer hot finished soup from the cookpot into wide, shallow food-grade stainless steel pans or smaller bowls.',
      'Submerge the base in the salted ice bath and stir continuously with a sanitized ladle or freeze-wand.',
      'Clock the temperature drop: must drop from 75°C to below 5°C in under 90 minutes. Record the timestamp in your log.'
    ],
    equipmentNeeded: ['Bag of ice cubes (available at any corner shop)', 'Shallow stainless cooling pans (Gastronorm 1/2 size)', 'Digital probe thermometer'],
    estimatedCost: '£15 (Ice + pans)',
    estimatedTime: '90 Minutes per batch',
    redFlagWarning: 'Never leave hot soup covered on the worktop to cool slowly overnight. That is how Bacillus cereus spores multiply.',
    targetLinkView: 'menu',
    targetLinkText: 'Read the Thermodynamic Rapid-Cooling SOP',
    ehoLegalNote: 'UK Food Hygiene Regulations require food to be cooled through the danger zone (63°C to 8°C) as quickly as possible.'
  },
  {
    stepNumber: 7,
    courseTitle: 'Course II: The Cold Chain & Cellar',
    courseId: 'coldchain',
    title: 'Source Thermal Insulated Boxes & 500g Gel Ice Packs',
    frenchCulinaryTitle: 'L’Emballage Isotherme & Les Blocs Réfrigérants',
    subtitle: 'Your soup travels across the UK with DHL for up to 24 hours. The packaging must hold 2°C–5°C throughout transit.',
    chefTommyRule: 'Packaging is not an expense—it is your insurance policy. If a box arrives lukewarm at a customer door in Manchester, you lose a customer forever and face a refund. Woolcool prevents that.',
    actionProtocol: [
      'Order a starter bundle of 50 Woolcool or metallized thermal bubble box liners sized for 2-portion soup boxes (approx 200x200x150mm).',
      'Stock 100x 500g non-toxic water-based ice gel packs (freeze flat at -18°C for at least 48 hours before packing).',
      'Select rigid double-walled corrugated cardboard outer cartons to prevent courier crush damage.',
      'Include tamper-evident security tape printed with "Perishable Food — Deliver Within 24 Hours".'
    ],
    equipmentNeeded: ['Woolcool or thermal insulated foil liners', '500g Gel freeze packs', 'Double-wall cardboard mailer boxes', 'Heavy packing tape'],
    estimatedCost: '£75 – £120 for 50-pack starter kit',
    estimatedTime: '2 Days for delivery',
    redFlagWarning: 'Never use single-walled lightweight Amazon boxes; courier conveyor belts will crush them and burst soup pouches.',
    targetLinkView: 'startup',
    targetLinkText: 'Open 50-Kit Luxury Packaging Suite (£309.50)',
    ehoLegalNote: 'Cold chain must be proven to remain below 8°C at point of customer delivery under UK law.'
  },
  {
    stepNumber: 8,
    courseTitle: 'Course II: The Cold Chain & Cellar',
    courseId: 'coldchain',
    title: 'Establish Your Fresh-Drop vs Frozen-Reserve Policy',
    frenchCulinaryTitle: 'La Politique Frais vs Surgelé (Cryogénique)',
    subtitle: 'For your first 4 weekly drops, run 100% fresh chilled prep with zero freezer holding to eliminate texture risk.',
    chefTommyRule: 'High-fat veloutés (cream, butter, emulsions) are happiest served fresh. Only freeze clear broths, stocks, and stew bases. When starting, cook fresh on Thursday for Friday dispatch.',
    actionProtocol: [
      'Review the Emulsion & Starch Stability Matrix in the Playbook.',
      'Classify your soup: High-fat dairy soups (Crème de Barry, potato velouté) must be shipped fresh chilled (4-day shelf life at <4°C).',
      'If producing bone broths or French Onion bases, these can be blast-frozen at -22°C to build a 30-day reserve buffer.',
      'Clearly mark on the pouch label: "FRESH CHILLED: Keep refrigerated at 2°C–5°C. Consume within 4 days or freeze on day of receipt."'
    ],
    equipmentNeeded: ['Household fridge thermometer', 'Deep chest freezer (if stocking bone broths)'],
    estimatedCost: '£0.00 (Using existing refrigeration)',
    estimatedTime: '30 Minutes',
    redFlagWarning: 'Never freeze potato-thickened soups or delicate veloutés without testing emulsion stability—they will separate into water and curds upon thawing.',
    targetLinkView: 'freeze',
    targetLinkText: 'Consult Thermodynamic Freezing Stability Matrix',
    ehoLegalNote: 'Clear use-by and freeze-by dating is legally required on all prepacked foods.'
  },
  {
    stepNumber: 9,
    courseTitle: 'Course II: The Cold Chain & Cellar',
    courseId: 'coldchain',
    title: 'Audit Natasha’s Law & Print 14-Allergen Waterproof Labels',
    frenchCulinaryTitle: 'La Loi Natasha & L’Étiquetage des 14 Allergènes',
    subtitle: 'Under UK law, all Prepacked for Direct Sale (PPDS) food must feature a full ingredients list with allergens emphasized in bold.',
    chefTommyRule: 'Never play Russian roulette with allergens. If your brioche crouton has wheat and your velouté has butter, Celery and Milk must be in BOLD CAPITAL LETTERS on every label.',
    actionProtocol: [
      'Run your recipe through the 14 statutory allergens list: Celery, Cereals containing Gluten, Crustaceans, Eggs, Fish, Lupin, Milk, Molluscs, Mustard, Tree Nuts, Peanuts, Sesame, Soybeans, Sulphur dioxide.',
      'Format label: List ingredients in descending order of weight. Emphasize allergens in BOLD (e.g. Double Cream (MILK), Wheat Flour (GLUTEN)).',
      'Print waterproof vinyl or gloss paper stickers (sized approx 100mm x 75mm) for pouch front and garnish jars.',
      'Include storage instruction: "Keep refrigerated below 5°C. Reheat until piping hot throughout (>75°C)."'
    ],
    equipmentNeeded: ['Waterproof label sheets (A4 8-up or thermal label printer)', 'Allergen matrix chart'],
    estimatedCost: '£15 – £30',
    estimatedTime: '2 Hours',
    redFlagWarning: 'Never write "May contain traces of everything" as a lazy cop-out. Specify exactly what is handled in your kitchen workspace.',
    targetLinkView: 'boh',
    targetLinkText: 'View Natasha’s Law Audit Checklist',
    ehoLegalNote: 'Violations of Natasha’s Law carry unlimited criminal fines under the Food Information Regulations 2014.'
  },
  {
    stepNumber: 10,
    courseTitle: 'Course II: The Cold Chain & Cellar',
    courseId: 'coldchain',
    title: 'Conduct the 48-Hour Thermal Stress Test (Dummy Run)',
    frenchCulinaryTitle: 'L’Épreuve de Stress Thermique 48H (Le Test à Blanc)',
    subtitle: 'Pack a dummy soup pouch with 2 frozen gel packs, leave it in your hallway at room temp (21°C) for 36 hours, and test with your probe.',
    chefTommyRule: 'Before you charge a real customer £29.50, you must prove your box survives a delayed courier van. Test it on yourself first. If your probe reads 4.2°C after 36 hours, you have cracked the cold chain.',
    actionProtocol: [
      'Fill a 500ml pouch with plain cold water and seal it.',
      'Place it inside a Woolcool thermal liner box with 2 fully frozen (-18°C) 500g gel ice packs.',
      'Tape the box securely and leave it in a warm room (indoor ambient 20°C–22°C) for exactly 36 hours.',
      'At hour 36, slice the box open and immediately insert your calibrated probe into the center of the pouch.',
      'Requirement: Core temperature MUST read between 1.0°C and 4.8°C. Take a photo of the probe reading for your EHO compliance binder.'
    ],
    equipmentNeeded: ['1x Sample thermal box + 2 gel packs', 'Calibrated digital probe', 'Clock / Timer'],
    estimatedCost: '£5.00 in sample materials',
    estimatedTime: '36 Hours passive testing',
    redFlagWarning: 'If the probe reads >6.0°C, your box insulation is too thin or your gel packs are too small. Add a third gel pack and re-test.',
    targetLinkView: 'boh',
    targetLinkText: 'Record Chilled Dispatch in Kitchen Clipboard',
    ehoLegalNote: 'Having documented temperature stress test logs in your binder instantly wins the trust of visiting EHO officers.'
  },

  // COURSE III: Steps 11 to 15
  {
    stepNumber: 11,
    courseTitle: 'Course III: The Pass & Ticket Engine',
    courseId: 'thepass',
    title: 'Establish the Weekly Drop Cadence (The Kitchen Clock)',
    frenchCulinaryTitle: 'Le Rythme Hebdomadaire des Commandes',
    subtitle: 'Set a disciplined weekly calendar rhythm so customers know exactly when to order and you never work in chaos.',
    chefTommyRule: 'Restaurants bleed cash because they open their doors and pray people walk in. We run a Drop Model: Monday menu opens, Wednesday doors slam shut, Thursday we cook, Friday we ship.',
    actionProtocol: [
      'Monday 09:00: Drop Announcement goes live on WhatsApp / Web / Socials.',
      'Tuesday: Customer orders roll in, live scarcity counter decrements.',
      'Wednesday 23:59: Strict Pre-Order Cutoff. Payment pipeline locks shut.',
      'Thursday 08:00 – 16:00: Wholesale ingredient run + batch cook + rapid chill.',
      'Friday 09:00 – 11:00: Final pack into thermal boxes + DHL courier handover.',
      'Saturday / Friday afternoon: Customer receives ice-cold box on doorstep for weekend dining.'
    ],
    equipmentNeeded: ['Calendar schedule', 'Alarm notifications'],
    estimatedCost: '£0.00',
    estimatedTime: '30 Minutes planning',
    redFlagWarning: 'Never extend your order deadline past Wednesday midnight because someone texts you on Thursday morning. That ruins your precise purchase quantities.',
    targetLinkView: 'foh',
    targetLinkText: 'Preview Customer Drop View',
    ehoLegalNote: 'Strict production schedules prevent prolonged holding of raw ingredients in domestic storage.'
  },
  {
    stepNumber: 12,
    courseTitle: 'Course III: The Pass & Ticket Engine',
    courseId: 'thepass',
    title: 'Set Your Hard Batch Quota Cap (The Scarcity Lock)',
    frenchCulinaryTitle: 'Le Plafond de Production Strict (Effet de Rareté)',
    subtitle: 'Cap week 1 at exactly 25 or 50 kits maximum. Never leave your orders open-ended.',
    chefTommyRule: 'Scarcity is the greatest marketing tool in the food world. When people see "Only 7 kits remaining for Friday," they buy immediately. And it protects you from taking more tickets than your domestic stove can handle.',
    actionProtocol: [
      'Calculate your batch limit: on a standard domestic 4-burner hob, one 20L stockpot comfortably yields 40–50 x 500ml portions in one batch.',
      'Set hard cap = 50 meal kits total.',
      'Configure your live counter to display: "X of 50 kits claimed — Only Y remaining".',
      'When count reaches 50, automatically flip status to "SOLD OUT CHEF — JOIN WAITLIST FOR NEXT DROP".'
    ],
    equipmentNeeded: ['Stock limiter toggle in app / Airtable'],
    estimatedCost: '£0.00',
    estimatedTime: '15 Minutes',
    redFlagWarning: 'Do not promise 150 kits when you only have one stockpot. You will be cooking until 4am and compromise food safety.',
    targetLinkView: 'foh',
    targetLinkText: 'Test Sold-Out Lockout Toggle',
    ehoLegalNote: 'Limiting production batches to your kitchen capacity ensures complete control over rapid cooling and cross-contamination.'
  },
  {
    stepNumber: 13,
    courseTitle: 'Course III: The Pass & Ticket Engine',
    courseId: 'thepass',
    title: 'Configure 1-Click Express Checkout (Zero Cart Fatigue)',
    frenchCulinaryTitle: 'Le Paiement Express en 1-Clic (Zéro Panier)',
    subtitle: 'Eliminate multi-page carts. Customer clicks 1 button, authenticates with FaceID/PayPal, and delivery address pulls automatically.',
    chefTommyRule: 'Customers hate typing their billing address, postcode, and credit card number on a phone while riding the train. One click with PayPal or Apple Pay grabs their UK address and books the kit in 4 seconds.',
    actionProtocol: [
      'Set up a verified PayPal Business or Stripe payment link.',
      'Enable PayPal 1-Click Express checkout button.',
      'Verify that the checkout payload automatically returns: full customer name, email, UK street address, and UK postcode.',
      'Run a £1.00 test purchase using your own phone to confirm address data transfers cleanly into your order list.'
    ],
    equipmentNeeded: ['PayPal Business / Stripe account', 'Smartphone for FaceID testing'],
    estimatedCost: '£0.00 setup (Standard 1.9%–2.9% transaction fee per order)',
    estimatedTime: '1 Hour',
    redFlagWarning: 'Never make customers create an account with a password to buy soup. Friction kills 70% of food sales.',
    targetLinkView: 'foh',
    targetLinkText: 'Test 1-Click Express Pre-Booking',
    ehoLegalNote: 'Accurate customer records ensure contact traceability if a product recall ever needs to be issued.'
  },
  {
    stepNumber: 14,
    courseTitle: 'Course III: The Pass & Ticket Engine',
    courseId: 'thepass',
    title: 'Wire the Two-Tool Automation (Airtable + Webhook Runner)',
    frenchCulinaryTitle: 'L’Automatisation à Deux Outils (Tableur & Webhook)',
    subtitle: 'Link PayPal webhook to your kitchen prep sheet. Orders land on your kitchen clipboard without you touching a keyboard.',
    chefTommyRule: 'Chefs belong at the stove, not typing spreadsheets at midnight. When a customer pays, the system decrements the quota, validates the postcode, and formats the DHL label automatically.',
    actionProtocol: [
      'Create an Airtable base with two tables: "Live Drop Quota" and "Booked Tickets".',
      'Set up a Make.com or n8n webhook scenario listening for PayPal IPN / Webhook event `PAYMENT.SALE.COMPLETED`.',
      'Step A: Decrement remaining slots by ordered quantity.',
      'Step B: Check UK postcode against DHL Express next-day delivery coverage zones.',
      'Step C: Add row to Back-of-House Prep Clipboard with order timestamp and customer notes.'
    ],
    equipmentNeeded: ['Airtable account (Free tier)', 'Make.com or n8n (Free tier 1,000 tasks/mo)'],
    estimatedCost: '£0.00 (Free tiers)',
    estimatedTime: '1.5 Hours',
    redFlagWarning: 'Do not build a complex 10-app software stack. Airtable + Make is all that is needed to run a £50,000/yr drop business.',
    targetLinkView: 'tools',
    targetLinkText: 'Open 2-Tool Setup & Blueprint Simulator',
    ehoLegalNote: 'Automated digital records provide tamper-proof order logs for business accounts and tax audits.'
  },
  {
    stepNumber: 15,
    courseTitle: 'Course III: The Pass & Ticket Engine',
    courseId: 'thepass',
    title: 'Execute the Monday Morning Broadcast (The Chef Blast)',
    frenchCulinaryTitle: 'L’Annonce Officielle du Lundi Matin (Le Coup de Feu)',
    subtitle: 'Notify past patrons, local foodie groups, and friends that 50 kits are live for Friday dispatch.',
    chefTommyRule: 'Send your message Monday at 11:30 AM right before lunchtime when people are thinking about good food. Keep it short, appetizing, and mention the 50-kit limit.',
    actionProtocol: [
      'Craft your broadcast message: "Morning foodies! This Friday\'s drop is live: Ayrshire Leek & Potato Gourmet Velouté Kit with artisan sourdough boule & cultured chive butter. Only 25 kits available. Vote or pre-order your slot before Wednesday midnight here: [LINK]"',
      'Broadcast to your WhatsApp broadcast list, Instagram story, and local neighborhood WhatsApp groups.',
      'Post a 15-second teaser video of sizzling shallots and pouring rich double cream into the master pot.',
      'Watch orders populate the Kitchen Clipboard in real-time as the scarcity gauge drops.'
    ],
    equipmentNeeded: ['Smartphone', 'WhatsApp broadcast list', 'Instagram / Social channel'],
    estimatedCost: '£0.00',
    estimatedTime: '45 Minutes',
    redFlagWarning: 'Never spam cold numbers. Only message people who opted in or friends and family who asked to taste your food.',
    targetLinkView: 'roadmap',
    targetLinkText: 'Review Turnkey Scaling Roadmap',
    ehoLegalNote: 'Ensure advertising claims regarding health, organic, or allergen-free ingredients comply with ASA advertising standards.'
  },

  // COURSE IV: Steps 16 to 20
  {
    stepNumber: 16,
    courseTitle: 'Course IV: Grand Service & Dispatch',
    courseId: 'service',
    title: 'Wednesday Midnight Lockout (The Ticket Freeze)',
    frenchCulinaryTitle: 'La Clôture du Mercredi Minuit (L’Arrêt des Bons)',
    subtitle: 'Freeze the booking window at 23:59. Total up the confirmed tickets: you now have zero guesswork.',
    chefTommyRule: 'The stroke of midnight on Wednesday is sacred. The pass is closed. If 25 kits are booked, you buy ingredients for exactly 25 kits. Not 30, not 40. ZERO surplus waste, 100% profit guaranteed.',
    actionProtocol: [
      'Lock public purchasing: display "Orders Closed for This Week\'s Cook. Reopening Next Monday".',
      'Open your Back-of-House Kitchen Clipboard and click "Calculate Prep Aggregates".',
      'Print or copy the exact wholesale purchase sheet (e.g. exactly 10.5kg Ayrshire new potatoes, 8.0kg sweet leeks, 25 sourdough boules).',
      'Check customer delivery postcodes and verify all addresses are valid UK postal districts.'
    ],
    equipmentNeeded: ['Back-of-House Prep Clipboard', 'Printed aggregate list'],
    estimatedCost: '£0.00',
    estimatedTime: '20 Minutes',
    redFlagWarning: 'Do not buy "a little extra just in case." That extra £30 of perishable veg sitting in your fridge on Sunday is your profit evaporating.',
    targetLinkView: 'boh',
    targetLinkText: 'Open Back-of-House Clipboard',
    ehoLegalNote: 'Documenting exact batch sizes vs ingredient purchases creates an unbroken chain of custody.'
  },
  {
    stepNumber: 17,
    courseTitle: 'Course IV: Grand Service & Dispatch',
    courseId: 'service',
    title: 'Thursday Morning Wholesale Market Procurement',
    frenchCulinaryTitle: 'Les Achats du Marché du Jeudi Matin',
    subtitle: 'Head to the market or cash & carry with your exact ticket output. Buy fresh, premium ingredients with zero waste.',
    chefTommyRule: 'When you walk into the market on Thursday morning, you already have the customer cash in your bank account. You aren\'t gambling your savings; you are executing prepaid orders.',
    actionProtocol: [
      'Take your printed Wholesale Market List directly to your supplier.',
      'Inspect produce: mushrooms must be firm, dry, and fragrant; double cream must have minimum 7-day date code; butter unsalted and 82% fat.',
      'Transport chilled dairy in an insulated coolbag with ice packs back to your kitchen immediately.',
      'Log delivery receipt, batch numbers, and temperatures into your kitchen binder.'
    ],
    equipmentNeeded: ['Insulated cooler bag for transport', 'Digital probe thermometer', 'Market shopping list'],
    estimatedCost: 'Paid from customer deposits (approx 28% of gross ticket sales)',
    estimatedTime: '2.5 Hours',
    redFlagWarning: 'Never leave fresh cream and butter sitting in the warm boot of your car while running other personal errands.',
    targetLinkView: 'boh',
    targetLinkText: 'Copy Market Shopping List to Clipboard',
    ehoLegalNote: 'Record temperature of high-risk dairy goods upon receipt (must be <8°C).'
  },
  {
    stepNumber: 18,
    courseTitle: 'Course IV: Grand Service & Dispatch',
    courseId: 'service',
    title: 'Thursday Afternoon Batch Cook, Probe & Pouch Seal',
    frenchCulinaryTitle: 'La Cuisson Magistrale, Le Sondage & Le Conditionnement',
    subtitle: 'Tie your apron at 13:00. Execute your master batch, probe core temp >75°C, rapid ice-chill, and pouch fill.',
    chefTommyRule: 'This is the dance of the professional kitchen. Mise en place ready, stove roaring, stick blender emulsifying butter into velvet. Probe it, chill it fast, pouch it clean with zero spills.',
    actionProtocol: [
      'Sweat shallots, braised leeks, and aromatics slowly in unsalted butter until tender and deeply fragrant.',
      'Add stock, simmer gently, incorporate warm double cream, and blend with high-torque immersion stick for 4 minutes until micro-emulsified.',
      'Core Temperature Verification: Probe must hold above 75°C for at least 30 seconds (or 82°C for instant kill of pathogens).',
      'Immediately transfer to ice-bath station: drop to <5°C within 90 minutes.',
      'Portion exactly 500ml into food-grade pouches using sanitized funnel, heat-seal top seam, and apply tamper-evident barcode label.'
    ],
    equipmentNeeded: ['20L Stockpot', 'Stick blender', 'Sanitized funnel & ladle', 'Heat sealer or zip-barrier pouches', 'Probe thermometer'],
    estimatedCost: '£0.00 (Standard prep time)',
    estimatedTime: '4.5 Hours',
    redFlagWarning: 'Never lick tasting spoons and put them back in the pot. Use the two-spoon tasting method: one spoon dips, transfers to second spoon to taste.',
    targetLinkView: 'boh',
    targetLinkText: 'Check HACCP Temperature Log in Clipboard',
    ehoLegalNote: 'Core temperature cooking logs (>75°C) are legal proof of safe food preparation.'
  },
  {
    stepNumber: 19,
    courseTitle: 'Course IV: Grand Service & Dispatch',
    courseId: 'service',
    title: 'Friday Morning Packing Line & DHL Express Handover',
    frenchCulinaryTitle: 'La Chaîne d’Expédition DHL & Le Contrôle Final',
    subtitle: 'Assemble Woolcool thermal boxes, insert frozen gel packs, slap 4x6 thermal courier labels, and hand to driver by 11am.',
    chefTommyRule: 'Set up an assembly line on your kitchen table: Box goes down -> Woolcool liner unfolds -> 2x frozen gel packs at base -> Soup pouch in center -> Brioche crouton box on top -> Truffle pipette -> Seal lid -> Slap DHL label.',
    actionProtocol: [
      'Line up all outer cardboard boxes and unfold Woolcool thermal liners.',
      'Take 500g gel ice packs straight from -18°C freezer: place 1 on bottom, 1 alongside soup pouch.',
      'Pack secondary kit elements: herb brioche crouton pack, white truffle oil pipette, and printed finishing instruction card.',
      'Fold Woolcool lid shut, tape box securely, and affix 4x6 thermal DHL label generated from the Back-of-House tool.',
      'Hand over to DHL Express courier van at 10:30 AM. Obtain driver manifest signature or digital scan confirmation.'
    ],
    equipmentNeeded: ['4x6 Thermal label printer or standard laser printer + sleeves', 'Clear packing tape', 'Assembled kits'],
    estimatedCost: '£6.50 – £8.50 DHL next-day tracked delivery per box (absorbed by customer shipping fee)',
    estimatedTime: '2 Hours (Assembly & Handover)',
    redFlagWarning: 'Never hand warm packages to a courier. Every box must be packed cold straight from refrigeration right before the van arrives.',
    targetLinkView: 'boh',
    targetLinkText: 'Generate 4x6 Thermal Shipping Labels',
    ehoLegalNote: 'DHL Express tracked next-day delivery provides digital timestamp proof that the cold chain arrived within the 24-hour safe window.'
  },
  {
    stepNumber: 20,
    courseTitle: 'Course IV: Grand Service & Dispatch',
    courseId: 'service',
    title: 'Post-Service Reconciliation, Gross Margin Audit & Next Drop',
    frenchCulinaryTitle: 'Le Bilan Financier, La Marge Nette & Le Prochain Drop',
    subtitle: 'Tally the bank receipts, calculate your net profit (£800–£1,200 for the week), bank your capital, and schedule Monday’s drop.',
    chefTommyRule: 'The kitchen is clean, the boxes are in transit across Britain, and your bank account has pure cash in it. No unsold stock rotting, no debt, no restaurant rent. You run a lean, mean, high-margin food business.',
    actionProtocol: [
      'Reconcile total incoming revenue: e.g. 44 kits sold @ £29.50 = £1,298.00 gross cash banked.',
      'Deduct direct costs: Raw wholesale ingredients (£352.00) + Packaging & Woolcool (£140.80) + DHL shipping (£330.00 covered by customer fee).',
      'Calculate pure net take-home profit for 1 day of domestic cooking: ~£805.20 in your pocket.',
      'Wipe down all surfaces with food-safe sanitizer, calibrate probe, and draft Monday’s new soup drop formula.'
    ],
    equipmentNeeded: ['Accounting ledger / bank app', 'Kitchen sanitizer'],
    estimatedCost: '£0.00 (Pure profit milestone)',
    estimatedTime: '1 Hour',
    redFlagWarning: 'Do not spend 100% of profits on personal items. Re-invest £100 every week into upgrading your equipment: a second stockpot, digital label printer, or commercial induction hob.',
    targetLinkView: 'roadmap',
    targetLinkText: 'Review Phase 2: Commercial Dark Kitchen Syndicate',
    ehoLegalNote: 'Maintain financial and inventory records for HMRC business tax return and food hygiene traceability.'
  }
];
