import { ConceptIdea } from '../types/culinary';

export const CULINARY_CONCEPTS: ConceptIdea[] = [
  {
    id: 'course-conductor',
    title: 'The Multi-Dish Sync Conductor',
    category: 'Timing & Orchestration',
    tagline: 'Never serve cold sides with hot roast again.',
    problemSummary: 'The hardest part of home cooking is temporal choreography. When roasting a chicken (75 min + 15 min rest), crisping potatoes (45 min), and searing green beans (8 min), beginner cooks get overwhelmed trying to calculate when to fire each dish so everything arrives on the table at T-0.',
    whyChatbotsFail: 'A conversational chatbot gives static text lists. In the kitchen with raw chicken on your hands, you cannot parse paragraphs or prompt back and forth. You need a unified timeline with audio alerts that counts down backwards from dinner time.',
    coreMechanism: 'Backward scheduling engine. Set serving time (e.g. 7:30 PM) or duration, and the engine automatically derives staggered start alerts, oven temperature consolidation, and rest alarms.',
    keyFeatures: [
      'Synchronized backward T-minus countdown',
      'Appliance conflict detector (e.g., both dishes need different oven temps)',
      'Resting timer alerts (protects meat juices before slicing)',
      'Acoustic kitchen chimes for step transitions'
    ],
    techStackRecommendation: [
      'Web Audio API for zero-latency chimes',
      'Web Workers or requestAnimationFrame for background countdown fidelity',
      'Local persistence (IndexedDB / LocalStorage) to survive accidental tab refreshes'
    ],
    hasLiveDemo: true,
    demoTabId: 'conductor'
  },
  {
    id: 'flavor-doctor',
    title: 'The Flavor Rescue Emergency Doctor',
    category: 'Flavor Science',
    tagline: 'Instant triage when a dish tastes wrong at minute 50.',
    problemSummary: 'When a stew is oversalted or a tomato sauce turns sharply acidic, panic sets in. Home cooks often double down on the wrong fix (like dumping in sugar or pouring in cold water), completely ruining an expensive pot of food.',
    whyChatbotsFail: 'Chatbots provide long theoretical essays ("Salt is a mineral..."). By the time you read the third paragraph, your sauce has burned. Cooks need a rapid 2-click visual triage decision tree based on food chemistry.',
    coreMechanism: 'Chemical & sensory counterbalancing matrix. Identifies whether to add fat (casein/lipid coating), acid (perceived brightness), sweet (receptor blocking), or starch (ion absorption).',
    keyFeatures: [
      'One-tap diagnosis for 6 common kitchen disasters (Salty, Acidic, Bitter, Spicy, Broken Emulsion, Flat)',
      'Specific physical steps with precise culinary dosages (e.g., "1/8 tsp baking soda to neutralize tomato acid")',
      'Interactive 5-Axis Flavor Balancer simulator',
      'Crucial "What NOT to do" warnings to avoid compounding mistakes'
    ],
    techStackRecommendation: [
      'Interactive SVG radar chart for flavor balance axes',
      'Deterministic rule engine for flavor counter-agents',
      'Visual contrast badges for high-urgency kitchen reading'
    ],
    hasLiveDemo: true,
    demoTabId: 'doctor'
  },
  {
    id: 'bakers-pan-scaler',
    title: 'Baker’s Math & Pan Geometry Scaler',
    category: 'Baking & Scaling',
    tagline: 'Convert any recipe across round, square, loaf, and Bundt pans.',
    problemSummary: 'A recipe calls for an 8-inch round pan, but the cook only has a 9x13-inch pyrex or 9-inch square pan. Baking is strict chemistry: doubling ingredients randomly causes cakes to spill over or bake raw in the middle while burning on the edges.',
    whyChatbotsFail: 'Chatbots often mess up non-linear area ratios ($r^2$ vs $w \\times l$) and fail to adjust baking temperature and time for depth differences. A shallow 9x13 pan requires different heat dynamics than a deep loaf pan.',
    coreMechanism: 'Exact surface area & volume mathematical converter ($A_1 \\to A_2$), with intelligent baking time/temperature offset heuristics and egg-splitting guidance.',
    keyFeatures: [
      'Instant surface area & volume ratio calculator',
      'Dynamic ingredient weight multiplier with decimal rounding',
      'Baker’s percentage mode (flour base = 100%)',
      'Bake time & temperature compensation guidelines'
    ],
    techStackRecommendation: [
      'Pure deterministic client-side calculation (zero latency, offline capable)',
      'Dynamic unit toggles (grams vs ounces vs cups)',
      'Visual geometric pan silhouettes'
    ],
    hasLiveDemo: true,
    demoTabId: 'scaler'
  },
  {
    id: 'flavor-affinity-matrix',
    title: 'The Flavor Chemistry Affinity Matrix',
    category: 'Flavor Science',
    tagline: 'The Flavor Bible reimagined as an interactive node graph.',
    problemSummary: 'Home cooks get stuck cooking the exact same 4 meals every week because they do not know what ingredients harmoniously pair with what they already have in the pantry.',
    whyChatbotsFail: 'Chatbots hallucinate generic recipes with 18 ingredients. Cooks do not want a novel; they want to know: "I have fennel and pork—what herb or acid ties them together?" (Answer: Orange zest + toasted fennel seed + white wine).',
    coreMechanism: 'Aroma compound affinity network. Connects ingredients by shared chemical volatile profiles (pyrazines, terpenes, sulfur compounds) and classical culinary tradition.',
    keyFeatures: [
      'Instant primary harmonic pairings for common proteins and vegetables',
      'Surprise pairings supported by food science (e.g., White Chocolate + Caviar, Pork + Apple + Sage)',
      'The "Bridge Ingredient" finder to link two discordant pantry items',
      'Culinary principle notes explaining WHY the pairing works'
    ],
    techStackRecommendation: [
      'Graph-based relational data structure or interactive canvas',
      'Fast client-side category filtering',
      'Tag-based pairing pathfinder'
    ],
    hasLiveDemo: true,
    demoTabId: 'matrix'
  },
  {
    id: 'hands-free-mise-en-place',
    title: 'High-Contrast Glanceable Cook Mode',
    category: 'Workflow & UX',
    tagline: 'Designed for screens 4 feet away from sticky fingers.',
    problemSummary: 'Most cooking websites and chatbots are unreadable when your tablet is propped against a salt shaker across the kitchen island. Screens lock every 2 minutes, text is tiny, and steps are cluttered with lifestyle stories.',
    whyChatbotsFail: 'Chat interfaces require constant active typing, scrolling, and reading dense markdown text while standing over a sputtering pan of hot oil.',
    coreMechanism: 'Ultra-high contrast, large-display step-by-step HUD with WakeLock API, audio prompts, and oversized touch targets designed for quick taps with the back of a knuckle.',
    keyFeatures: [
      'Screen Wake Lock integration to prevent phone sleeping',
      'Prep Phase (Mise en Place) vs Hot Execution Phase separation',
      'Oversized typography visible from 6 feet away',
      'Integrated active timers pinned directly to current step'
    ],
    techStackRecommendation: [
      'Navigator.wakeLock API for display persistence',
      'Web Speech API for audio step announcement',
      'Minimal high-contrast dark palette to resist glare'
    ],
    hasLiveDemo: true,
    demoTabId: 'conductor'
  },
  {
    id: 'leftover-component-tetris',
    title: 'Component Prep & Leftover Tetris',
    category: 'Inventory & Leftovers',
    tagline: 'Cook 3 base components on Sunday, eat 5 distinct dinners all week.',
    problemSummary: 'Meal prep is boring when it means eating identical soggy chicken breasts for 5 days. Home cooks need modular "component cooking" where base ingredients are transformed with different sauces and textures.',
    whyChatbotsFail: 'Chatbots offer whole recipes from scratch that require fresh shopping trips instead of showing how roasted sweet potatoes can become a Wednesday frittata and a Thursday grain bowl.',
    coreMechanism: 'Component transformation graph. Maps 1 primary protein + 1 roasted veg + 1 grain across 4 global flavor profiles (Mexican, Mediterranean, Japanese, Thai).',
    keyFeatures: [
      'Component repurposing matrices',
      'Zero-waste pantry salvage suggestions',
      'Sauce swap engine (same base, completely different flavor profile)',
      'Food safety & storage life countdowns'
    ],
    techStackRecommendation: [
      'Relational meal state machine',
      'Offline-first storage for pantry tracking'
    ],
    hasLiveDemo: true,
    demoTabId: 'matrix'
  }
];
