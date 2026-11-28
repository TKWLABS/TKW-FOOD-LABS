import React, { useState, useEffect } from 'react';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Sparkles, 
  Flame, 
  Truck, 
  CheckCircle2, 
  Package, 
  ShieldCheck, 
  ChevronRight, 
  ThumbsUp, 
  ThumbsDown, 
  Clock, 
  Globe, 
  Utensils, 
  Thermometer, 
  Info, 
  X, 
  Check, 
  ChefHat, 
  Share2, 
  Award,
  Layers,
  Heart,
  ExternalLink,
  Droplets,
  Box,
  Download
} from 'lucide-react';
import { LuxuryDinnerPartySection } from './LuxuryDinnerPartySection';
import { ScottishSteakFeastSection } from './ScottishSteakFeastSection';
import { ScottishLambFeastSection } from './ScottishLambFeastSection';
import type { DishTally, CustomerVoteChoice } from '../services/demandVoteService';

import coteDeBoeufImg from '../assets/images/scottish_cote_de_boeuf_steak_1793392877283.jpg';
import lambFeastImg from '../assets/images/luxury_scottish_lamb_feast_1793395946007.jpg';

interface WebsiteShowroomProps {
  onOpenPreOrder: () => void;
  onOpenAbout: () => void;
  onOpenStartupSuite: () => void;
  onOpenKitchenClipboard: () => void;
  soldCount: number;
  totalCap: number;
  isChefMode?: boolean;
  demandTallies?: Record<string, DishTally>;
  userVotes?: Record<string, CustomerVoteChoice>;
  savedAlerts?: Record<string, boolean>;
  onRegisterVote?: (dishId: string, dishTitle: string, voteType: 'would_buy' | 'pass') => Promise<void> | void;
  onSaveLaunchAlert?: (dishId: string, dishTitle: string, customerName: string, contactInfo: string) => Promise<void> | void;
}

interface ShowroomProduct {
  id: string;
  category: 'chicken' | 'soups' | 'feasts' | 'bakery';
  badge: string;
  badgeColor: string;
  title: string;
  frenchTitle?: string;
  priceDisplay?: string;
  subtitle: string;
  historyText: string;
  technique: string;
  serves: string;
  reheatMinutes: string;
  image: string;
  hoverImage?: string;
  unboxingItems: string[];
  finishingSteps: string[];
  ingredientsText: string;
  allergens: string[];
  isVegetarian?: boolean;
}

export interface CupcakeCreation {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  badgeColor: string;
  image: string;
  tagline: string;
  sponge: string;
  core: string;
  topping: string;
  allergens: string[];
}

export const SIGNATURE_CUPCAKES: CupcakeCreation[] = [
  {
    id: 'choc-lava',
    name: 'Belgian Triple Chocolate Lava Ganache',
    shortName: 'Chocolate Lava',
    badge: 'Molten Ganache',
    badgeColor: 'bg-amber-600 text-stone-950',
    image: '/images/chocolate_lava_cupcakes_1791641725142.jpg',
    tagline: '70% dark Belgian cocoa sponge with warm molten ganache lava centre and whipped dark truffle frosting.',
    sponge: 'Rich dark Belgian cocoa & espresso infusion sponge',
    core: 'Warm molten 70% dark chocolate silk ganache',
    topping: 'Whipped dark chocolate truffle frosting & toasted cacao nibs',
    allergens: ['Gluten', 'Eggs', 'Milk', 'Soya']
  },
  {
    id: 'caramel-lava',
    name: 'Salted Caramel Lava & Spiced Vanilla',
    shortName: 'Caramel Lava',
    badge: 'Fleur de Sel',
    badgeColor: 'bg-amber-500 text-stone-950',
    image: '/images/caramel_lava_cupcake_1791641670342.jpg',
    tagline: 'Moist Bourbon vanilla sponge with oozing slow-cooked salted butter caramel and crunchy honeycomb.',
    sponge: 'Madagascan Bourbon vanilla bean sponge',
    core: 'Fleur de sel golden molten caramel lava',
    topping: 'Salted caramel buttercream swirl & honeycomb crisp',
    allergens: ['Gluten', 'Eggs', 'Milk']
  },
  {
    id: 'torched-meringue',
    name: 'Torched Italian Meringue & Lemon Curd',
    shortName: 'Lemon Meringue',
    badge: 'Citrus Zing',
    badgeColor: 'bg-yellow-400 text-stone-950',
    image: '/images/toasted_meringue_cupcake_1791641683407.jpg',
    tagline: 'Zesty Sicilian lemon sponge filled with tart lemon-lime curd, crowned with hand-torched meringue.',
    sponge: 'Fresh lemon zest & olive oil infused sponge',
    core: 'Tart handcrafted Sicilian lemon-lime curd',
    topping: 'Flame-torched featherlight Italian meringue peaks',
    allergens: ['Gluten', 'Eggs', 'Milk']
  },
  {
    id: 'raspberry-compote',
    name: 'Wild Scottish Raspberry & White Chocolate',
    shortName: 'Raspberry Compote',
    badge: 'Berry Fruit',
    badgeColor: 'bg-rose-500 text-white',
    image: '/images/raspberry_compote_cupcake_1791641695944.jpg',
    tagline: 'Classic vanilla sponge filled with slow-simmered Scottish raspberry compote & silky white chocolate cream.',
    sponge: 'Golden vanilla velvet sponge with British butter',
    core: 'Hand-simmered Scottish raspberry compote',
    topping: 'Whipped Belgian white chocolate buttercream & raspberry dust',
    allergens: ['Gluten', 'Eggs', 'Milk', 'Soya']
  },
  {
    id: 'pecan-coconut',
    name: 'Toasted Pecan & Coconut Velvet',
    shortName: 'Pecan Coconut',
    badge: 'Praline Crunch',
    badgeColor: 'bg-emerald-500 text-stone-950',
    image: '/images/pecan_coconut_cupcake_1791641736222.jpg',
    tagline: 'Toasted coconut crumb sponge with roasted pecan praline centre and brown butter cream cheese frosting.',
    sponge: 'Golden coconut crumb & brown butter sponge',
    core: 'Slow-roasted buttered pecan praline crunch',
    topping: 'Brown butter cream cheese frosting & toasted coconut flakes',
    allergens: ['Gluten', 'Eggs', 'Milk', 'Tree Nuts (Pecan)']
  }
];

export const WebsiteShowroom: React.FC<WebsiteShowroomProps> = ({
  onOpenPreOrder,
  onOpenAbout,
  onOpenStartupSuite,
  onOpenKitchenClipboard,
  soldCount,
  totalCap,
  isChefMode = false,
  demandTallies = {},
  userVotes = {},
  savedAlerts = {},
  onRegisterVote,
  onSaveLaunchAlert
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'chicken' | 'soups' | 'feasts' | 'cupcakes'>('all');
  const [inspectedProduct, setInspectedProduct] = useState<ShowroomProduct | null>(null);
  const [selectedCupcakeIndex, setSelectedCupcakeIndex] = useState<number>(0);
  const [modalCupcakeIndex, setModalCupcakeIndex] = useState<number>(0);
  const [activeCollageDish, setActiveCollageDish] = useState<number>(0);
  const [isCollagePaused, setIsCollagePaused] = useState<boolean>(false);
  const [showChickenSuppliers, setShowChickenSuppliers] = useState<boolean>(false);
  const [alertPromptForId, setAlertPromptForId] = useState<string | null>(null);
  const [alertNameInputs, setAlertNameInputs] = useState<Record<string, string>>({});
  const [alertContactInputs, setAlertContactInputs] = useState<Record<string, string>>({});
  const [alertError, setAlertError] = useState<string | null>(null);

  useEffect(() => {
    if (isCollagePaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveCollageDish((prev) => (prev + 1) % 5);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isCollagePaused]);

  const getVoteDisplay = (id: string) => {
    return {
      userVote: userVotes[id] ?? null,
      yesCount: demandTallies[id]?.yesCount ?? 0,
      noCount: demandTallies[id]?.noCount ?? 0
    };
  };

  const handleVoteYes = (id: string, title?: string) => {
    kitchenAudio.playStepComplete();
    setAlertError(null);
    if (onRegisterVote) {
      void onRegisterVote(id, title || id, 'would_buy');
    }
    if (!savedAlerts[id]) {
      setAlertPromptForId(id);
    }
  };

  const handleAlertSubmit = async (id: string, title: string) => {
    const contact = (alertContactInputs[id] || '').trim();
    if (contact.length < 3) {
      setAlertError('Enter your email or UK mobile number to register alerts.');
      return;
    }
    setAlertError(null);
    if (onSaveLaunchAlert) {
      await onSaveLaunchAlert(id, title, (alertNameInputs[id] || '').trim(), contact);
    }
    kitchenAudio.playTimerBell();
    setAlertPromptForId(null);
  };

  // Authentic Showroom Products (Chef TKW's Exact Formulas)
  // TOP: Flagship Steaks & Chicken Feasts | MIDDLE: All Soups | BOTTOM: Cupcakes
  const SHOWROOM_PRODUCTS: ShowroomProduct[] = [
    // 🥩 FLAGSHIP SCOTTISH STEAK FEAST
    {
      id: 'scottish-cote-de-boeuf',
      category: 'feasts',
      badge: 'Highlands Masterclass (£110.00)',
      badgeColor: 'bg-gradient-to-r from-red-600 to-amber-600 text-white font-bold',
      title: 'The Chef’s Table Box: Lochgoilhead Scottish Côte de Boeuf Masterclass for Two',
      frenchTitle: 'Côte de Boeuf d’Écosse Épaisse de 2 Pouces, Pommes Ayrshire au Gras de Canard & Légumes Tournés',
      priceDisplay: '£110.00 Masterclass for 2',
      subtitle: 'Sourced from Auchnasaul Farm (Oban / Food from Argyll member). 2-inch thick (~850g–1kg) bone-in Scottish beef forerib submerged 24 hours in cold-pressed tarragon herb oil. Vacuum-sealed with frozen Maître d’Hôtel butter rosette, duck-fat steam-dried Ayrshire potatoes, raw hand-turned chateau carrots & courgettes, 80ml squeezy honey-mustard pot-toss glaze, and peppercorn-whisky jus reduction.',
      historyText: 'Born from Chef TKW’s time cooking at Drimsynsie Estates in Lochgoilhead, Argyll, where he discovered the finest hung Scottish beef in his 41-year career. Reared on the rugged hills opposite the Isle of Seil by Auchnasaul Farm (proud Food from Argyll member). The rain, the wild sea grass, and the unhurried nature build a deep, aged beef flavor that even Japanese Wagyu cannot touch. Wagyu was engineered for 2-ounce tasting slivers—eat an 8oz cut and the cloying grease causes fat fatigue. Authentic Scotch beef offers lush natural marbling with an intense, iron-rich, pasture-fed soul that satisfies to the very last bite.',
      technique: 'Single-farm Argyll provenance (Auchnasaul Farm, Oban), 28–35 day bone-in dry hang, 24-hour zero-acid herb oil infusion, pre-frozen Maître d’Hôtel butter rosette, steam-dried duck-fat potato anti-oxidation seal, raw hand-turned chateau veg, table-side pan deglaze with customer brandy and fresh double cream.',
      serves: 'Generously feeds 2 fine-dining guests (850g–1kg on the bone)',
      reheatMinutes: '12 Mins Pan Sear & Rest',
      image: '/src/assets/images/scottish_cote_de_boeuf_steak_1793392877283.jpg',
      unboxingItems: [
        '1 × 2-inch Bone-in Scottish Côte de Boeuf (~850g–1kg, 24h herb oil submerged, vacuum-sealed)',
        '1 × Frozen Maître d’Hôtel Parsley, Lemon & Sea Salt Butter Rosette',
        '1 × 180ml Pouch Concentrated Highland Peppercorn & Single Malt Whisky Reduction Jus',
        '1 × 500g Par-Boiled Ayrshire Potatoes (Steam-dried & tossed in high-heat duck fat with rosemary sea salt)',
        '1 × Vacuum Pouch Raw Hand-Turned Chateau Heritage Carrots & Courgettes (Shipped raw to prevent water bleed)',
        '1 × 80ml Standalone Squeezy Honey-Mustard & Herb Tossing Glaze Pouch (For hot pot-shake emulsion)',
        '1 × Fresh Garlic & Herb Sourdough Dinner Loaf'
      ],
      finishingSteps: [
        'Preheat oven to 200°C Fan. Roast duck-fat Ayrshire potatoes on baking tray for 22–25 mins until blistered golden and crisp.',
        'Bring steak to room temp 35 mins before searing. Hard sear in smoking-hot skillet for 4 mins per side, placing Maître d’Hôtel butter rosette on top to baste.',
        'Transfer steak to wooden board to rest 8–10 mins under loose foil (vital to keep 30% savory juices locked inside).',
        'Deglaze crusty hot skillet with 2 tbsp of your own Brandy/Cognac for 20 seconds. Add Peppercorn-Whisky jus and stir in 2 tbsp fresh double cream.',
        'Boil raw turned carrots & courgettes together for 4–5 mins in salted water. Drain into hot pot off-heat, squirt 80ml honey-mustard glaze, and execute an aggressive chef pot-shake.',
        'Slice thick ribbons against bone, arrange glistening chateau veg and spuds, and spoon velvety hot sauce table-side.'
      ],
      ingredientsText: 'Prime Scottish Beef Forerib (68%), Cold-Pressed Rapeseed Oil, Fresh Tarragon, Garden Thyme, Cracked Peppercorns, Garlic, Butter (MILK), Beef Stock, Single Malt Scotch Whisky (SULPHITES), Ayrshire Potatoes, Duck Fat, Heritage Carrots, Courgettes, Honey, Wholegrain Mustard (MUSTARD), Sourdough (WHEAT).',
      allergens: ['Milk / Dairy', 'Sulphites', 'Gluten / Wheat', 'Mustard'],
      isVegetarian: false
    },
    // 🐑 SCOTTISH LAMB FEASTS (RACK & CANNON)
    {
      id: 'scottish-lamb-half-rack',
      category: 'feasts',
      badge: 'French-Trimmed Rack (£79)',
      badgeColor: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold',
      title: 'French-Trimmed Half Rack of Scottish Lamb with Sourdough Herb Crush',
      frenchTitle: 'Carré d’Agneau Rôti en Croûte d’Herbes Sauvages & Pommes au Gras de Canard',
      priceDisplay: '£79.00 Feast for 2',
      subtitle: 'Two 4-bone French-trimmed prime Scottish lamb racks marinated in garlic-herb oil, accompanied by Chef TKW’s toasted sourdough & Dijon herb crush, steam-dried duck-fat Ayrshire potatoes, raw-turned chateau carrots & courgettes, squeezy honey-mustard pot-toss glaze, concentrated rosemary & redcurrant reduction jus, and 2 cold butter quenelles for the off-heat mirror gloss finish.',
      historyText: 'Classic fine-dining elegance celebrating tender Scottish pasture-fed lamb. Rather than burning fresh herbs in the hot skillet, Chef TKW’s protocol sears the fat cap first to render golden crispness, then brushes with Dijon glaze to adhere the toasted sourdough herb crush before oven roasting for blushing ruby-pink tenderness.',
      technique: 'Pre-seared fat cap rendering, Dijon adhesive glaze, fresh sourdough parsley-thyme herb crush press, oven finish at 190°C for blushing ruby pink, raw-turned chateau veg with squeezy honey-mustard pot-shake finish, red wine pan deglaze with rosemary-redcurrant jus and cold butter swirl.',
      serves: '2 Generous Fine-Dining Servings (2 × 4-Bone Racks)',
      reheatMinutes: '14 Mins Pan Sear & Oven Roast',
      image: '/src/assets/images/luxury_scottish_lamb_feast_1793395946007.jpg',
      unboxingItems: [
        '2 × 4-Bone French-Trimmed Scottish Lamb Racks (Garlic-herb oil marinated, vacuum-sealed)',
        '1 × Tub of Chef TKW’s Sourdough, Parsley, Rosemary & Garlic Herb Crush + Dijon Glaze',
        '1 × 180ml Pouch Concentrated Rosemary & Redcurrant Rich Reduction Jus',
        '2 × Farmhouse Cold Butter Quenelles (For the off-heat glossy pan glaze swirl)',
        '1 × 500g Par-Boiled Ayrshire Potatoes (Steam-dried & basted in high-heat duck fat)',
        '1 × Vacuum Pouch Raw Hand-Turned Chateau Heritage Carrots & Courgettes',
        '1 × 80ml Standalone Squeezy Honey-Mustard & Herb Tossing Glaze Pouch',
        '1 × Fresh Garlic & Herb Sourdough Dinner Loaf'
      ],
      finishingSteps: [
        'Preheat oven to 200°C Fan. Roast duck-fat Ayrshire spuds on a tray for 22–25 mins until blistered golden.',
        'Hard sear lamb racks on fat side for 3–4 mins in a hot skillet until golden. Transfer to plate.',
        'Brush fat cap generously with Dijon mustard; pack the herb crush firmly over the surface.',
        'Roast in oven for 12–14 minutes (core 54°C–56°C for medium-rare). Rest on carving board 6 mins.',
        'Boil raw turned carrots & courgettes 4–5 mins, drain into hot pot off heat, squirt honey-mustard glaze, and shake vigorously.',
        'Deglaze the crusty hot lamb skillet with a splash of red wine (20s). Add 180ml Rosemary & Redcurrant jus; simmer 30s. Remove skillet OFF HEAT, whisk in 2 cold butter quenelles until glossy and mirror-like (monter au beurre).',
        'Carve between cutlet bones and serve alongside glistening chateau veg, spooning the glossy redcurrant butter jus over top.'
      ],
      ingredientsText: 'Prime Scottish Lamb (64%), Cold-Pressed Rapeseed Oil, Fresh Parsley, Rosemary, Thyme, Garlic, Dijon Mustard (MUSTARD), Sourdough Breadcrumbs (WHEAT), Ayrshire Potatoes, Duck Fat, Heritage Carrots, Courgettes, Honey, Redcurrant, Butter (MILK), Lamb Stock, Red Wine (SULPHITES).',
      allergens: ['Mustard', 'Gluten / Wheat', 'Sulphites', 'Milk / Dairy'],
      isVegetarian: false
    },
    {
      id: 'scottish-lamb-stuffed-cannon',
      category: 'feasts',
      badge: '100% Boneless Luxury (£89)',
      badgeColor: 'bg-gradient-to-r from-amber-600 to-emerald-600 text-white font-bold',
      title: 'Luxury Bacon-Wrapped Stuffed Cannon of Scottish Lamb',
      frenchTitle: 'Canon d’Agneau Farci aux Herbes Sauvages & Enrobé de Poitrine Fumée',
      priceDisplay: '£89.00 Feast for 2',
      subtitle: 'The prized boneless loin eye muscle—the most tender cut on the lamb with zero bone, zero gristle, and zero waste. Butterflied, stuffed with wild garlic & rosemary farce, wrapped in dry-cured smoked streaky bacon to self-baste in the oven. Served with duck-fat spuds, turned chateau veg, honey-mustard pot glaze, concentrated rosemary & redcurrant reduction jus, and 2 cold butter quenelles for the glossy pan glaze swirl.',
      historyText: 'Created specifically for discerning diners who adore the sweet succulence of lamb but dislike the awkwardness of cutting around bone handles. The prized boneless loin cannon is butterflied, packed with a fragrant wild herb farce, and rolled tightly in smoked British streaky bacon. The bacon jacket seals the juices and renders fat directly into the lean loin eye.',
      technique: 'Butterflied loin eye, wild mushroom & garlic herb stuffing, smoked streaky bacon wrapping to self-baste lean meat, pan-sear crisping, 14-min oven roast, rested 8 mins, red wine deglaze with rosemary-redcurrant jus and cold butter swirl, carved into pink succulent rounds.',
      serves: '2 Generous Fine-Dining Servings (Whole Stuffed Cannon / 500g+)',
      reheatMinutes: '14 Mins Pan Sear & Oven Roast',
      image: '/src/assets/images/luxury_scottish_lamb_feast_1793395946007.jpg',
      unboxingItems: [
        '1 × Whole Prime Scottish Lamb Loin Cannon (Butterflied, wild herb stuffed, wrapped in smoked streaky bacon, vacuum-sealed)',
        '1 × 180ml Pouch Concentrated Rosemary & Redcurrant Rich Reduction Jus',
        '2 × Farmhouse Cold Butter Quenelles (For the off-heat glossy pan glaze swirl)',
        '1 × 500g Par-Boiled Ayrshire Potatoes (Steam-dried & basted in high-temp duck fat)',
        '1 × Vacuum Pouch Raw Hand-Turned Chateau Heritage Carrots & Courgettes',
        '1 × 80ml Standalone Squeezy Honey-Mustard & Herb Tossing Glaze Pouch',
        '1 × Fresh Garlic & Herb Sourdough Dinner Loaf'
      ],
      finishingSteps: [
        'Preheat oven to 200°C Fan. Roast duck-fat Ayrshire potatoes for 22–25 mins.',
        'Place wrapped lamb cannon seam-side down in a medium-hot pan with a knob of butter. Sear all sides for 4–5 mins until bacon is crisp and caramelized.',
        'Transfer pan or baking tray to oven at 180°C for 14–16 minutes for pink medium-rare.',
        'Rest on warm carving board for 8 minutes (crucial for juices to settle inside the farce).',
        'Deglaze hot searing pan with a splash of red wine (20s). Add 180ml Rosemary & Redcurrant jus; simmer 30s. Take pan OFF HEAT, whisk in 2 knobs of cold butter until emulsified into a mirror glaze (monter au beurre).',
        'Boil raw turned veg 4–5 mins, drain into pot off heat, squirt honey-mustard glaze, and pot-shake into a golden sheen.',
        'Carve cannon on the bias into 1-inch succulent rounds, revealing the herb spiral stuffing, and spoon glossy rosemary & redcurrant butter jus over top.'
      ],
      ingredientsText: 'Prime Scottish Lamb Loin (55%), Smoked Streaky Bacon [Pork, Sea Salt, Smoke], Spinach, Wild Mushrooms, Garlic, Fresh Rosemary, Thyme, Ayrshire Potatoes, Duck Fat, Carrots, Courgettes, Honey, Redcurrant, Butter (MILK), Wholegrain Mustard (MUSTARD), Lamb Stock, Red Wine (SULPHITES), Sourdough (WHEAT).',
      allergens: ['Mustard', 'Gluten / Wheat', 'Sulphites', 'Milk / Dairy'],
      isVegetarian: false
    },
    // 🍗 ALL CHICKEN (SOLD BLAST-FROZEN AT -18°C FOR ZERO TRANSIT RISK)
    {
      id: 'tunnel-boned-roast-showstopper',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Whole 1.8kg+ Tunnel-Boned',
      badgeColor: 'bg-gradient-to-r from-amber-500 to-rose-600 text-stone-950 font-bold',
      title: 'The Tunnel-Boned Roast Showstopper',
      frenchTitle: 'Poulet Fermier Désossé en Ballotine · Treillis de Bacon & Farce aux Champignons',
      priceDisplay: '£79.00 Whole 1.8kg+ Bird',
      subtitle: 'Hand-deboned 1.8kg+ free-range chicken with drumsticks intact. Woven in a glazed smoked bacon lattice and stuffed with Cumberland sausage, wild mushrooms, chopped charred asparagus, pistachios & brandy-soaked apricots. Blast-frozen at -18°C for zero courier risk; includes Maple-Mustard Glaze & Cider Tarragon Jus.',
      historyText: 'A true master-butchery showpiece. The entire ribcage and back carcass are cleanly tunnel-boned out from the cavity while leaving the drumsticks intact and outer skin unbroken. Woven in a hand-latticed smoked bacon jacket, tightly packed with a festive Cumberland sausage, wild mushroom, charred asparagus, pistachio, and brandy-soaked apricot farce, then blast-frozen to -18°C for rock-solid courier safety.',
      technique: 'Traditional French tunnel-boning (carcass removed, drumsticks intact), smoked bacon lattice weave, Cumberland sausage & wild mushroom farce with charred asparagus, pistachios & brandy-soaked apricots, blast-frozen at -18°C, finished with Maple-Mustard Glaze & Cider Tarragon Jus.',
      serves: 'Feeds 6–8 (Whole 1.8kg+ Bird)',
      reheatMinutes: '1h 15–20m (Oven from Thawed)',
      image: '/assets/aistudio/image_5bc03757_c85c3454.jpg',
      hoverImage: '/assets/aistudio/image_b53df40_7d3c9d77.jpg',
      unboxingItems: [
        '1 × Whole 1.8kg+ Hand-Deboned Free-Range Chicken (Drumsticks intact, smoked bacon lattice weave, stuffed with Cumberland sausage, wild mushrooms, charred asparagus, pistachios & brandy-soaked apricots — blast-frozen at -18°C)',
        '1 × Jar of Chef TKW’s Maple-Mustard Finishing Glaze',
        '1 × Pouch of Concentrated Cider & Tarragon Jus',
        '1 × Heavy Silk Cardstock Cooking & Carving Guide (Oven from Thawed · Rest 25–30 mins)',
        'Woolcool 48h Sub-Zero Thermal Box & Ice Gel Packs'
      ],
      finishingSteps: [
        'Preparation (36 hrs Prior): Thaw completely in the fridge on a tray for 24–36 hours. Remove from packaging and rest at room temperature for 45 minutes before roasting.',
        'The Roast (Fan Oven): Preheat to 190°C (210°C conventional / Gas Mark 6). Place on a wire rack over a snug tin, lightly oil skin/bacon and season with pepper. Cover loosely with foil (tent) and roast for 45 minutes.',
        'Remove foil, baste, and roast uncovered for 20 minutes.',
        'Brush Maple-Mustard Glaze generously over bacon/drum. Roast for 10–15 minutes until deep mahogany and crisp. Ensure core stuffing temp hits 74°C (roughly 1hr 15–20m total cook time from thawed).',
        'Resting & Carving: Transfer to a warm board, tent loosely, and rest for 25–30 minutes. Gently warm the Cider & Tarragon Jus while the chicken rests.',
        'Snip twine, twist off drumsticks, then carve straight down the boneless breast in 2cm pinwheel slices and pour warm Cider & Tarragon Jus over the platter.'
      ],
      ingredientsText: 'Free-Range British Chicken (1.8kg+), Smoked Bacon Lattice [Pork, Sea Salt], Cumberland Sausage [Pork, Herbs, Spices, Wheat Rusk (GLUTEN/WHEAT)], Wild Mushrooms, Charred Asparagus, Pistachios (NUTS), Brandy-Soaked Apricots (SULPHITES), Maple Syrup, Mustard (MUSTARD), Cider (SULPHITES), Fresh Tarragon, Black Pepper. Storage: Keep frozen at -18°C. Once thawed, keep refrigerated (<5°C) and cook within 24 hours.',
      allergens: ['Nuts (Pistachios)', 'Mustard', 'Sulphites', 'Gluten (Wheat)'],
      isVegetarian: false
    },
    {
      id: 'supreme-luxury-chicken',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · £79.50 Double Box',
      badgeColor: 'bg-gradient-to-r from-cyan-400 to-amber-500 text-stone-950 font-bold',
      title: 'The Supreme Luxury Bundle (£79.50 Double Box)',
      frenchTitle: 'Suprêmes de Poulet Rôtis Bardés de Pancetta & Duxelles de Champignons',
      priceDisplay: '£79.50 Double Box',
      subtitle: 'Two bone-in, skin-on chicken supremes, brined 12 hours, stuffed with wild mushroom duxelles, wrapped in pancetta, vacuum-sealed and immediately blast-frozen to -18°C for guaranteed food safety and zero shipping risk. Shipped in sub-zero thermal boxes with hand-turned veg, glazed new potatoes, rich red wine reduction, and 4 luxury filled cupcakes.',
      historyText: 'The zenith of British banquet gastronomy. Two bone-in skin-on supremes brined in aromatics for 12 hours, stuffed with wild foraged mushroom duxelles, wrapped in Italian pancetta, and cryovac vacuum-sealed before being immediately blast-frozen to -18°C. This completely locks in freshness and moisture while eliminating any bacterial or temperature risk during shipping.',
      technique: '12-hour saline brine, mushroom duxelles reduction, bone-in pancetta casing, cryovac vacuum-sealed and immediately blast-frozen to -18°C for absolute courier safety. 72-hour roasted bone and red wine reduction.',
      serves: 'Feeds 2–4 Fine-Dining Guests',
      reheatMinutes: '24 Mins (Oven from Thawed)',
      image: '/images/supreme_chicken_vacuum_sealed_1793030952412.jpg',
      hoverImage: '/images/supreme_luxury_chicken_bundle_1793029882758.jpg',
      unboxingItems: [
        '2 × 320g Bone-in Skin-on Pancetta-Wrapped Chicken Supremes (Stuffed with wild mushroom duxelles, vacuum-sealed & blast-frozen at -18°C for 100% food safety)',
        '1 × 180ml Glass Pot of Rich Red Wine, Rosemary & Roasted Garlic Reduction Jus',
        '1 × 500g Vacuum Pouch of Glazed Baby New Potatoes in Thyme Butter',
        '1 × Vacuum Pouch of Hand-Turned Heritage Rainbow Carrots & Baby Leeks',
        '1 × Presentation Box of 4 Luxury Filled Cupcakes (Lava Ganache, Caramel, Lemon, Raspberry)',
        'Woolcool 48h Chilled Wool Insulation & dual Sub-Zero ice gel packs'
      ],
      finishingSteps: [
        'Thaw chicken supremes in refrigerator overnight (or cook from chilled). Preheat oven to 190°C (Fan 170°C). Roast for 24–26 minutes until pancetta is deep golden crisp and internal core reaches 75°C. Rest 5 mins.',
        'Roast glazed baby new potatoes and turned carrots on tray alongside chicken for 18 minutes.',
        'Gently warm the red wine reduction in a small pan for 3 minutes until bubbling and glossy.',
        'Carve supremes on the bias, spoon reduction around plate, and finish with the 4 luxury filled cupcakes.'
      ],
      ingredientsText: 'Prime British Chicken Breast (55%), Italian Pancetta [Pork, Salt, Spices], Wild Mushrooms (Chanterelle, Porcini, Chestnut), Shallots, Butter (MILK), Red Wine (SULPHITES), Baby Potatoes, Heritage Carrots, Thyme, Garlic, Sea Salt, Pepper. Cupcake box contains MILK, EGGS, GLUTEN/WHEAT, SOYA.',
      allergens: ['Milk / Dairy', 'Sulphites', 'Gluten / Wheat', 'Eggs', 'Soya'],
      isVegetarian: false
    },
    {
      id: 'rustic-bistro-chicken',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Zero Shipping Risk',
      badgeColor: 'bg-cyan-800 text-white font-bold',
      title: 'The Rustic Bistro Kit (£45)',
      frenchTitle: 'Cuisses et Pilons Farcis aux Herbes Enveloppés de Pancetta',
      priceDisplay: '£45.00 Bistro Kit',
      subtitle: 'Two stuffed bone-in thighs and two drumsticks, wrapped in crisp smoked Italian pancetta and stuffed with wild herbs, vacuum-sealed and blast-frozen at -18°C for absolute kitchen hygiene and zero courier transit risk.',
      historyText: 'Rooted in timeless Parisian bistro economics. While the supremes are reserved for the luxury bundle, the high-collagen dark meat thighs and drumsticks from the exact same bird are herb-stuffed and wrapped in thin ribbons of smoked Italian pancetta. Blast-frozen to -18°C immediately post-prep to guarantee complete cold-chain stability.',
      technique: 'Pancetta-wrapped dark-meat self-basting: rendering cured pork fat keeps dark meat juicy. Vacuum-sealed and blast-frozen to -18°C for complete shipping stability.',
      serves: 'Generously serves 2 large bistro appetites',
      reheatMinutes: '22 Mins (Air Fry / Oven from Thawed)',
      image: '/images/rustic_bistro_pancetta_chicken_1793031635688.jpg',
      hoverImage: '/images/rustic_bistro_chicken_kit_1793029900243.jpg',
      unboxingItems: [
        '2 × Herb & Garlic Stuffed Bone-in Chicken Thighs (Wrapped in crisp Italian pancetta, vacuum-sealed & blast-frozen at -18°C)',
        '2 × Herb-Seasoned Bone-in Drumsticks (Wrapped in crisp Italian pancetta, vacuum-sealed & blast-frozen at -18°C)',
        '1 × 180ml Glass Jar of Rustic Pan Gravy & Roasted Garlic Reduction',
        '1 × 450g Pack of Buttered & Parsleyed New Potatoes',
        '1 × Bag of Artisanal Par-Baked Sourdough Dinner Rolls (4 rolls)'
      ],
      finishingSteps: [
        'Thaw chicken in refrigerator overnight. Air fry or oven-bake pancetta-wrapped thighs and drumsticks at 190°C for 20–22 minutes until pancetta is deep golden crisp and internal core reaches 75°C.',
        'Roast potatoes in the tray alongside chicken to catch the savory pancetta drippings.',
        'Warm rustic pan gravy in a saucepan for 4 minutes until steaming.',
        'Warm crusty sourdough rolls for 4 minutes. Plate chicken over potatoes and drown in savory pan gravy.'
      ],
      ingredientsText: 'British Chicken Dark Meat (Thighs & Drumsticks 58%), Smoked Italian Pancetta [Pork, Salt, Spices] (14%), Butter (MILK), Garlic, Fresh Herbs (Rosemary, Thyme, Sage), Potatoes, Chicken Stock, Plain Flour (WHEAT), Onions, Sea Salt, Black Pepper.',
      allergens: ['Milk / Dairy', 'Gluten / Wheat'],
      isVegetarian: false
    },
    {
      id: 'balmoral-chicken-showpiece',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Scottish Centrepiece',
      badgeColor: 'bg-rose-800 text-white font-bold',
      title: 'Haggis & Bacon Balmoral Showpiece',
      frenchTitle: 'Poulet Balmoral au Haggis d\'Écosse & Sauce au Whisky',
      priceDisplay: '£36.00 Solo · £62.00 Sharing',
      subtitle: 'Buttermilk-brined chicken breast filled with peppery haggis, wrapped in smoky bacon, vacuum-sealed and blast-frozen at -18°C for zero shipping risk. A Scottish banquet centrepiece with whisky sauce.',
      historyText: 'The undisputed royalty of Scottish banquet dining. Succulent British chicken breasts pocket-stuffed with spiced peppery haggis, wrapped tightly in smoked streaky Ayrshire bacon, vacuum-sealed and blast-frozen at -18°C to ensure 100% safe courier delivery nationwide without risk.',
      technique: 'Buttermilk enzyme tenderization bath, steam-tight bacon wrapping sealing in haggis moisture, cryovac vacuum-sealed and blast-frozen at -18°C, flambéed Scotch whisky and double cream reduction.',
      serves: 'Solo (2 Breasts) · Sharing (4 Breasts)',
      reheatMinutes: '22 Mins (Oven from Thawed)',
      image: '/images/balmoral_chicken_feast_1791387625926.jpg',
      unboxingItems: [
        '2 or 4 × Bacon-Wrapped Stuffed Chicken Breasts (Filled with traditional peppery haggis, vacuum-sealed & blast-frozen at -18°C)',
        '1 × 150ml Glass Jar of Velvety Single-Malt Scotch Whisky Cream Sauce',
        '1 × 450g Pack of Crushed Heritage Neeps & Buttered Tatties Gratin',
        '1 × 15ml Scotch Heather Honey Finishing Pipette'
      ],
      finishingSteps: [
        'Thaw overnight in refrigerator. Bake bacon-wrapped Balmoral chicken at 190°C for 22 minutes until bacon sizzles crisp and haggis core reaches 75°C.',
        'Heat neeps and tatties gratin in oven alongside chicken for 15 minutes.',
        'Warm whisky cream sauce in a pot over low flame for 3 minutes.',
        'Carve breast into thick diagonal medallions, reveal the peppery haggis spiral, and blanket in warm whisky cream.'
      ],
      ingredientsText: 'British Chicken Breast (55%), Traditional Scottish Haggis [Lamb, Beef, OATS, Onions, Spices], Smoked Streaky Bacon [Pork, Salt], Double Cream (MILK), Scotch Whisky (SULPHITES), Swede (Neeps), Potatoes (Tatties), Butter (MILK), Salt, Pepper.',
      allergens: ['Gluten / Oats', 'Milk / Dairy', 'Sulphites'],
      isVegetarian: false
    },
    {
      id: 'chicken-fillet',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Gastropub Crunch',
      badgeColor: 'bg-emerald-800 text-white font-bold',
      title: 'Original Crunch & Glaze Boneless Chicken Fillet Feast Box',
      frenchTitle: 'Suprêmes Désossés Croustillants au Babeurre & Doubles Glaçages',
      priceDisplay: '£38.00 Feast Box (Serves 2)',
      subtitle: '24-hour buttermilk-brined whole boneless breast fillets (500g), vacuum-sealed and blast-frozen at -18°C for guaranteed freshness and zero transit risk. Includes dipping hot honey mustard glaze, sweet chilli roasted garlic glaze, seasoned Maris Piper wedges & artisan bakery rolls.',
      historyText: 'The original crowd favorite! Engineered for food lovers seeking restaurant crunch at home with whole boneless breast fillets. Brined in whole buttermilk and aromatic herbs for 24 hours, cryovac sealed and blast-frozen at -18°C to ensure zero temperature abuse during courier shipping.',
      technique: '24-hour buttermilk brine breaking down protein fibers, blast-frozen at -18°C, coated in high-shatter seasoned crumb, finished with dual chef glazes.',
      serves: 'Generously serves 2 large dinner appetites',
      reheatMinutes: '16 Mins (Air Fry / Oven from Thawed)',
      image: '/images/crunch_glaze_chicken_1791387613581.jpg',
      unboxingItems: [
        '2 × 250g Buttermilk-Brined Prime Boneless Chicken Breast Fillets (Vacuum-sealed & blast-frozen at -18°C)',
        '1 × 120ml Dripping Hot Honey, Mustard & Coriander Glaze pot',
        '1 × 120ml Sweet Chilli, Roasted Garlic & Lime Glaze pot',
        '1 × 400g Seasoned British Maris Piper Potato Wedges',
        '2 × Artisan Bakery Crust Rolls'
      ],
      finishingSteps: [
        'Thaw fillets in refrigerator overnight. Air fry chicken fillets at 180°C for 16–18 minutes until deep golden and shatter-crisp (core reaches 75°C).',
        'Bake potato wedges on tray alongside chicken.',
        'Slice chicken into thick medallions; drizzle Hot Honey glaze over chicken and use Garlic-Lime glaze as dipping sauce.'
      ],
      ingredientsText: 'Prime British Chicken Breast (65%), Buttermilk (MILK), Flour (WHEAT), Honey, Mustard (MUSTARD), Garlic, Lime, Chili, Seasoned Potato Wedges, Artisan Rolls (WHEAT).',
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Mustard'],
      isVegetarian: false
    },
    {
      id: 'buttermilk-chicken-fingers',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Chef Signature Crunch',
      badgeColor: 'bg-teal-800 text-white font-bold',
      title: '24-Hour Buttermilk Crispy Chicken Fingers (10-Finger Feast)',
      frenchTitle: 'Aiguillettes Croustillantes au Babeurre & Double Glaçage',
      priceDisplay: '£28.50 (Add-On · £45 Min. Basket)',
      subtitle: '10 jumbo prime British chicken fingers 24-hour brined in whole buttermilk, vacuum-sealed and blast-frozen at -18°C for 100% shipping safety. Chef TKW’s seasoned shatter dredge shaker bag, dual dipping glazes (Hot Honey Mustard & Sweet Chilli Garlic Lime), seasoned wedges & bakery crust rolls.',
      historyText: 'Engineered for food lovers seeking ultimate restaurant crunch at home with zero bones and zero mess. We take 10 thick British chicken tenderloins, brine them in real whole buttermilk, sea salt and herbs for 24 hours, vacuum seal and blast freeze them at -18°C to guarantee absolute kitchen hygiene and zero shipping spoilage.',
      technique: '24-hour lactic acid enzyme buttermilk brine tenderization, vacuum-sealed & blast-frozen to -18°C, separate high-shatter seasoned shake-and-bake dredge, finished with scratch glazes.',
      serves: 'Generously feeds 2 large appetites (10 Jumbo Fingers)',
      reheatMinutes: '12 Mins (Air Fry from Thawed) / 16 Mins (Oven)',
      image: '/images/buttermilk_chicken_fingers_1793031614747.jpg',
      unboxingItems: [
        '10 × Jumbo Prime British Chicken Breast Fingers (24h buttermilk-brined in cryovac pouch, blast-frozen at -18°C)',
        '1 × 200g Kraft Bag of Chef TKW’s Signature Seasoned Dredge (Smoked paprika, garlic, onion, pepper & flour blend)',
        '1 × 120ml Pot of Dripping Hot Honey, English Mustard & Fresh Coriander Glaze',
        '1 × 120ml Pot of Sweet Chilli, Roasted Garlic & Fresh Lime Glaze',
        '1 × 450g Pack of Seasoned British Maris Piper Skin-On Potato Wedges',
        '2 × Crusty Artisan Bakery Dinner Rolls'
      ],
      finishingSteps: [
        'Thaw in refrigerator. Empty the seasoned dredge into a bowl or toss fingers directly in the bag until generously coated in shaggy ridges.',
        'Air fry at 190°C for 12–14 minutes (or bake at 200°C Fan for 16 minutes) until shatter-crisp and deep golden (core reaches 75°C).',
        'Bake seasoned potato wedges alongside fingers for 15 minutes.',
        'Plate 10 hot crispy fingers over wedges; dunk into Hot Honey Mustard and Sweet Chilli Garlic Lime glazes.'
      ],
      ingredientsText: 'Prime British Chicken Breast Tenderloins (60%), Whole Buttermilk (MILK), Wheat Flour (WHEAT), Cornstarch, Honey, Wholegrain Mustard (MUSTARD), Sweet Chilli, Roasted Garlic, Lime Juice, Smoked Paprika, Sea Salt, Black Pepper, Maris Piper Potatoes, Artisan Rolls (WHEAT).',
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Mustard'],
      isVegetarian: false
    },

    // 🍲 MIDDLE OF WEBPAGE: ALL SOUPS
    {
      id: 'ayrshire-leek-potato',
      category: 'soups',
      badge: 'Hero Pilot Box',
      badgeColor: 'bg-amber-500 text-stone-950',
      title: 'Ayrshire Leek & Potato Gourmet Velouté Kit',
      frenchTitle: 'Velouté aux Poireaux et Pommes de Terre d\'Ayrshire',
      priceDisplay: '£29.50 Kit (Serves 2–4)',
      subtitle: 'Slow-simmered earthy Ayrshire potatoes, tender braised garden leeks, velvety stock, par-baked sourdough boule, cultured farm butter & smoked oak pipette.',
      historyText: 'This rustic Scottish harvest staple was elevated into fine-dining gastronomy celebrating western Scotland’s prized earthy Ayrshire new potatoes. Low and slow cooking allows sweet leek aromas to marry with creamy potato starch without reliance on artificial thickeners.',
      technique: 'Kinetic starch extraction: slow-temperature simmer unlocks the natural creaminess of Ayrshire potatoes for an unctuous coat-your-spoon texture.',
      serves: 'Generously serves 2–4',
      reheatMinutes: '8 Mins',
      image: '/images/ayrshire_leek_potato_kit_1791568475922.jpg',
      unboxingItems: [
        '2 × 750ml Ayrshire Leek & Potato Velouté (Blast-chilled pouches, 1.5L total)',
        '1 × 550g Bake-at-Home Artisan Sourdough Boule (Bakery sleeve)',
        '1 × 90g Amber Apothecary Glass Jar of Estate Cultured Farm Butter with Chives',
        '1 × 15ml Smoked Oak Finishing Oil Injector Pipette (Sterile glass vial)'
      ],
      finishingSteps: [
        'Preheat oven to 200°C (180°C fan). Mist sourdough boule with cold water and bake 10 mins until crust crackles.',
        'Pour velouté into a heavy saucepan over medium heat; bring to gentle simmer for 6–8 minutes (do not hard boil).',
        'Ladle into warm bowls. Float cultured farm butter in centre, squeeze smoked oak finishing oil from pipette, and enjoy with hot sliced sourdough.'
      ],
      ingredientsText: 'Ayrshire New Potatoes (40%), Garden Leeks (25%), Water, Vegetable Stock, Onions, Double Cream (MILK), Butter (MILK), White Wine (SULPHITES), Sea Salt, White Pepper, Fresh Chives.',
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Sulphites'],
      isVegetarian: true
    },
    {
      id: 'creme-de-barry',
      category: 'soups',
      badge: 'Royal Formula',
      badgeColor: 'bg-amber-400 text-stone-950',
      title: 'Crème de Barry: A Royal Formula (Cauliflower Velouté)',
      frenchTitle: 'La Reine des Potages — Versailles Winter Garden Classic',
      priceDisplay: '£35.50 Kit (Serves 2–4)',
      subtitle: 'Versailles royal cauliflower formula gently simmered in rich white-velvet stock, double-sieved, golden brioche croutons & cold-infused white truffle extract pipette.',
      historyText: 'Originally crafted in the grand kitchens of Versailles for Madame du Barry, the favorite of King Louis XV, to celebrate winter cauliflower. We simmer gently—never boiled—to preserve delicate sweetness, followed by double-sieving for silkiness.',
      technique: 'Double-sieved cauliflower purée emulsion folded into rich vegetable velouté with double cream and white wine deglaze.',
      serves: 'Serves 2 generous feast bowls',
      reheatMinutes: '7 Mins',
      image: '/images/creme_de_barry_kit_1791568492169.jpg',
      unboxingItems: [
        '2 × 500ml White Velvet Cauliflower Velouté pouches (Cryovac chilled)',
        '1 × Tub of Signature Crispy Seasoned Golden Croutons (80g)',
        '1 × 10g Hand-Piped Garlic & Parsley Butter Rosette',
        '1 × 15ml Cold-Infused White Truffle Extract Injector Pipette'
      ],
      finishingSteps: [
        'Gently heat the velouté in a saucepan for 6–7 minutes until steaming hot (75°C).',
        'Ladle into wide-rim soup bowls and float the garlic-parsley butter rosette in the center.',
        'Scatter crunchy golden croutons around the edge and drizzle white truffle oil from the pipette immediately before dining.'
      ],
      ingredientsText: 'Cauliflower (45%), Water, Milk (MILK), Double Cream (MILK), Onions, Butter (MILK), White Wine (SULPHITES), Vegetable Stock, Sea Salt, White Pepper, Fresh Chives.',
      allergens: ['Milk / Dairy', 'Sulphites'],
      isVegetarian: true
    },
    {
      id: 'french-onion',
      category: 'soups',
      badge: 'Versailles Classic',
      badgeColor: 'bg-amber-600 text-white',
      title: 'The Classical French Onion Soup (Soupe à l\'Oignon Gratinée)',
      frenchTitle: 'Soupe à l\'Oignon Gratinée au Gruyère Cave-Aged',
      priceDisplay: '£32.50 Kit (Serves 2)',
      subtitle: '60-minute slow Maillard caramelized sweet onions, 48-hour beef bone marrow broth, dry white wine deglaze, aged Gruyère sourdough croutes & fresh thyme-sherry pipette.',
      historyText: 'Born in the midnight kitchens of Versailles when King Louis XV, gripped by late-night hunger at his hunting lodge, found only onions, butter, and champagne. Sliced sweet onions melted down over low flame for an hour unlock profound Maillard caramelization.',
      technique: 'Meticulous 60-minute slow caramelization triggering precise Maillard reactions, deglazed with dry white wine and rich beef bone marrow reduction.',
      serves: 'Serves 2 pub-caliber portions',
      reheatMinutes: '8 Mins',
      image: '/images/french_onion_mealkit_1791568510543.jpg',
      unboxingItems: [
        '2 × 500ml 48-Hour Bone Marrow French Onion Broth pouches',
        '2 × Thick Sourdough Croutes loaded with Aged Cave Gruyère',
        '1 × Chilled Tub of Extra Shredded Gruyère AOC for melting (80g)',
        '1 × 15ml Cold-Pressed Fresh Thyme & Sherry Pipette'
      ],
      finishingSteps: [
        'Warm the French onion broth in a pot over medium flame for 7 minutes until piping hot.',
        'Place sourdough croutes into oven-safe bowls, top with extra shredded Gruyère, and grill under oven broiler for 3 minutes until bubbling golden.',
        'Squeeze the thyme-sherry pipette over the molten cheese and serve immediately.'
      ],
      ingredientsText: 'Beef Stock (52%) [Beef Bones, Water, Onions, Carrots, Leeks, Parsley, Garlic], Yellow Onions (38%), Dry White Wine (SULPHITES), Unsalted Butter (MILK), Olive Oil, Plain Flour (WHEAT), Garlic, Fresh Thyme, Bay Leaf, Sea Salt, Black Pepper.',
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Sulphites'],
      isVegetarian: false
    },

    // 🧁 BOTTOM OF WEBPAGE: CUPCAKES
    {
      id: 'cupcakes',
      category: 'bakery',
      badge: 'Sweet Finish Patisserie',
      badgeColor: 'bg-rose-500 text-white font-bold',
      title: 'Signature Artisan Sweet Cupcakes (4-Pack / 6-Pack)',
      priceDisplay: '£18.00 (4-Pk) · £24.00 (6-Pk)',
      subtitle: 'Handcrafted moist vanilla, chocolate and caramel sponges filled with house fruit preserves and molten centers, crowned with constellation-piped Italian meringue buttercream.',
      historyText: 'The sweet finale of the TKW Gourmet Food Labs dining experience. Handcrafted micro-batch sponges paired with featherlight Italian buttercream and artisan fruit & ganache centers.',
      technique: 'Precision creaming method with Madagascar bourbon vanilla extract, Belgian dark cocoa, and hand-whipped Italian meringue buttercream.',
      serves: '4 or 6 decadent bakery servings',
      reheatMinutes: 'Ready to Eat (Room Temp)',
      image: SIGNATURE_CUPCAKES[selectedCupcakeIndex].image,
      unboxingItems: [
        '4 or 6 Artisan Sponges (Belgian Chocolate Lava, Salted Caramel, Lemon Meringue, Wild Raspberry, Pecan Coconut)',
        'Protected individual dome bakery transit box',
        'Chef tasting and storage guide'
      ],
      finishingSteps: [
        'Remove from chilled box 30 minutes before dining to allow buttercream and molten centers to soften to velvety room temperature.',
        'Serve with fresh espresso or after-dinner digestif.'
      ],
      ingredientsText: 'Sugar, Butter (MILK), Flour (WHEAT), Eggs (EGG), Belgian Dark Chocolate (SOYA), Raspberry Preserve, Salted Caramel, Lemon Curd, Pecans (TREE NUTS), Desiccated Coconut, Vanilla Extract.',
      allergens: ['Eggs', 'Milk / Dairy', 'Gluten / Wheat', 'Soya', 'Tree Nuts (Pecan)'],
      isVegetarian: true
    }
  ];

  const feastProducts = SHOWROOM_PRODUCTS.filter(p => p.category === 'feasts');
  const chickenProducts = SHOWROOM_PRODUCTS.filter(p => p.category === 'chicken' || p.category === 'feasts');
  const soupProducts = SHOWROOM_PRODUCTS.filter(p => p.category === 'soups');
  const filteredProducts = SHOWROOM_PRODUCTS.filter(p => {
    if (selectedFilter === 'feasts') return p.category === 'feasts';
    if (selectedFilter === 'chicken') return p.category === 'chicken' || p.category === 'feasts';
    if (selectedFilter === 'soups') return p.category === 'soups';
    if (selectedFilter === 'cupcakes') return p.id === 'cupcakes';
    return true;
  });

  const COLLAGE_SHOWCASE = [
    {
      id: 'cote-de-boeuf',
      label: 'Scottish Côte de Boeuf',
      price: '£110.00',
      href: '#scottish-steak-feast',
      image: coteDeBoeufImg,
      alt: '2-inch thick Auchnasaul Scottish Côte de Boeuf bone-in rib steak'
    },
    {
      id: 'tunnel-roast',
      label: 'Tunnel-Boned Roast',
      price: '£79.00',
      href: '#chicken-collection',
      image: '/assets/aistudio/image_5bc03757_c85c3454.jpg',
      alt: 'Hand-deboned Tunnel-Boned Roast Chicken with smoked bacon lattice and cider tarragon jus'
    },
    {
      id: 'highland-lamb',
      label: 'Highland Lamb',
      price: '£79–£105',
      href: '#scottish-lamb-feast',
      image: lambFeastImg,
      alt: 'French-trimmed Scottish lamb racks and stuffed cannon with rosemary redcurrant jus'
    },
    {
      id: 'french-soups',
      label: 'Artisan French Soups',
      price: '£29.50+',
      href: '#soup-collection',
      image: '/images/french_onion_mealkit_1791568510543.jpg',
      alt: 'Classical French Onion Soup with melted Gruyere sourdough croute'
    },
    {
      id: 'lava-patisserie',
      label: 'Lava Patisserie',
      price: '£18.00+',
      href: '#cupcake-showroom-strip',
      image: '/images/chocolate_lava_cupcakes_1791641725142.jpg',
      alt: 'Belgian Triple Chocolate Lava Ganache filled artisan cupcakes'
    }
  ];

  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen">
      {/* Editorial Multi-Dish Blended Collage Hero */}
      <section
        onMouseEnter={() => setIsCollagePaused(true)}
        onMouseLeave={() => setIsCollagePaused(false)}
        className="relative overflow-hidden border-b border-stone-800 bg-stone-950 min-h-[540px] lg:min-h-[600px] flex flex-col justify-between"
      >
        {/* Background Vivid Multi-Photo Blended Collage */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          {/* Desktop: Positioned on right 66% so dishes shine at full brightness */}
          <div className="absolute inset-y-0 left-0 right-0 lg:left-[34%] grid grid-cols-12 grid-rows-6 gap-0">
            {/* Primary Cross-Fading Centerpiece Slide */}
            <div className="col-span-12 lg:col-span-8 row-span-6 relative overflow-hidden">
              {COLLAGE_SHOWCASE.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover object-center brightness-105 contrast-105 transition-opacity duration-1000 ${
                    activeCollageDish === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              {/* Soft edge feathering only — preserves full dish brightness in center */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-stone-950 via-stone-950/55 to-transparent" />
              <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-stone-950/80 to-transparent" />
              <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/35" />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-stone-950 to-transparent" />
            </div>

            {/* Right-Flank Vivid Blended Dish Mosaic */}
            <div className="hidden lg:grid lg:col-span-4 row-span-6 grid-rows-3 gap-0 overflow-hidden">
              {/* Upper: Tunnel-Boned Roast Showstopper */}
              <div className="relative overflow-hidden">
                <img
                  src="/assets/aistudio/image_5bc03757_c85c3454.jpg"
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover brightness-105 transition-opacity duration-500 ${
                    activeCollageDish === 1 ? 'opacity-100' : 'opacity-85'
                  }`}
                />
                <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-stone-950/75 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-stone-950/85 to-transparent" />
              </div>

              {/* Middle: Highland Lamb */}
              <div className="relative overflow-hidden">
                <img
                  src={lambFeastImg}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover brightness-105 transition-opacity duration-500 ${
                    activeCollageDish === 2 ? 'opacity-100' : 'opacity-85'
                  }`}
                />
                <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-stone-950/75 to-transparent" />
                <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-stone-950/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-stone-950/85 to-transparent" />
              </div>

              {/* Lower: French Onion Soup + Chocolate Lava Cupcakes */}
              <div className="grid grid-cols-2 gap-0 relative overflow-hidden">
                <div className="relative overflow-hidden">
                  <img
                    src="/images/french_onion_mealkit_1791568510543.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover brightness-105 transition-opacity duration-500 ${
                      activeCollageDish === 3 ? 'opacity-100' : 'opacity-85'
                    }`}
                  />
                  <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-stone-950/70 to-transparent" />
                  <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-stone-950/60 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-stone-950/80 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-stone-950 to-transparent" />
                </div>
                <div className="relative overflow-hidden">
                  <img
                    src="/images/chocolate_lava_cupcakes_1791641725142.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover brightness-105 transition-opacity duration-500 ${
                      activeCollageDish === 4 ? 'opacity-100' : 'opacity-90'
                    }`}
                  />
                  <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-stone-950/60 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-stone-950/80 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-stone-950 to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* Left-Side Text Readability Backdrop (only blends across left side, leaves dishes bright) */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-stone-950 from-65% via-stone-950/85 to-transparent" />
        </div>

        {/* Hero Typography & Primary Actions */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
          <div className="max-w-lg space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-medium text-amber-300 tracking-wide">
              <span>Chef TKW</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span>41 Years Fine Dining</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-300">UK 48h Cold-Chain</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-stone-50 leading-[1.06] text-balance">
              Finest Farm Feasts,{' '}
              <span className="text-amber-400 italic block">Crafted for Your Table.</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-md font-sans">
              Auchnasaul Côte de Boeuf, tunnel-boned bacon-lattice roasts, Highland lamb, French veloutés, and molten patisserie—vacuum-sealed and shipped chilled nationwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#luxury-dinner-party"
                onClick={() => kitchenAudio.playTimerBell()}
                className="rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-sans font-semibold px-6 py-3 text-xs sm:text-sm transition-colors shadow-lg flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Explore the Menu</span>
                <ChevronRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onOpenAbout();
                }}
                className="rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-950/80 backdrop-blur-sm text-stone-200 hover:text-amber-300 font-sans font-medium px-5 py-3 text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                About Chef TKW
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Blended Gallery Switcher & Clean Course Links */}
        <div className="relative z-10 border-t border-stone-800/80 bg-stone-950/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Interactive Dish Spotlight Switcher */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {COLLAGE_SHOWCASE.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveCollageDish(idx)}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveCollageDish(idx);
                    const el = document.querySelector(item.href);
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`group flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-left transition-colors cursor-pointer shrink-0 whitespace-nowrap border ${
                    activeCollageDish === idx
                      ? 'border-amber-500/60 bg-stone-900 text-amber-300'
                      : 'border-stone-800/80 bg-stone-950/60 text-stone-300 hover:border-stone-700 hover:text-stone-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 rounded-md object-cover shrink-0"
                  />
                  <span className="text-xs font-sans font-medium">{item.label}</span>
                  <span className="text-[11px] font-sans text-stone-400 tabular-nums">{item.price}</span>
                </button>
              ))}
            </div>

            {/* Direct Quick Text Links */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-stone-400 shrink-0">
              <a
                href="#luxury-dinner-party"
                onClick={() => kitchenAudio.playStepComplete()}
                className="hover:text-amber-300 transition-colors whitespace-nowrap"
              >
                Plan A (£325)
              </a>
              <span aria-hidden="true" className="text-stone-700">/</span>
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onOpenPreOrder();
                }}
                className="text-amber-400 hover:text-amber-300 font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                25-Order Validation Poll
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PLAN A: THE LUXURY DINNER PARTY FOR 6 (£325) */}
      <section id="luxury-dinner-party" className="py-12 border-b border-stone-800 bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LuxuryDinnerPartySection
            onPreOrder={() => onOpenPreOrder()}
            wouldBuyCount={getVoteDisplay('plan-a-luxury-dinner-party').yesCount}
            userVote={getVoteDisplay('plan-a-luxury-dinner-party').userVote}
            onVoteWouldBuy={() => handleVoteYes('plan-a-luxury-dinner-party', 'Plan A: The Luxury Dinner Party for 6 (£325)')}
          />
        </div>
      </section>

      {/* THE SCOTTISH CÔTE DE BOEUF MASTERCLASS FOR TWO (£110.00) */}
      <section id="scottish-steak-feast" className="py-12 border-b border-stone-800 bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScottishSteakFeastSection
            isChefMode={isChefMode}
            onPreOrder={() => onOpenPreOrder()}
            wouldBuyCount={getVoteDisplay('scottish-cote-de-boeuf').yesCount}
            userVote={getVoteDisplay('scottish-cote-de-boeuf').userVote}
            onVoteWouldBuy={() => handleVoteYes('scottish-cote-de-boeuf', 'The Chef’s Table Box: Lochgoilhead Scottish Côte de Boeuf Masterclass for Two')}
          />
        </div>
      </section>

      {/* THE SCOTTISH LAMB SHOWPIECE FEAST (£79.00 - £105.00) */}
      <section id="scottish-lamb-feast" className="py-12 border-b border-stone-800 bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScottishLambFeastSection
            onPreOrder={() => onOpenPreOrder()}
            wouldBuyCount={getVoteDisplay('scottish-lamb-feast').yesCount}
            userVote={getVoteDisplay('scottish-lamb-feast').userVote}
            onVoteWouldBuy={() => handleVoteYes('scottish-lamb-feast', 'Scottish Lamb Showpiece Feast (£79–£105)')}
          />
        </div>
      </section>

      {/* TOP OF WEBPAGE SECTION: ALL CHICKEN FEASTS & BISTRO KITS */}
      <section id="chicken-collection" className="py-16 sm:py-24 border-b border-stone-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-stone-800 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-medium uppercase tracking-widest text-amber-400">
                <Flame className="h-3.5 w-3.5" />
                <span>Zero-Waste Whole Bird Brigade</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-cyan-300 normal-case tracking-normal">
                  Blast-Frozen (-18°C) for Zero Courier Risk
                </span>
              </div>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-stone-100">
                Gourmet Chicken Feasts &amp; Showpieces
              </h2>
              <p className="mt-1.5 text-sm text-stone-300 max-w-2xl font-sans leading-relaxed">
                Chef-prepared, cryovac vacuum-sealed, and immediately blast-frozen to -18°C to eliminate transit risk nationwide. From our £79 Tunnel-Boned Roast Showstopper and £79.50 Supreme Double Box to rustic bistro cuts.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 bg-stone-900 p-1 rounded-xl border border-stone-800 text-xs font-sans shrink-0">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedFilter('all');
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedFilter === 'all' ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-300 hover:text-white'
                }`}
              >
                All ({SHOWROOM_PRODUCTS.length})
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedFilter('feasts');
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedFilter === 'feasts' ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-300 hover:text-white'
                }`}
              >
                Steak &amp; Lamb ({feastProducts.length})
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedFilter('chicken');
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedFilter === 'chicken' ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-300 hover:text-white'
                }`}
              >
                Chicken Feasts ({chickenProducts.length})
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedFilter('soups');
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedFilter === 'soups' ? 'bg-amber-500 text-stone-950 font-semibold' : 'text-stone-300 hover:text-white'
                }`}
              >
                Artisan Soups
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedFilter('cupcakes');
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedFilter === 'cupcakes' ? 'bg-rose-500 text-white font-semibold' : 'text-stone-300 hover:text-white'
                }`}
              >
                Cupcakes
              </button>
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setShowChickenSuppliers((prev) => !prev);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  showChickenSuppliers
                    ? 'bg-emerald-500 text-stone-950 font-semibold'
                    : 'text-emerald-300 hover:text-emerald-200'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                <span>Our Suppliers</span>
              </button>
            </div>
          </div>

          {showChickenSuppliers && (
            <div className="rounded-2xl border border-emerald-500/30 bg-stone-900/80 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3">
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-100">
                    Our British Free-Range Poultry Suppliers
                  </h3>
                  <p className="text-xs text-stone-400">
                    Slow-reared UK farm poultry graded specifically for our tunnel-boned roasts and supreme dishes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowChickenSuppliers(false)}
                  className="rounded-lg border border-stone-700 bg-stone-950 px-3 py-1 text-xs font-sans text-stone-300 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-bold text-amber-300">Creedy Carver (Devon)</span>
                    <a
                      href="https://www.creedycarver.co.uk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1"
                    >
                      <span>creedycarver.co.uk</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <p className="text-stone-300 leading-relaxed">
                    Dry-plucked, slow-grown free-range birds graded into exact 1.6–1.8kg and 1.9–2.1kg brackets, with thick, unbroken skin that holds up cleanly to tunnel-boning.
                  </p>
                  {isChefMode && (
                    <p className="text-[11px] font-mono text-stone-400 pt-1">
                      Trade desk: sales@creedycarver.co.uk
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-bold text-amber-300">Fosse Meadows (Leicestershire)</span>
                    <a
                      href="https://www.fossemeadows.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-emerald-300 hover:text-emerald-200 inline-flex items-center gap-1"
                    >
                      <span>fossemeadows.com</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <p className="text-stone-300 leading-relaxed">
                    Slow-reared for 70–81 days on open pasture, yielding firmer meat and deeper traditional flavour ideal for our £79 Tunnel-Boned Roast Showstopper.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-bold text-amber-300">Sutton Hoo (Suffolk)</span>
                    <span className="text-[11px] font-mono text-stone-400">Free-Range</span>
                  </div>
                  <p className="text-stone-300 leading-relaxed">
                    Slow-reared (70–81 days) in small meadow flocks across Suffolk countryside for naturally firm texture, succulence, and rich roast flavour.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CHICKEN CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {(selectedFilter === 'chicken' || selectedFilter === 'all' ? chickenProducts : []).map((product) => {
              const vote = getVoteDisplay(product.id);

              return (
                <div
                  key={product.id}
                  className="rounded-2xl border border-stone-800 bg-stone-900/70 overflow-hidden flex flex-col justify-between hover:border-amber-500/50 transition-colors duration-300 group"
                >
                  <div>
                    {/* Unobstructed 4:3 Culinary Photography with Optional Alternate Hover Photo */}
                    <div
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setInspectedProduct(product);
                      }}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className={`h-full w-full object-cover transition-all duration-700 ${
                          product.hoverImage ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-105'
                        }`}
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.triedFallback) {
                            target.dataset.triedFallback = 'true';
                            if (target.src.includes('/images/')) {
                              target.src = target.src.replace('/images/', '/src/assets/images/');
                            } else if (target.src.includes('/src/assets/images/')) {
                              target.src = target.src.replace('/src/assets/images/', '/images/');
                            }
                          }
                        }}
                      />
                      {product.hoverImage && (
                        <img
                          src={product.hoverImage}
                          alt={`${product.title} alternate view`}
                          className="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105"
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-stone-950/60 to-transparent pointer-events-none" />
                    </div>

                    {/* Clean Unboxed Card Content */}
                    <div className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400 font-sans">
                        <span className="text-amber-400 font-medium">{product.serves}</span>
                        <span aria-hidden="true" className="text-stone-700">·</span>
                        <span>{product.reheatMinutes}</span>
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-stone-50 leading-snug group-hover:text-amber-200 transition-colors">
                        {product.title}
                      </h3>

                      {product.priceDisplay && (
                        <div className="font-serif text-lg font-bold text-amber-300 tabular-nums">
                          {product.priceDisplay}
                        </div>
                      )}

                      <p className="text-sm text-stone-300 leading-relaxed font-sans line-clamp-2 pt-0.5">
                        {product.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Clean Actions Footer */}
                  <div className="px-6 pb-6 pt-3 border-t border-stone-800/70 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          kitchenAudio.playStepComplete();
                          setInspectedProduct(product);
                        }}
                        className="flex-1 rounded-xl border border-stone-700 hover:border-amber-400 bg-stone-950 hover:bg-stone-800 text-xs font-sans font-medium text-stone-200 py-2.5 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Info className="h-3.5 w-3.5 text-amber-400" />
                        <span>Inspect Box</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleVoteYes(product.id, product.title)}
                        className={`rounded-xl px-3.5 py-2.5 font-sans font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer tabular-nums whitespace-nowrap ${
                          vote.userVote === 'would_buy'
                            ? 'bg-emerald-500 text-stone-950'
                            : 'bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-300 border border-emerald-500/40'
                        }`}
                        title="Click to register 1 I Would Buy vote"
                      >
                        {vote.userVote === 'would_buy' ? <Check className="h-3.5 w-3.5" /> : <ThumbsUp className="h-3.5 w-3.5" />}
                        <span>{vote.userVote === 'would_buy' ? `Registered (${vote.yesCount})` : `I Would Buy · ${vote.yesCount}`}</span>
                      </button>
                    </div>

                    {vote.userVote === 'would_buy' && alertPromptForId === product.id && !savedAlerts[product.id] && (
                      <div className="rounded-xl border border-emerald-500/30 bg-stone-950 p-3 space-y-2 text-xs font-sans">
                        <div className="text-emerald-300 font-medium">
                          Registered! Leave your details if you want an alert when we fire up the kitchen:
                        </div>
                        <input
                          type="text"
                          value={alertNameInputs[product.id] || ''}
                          onChange={(e) => setAlertNameInputs((prev) => ({ ...prev, [product.id]: e.target.value }))}
                          placeholder="Your name (optional)"
                          className="w-full rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={alertContactInputs[product.id] || ''}
                            onChange={(e) => setAlertContactInputs((prev) => ({ ...prev, [product.id]: e.target.value }))}
                            placeholder="Email or UK mobile"
                            className="flex-1 rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => void handleAlertSubmit(product.id, product.title)}
                            className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-semibold px-3 py-1.5 text-xs cursor-pointer"
                          >
                            Register
                          </button>
                        </div>
                        {alertError && <div className="text-[11px] text-rose-400">{alertError}</div>}
                      </div>
                    )}

                    {savedAlerts[product.id] && (
                      <span className="text-[11px] text-emerald-400 block text-center font-sans">
                        Registered for dispatch updates.
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* MIDDLE OF WEBPAGE SECTION: ALL SOUPS IN THE MIDDLE */}
      <section id="soup-collection" className="py-16 sm:py-24 border-b border-stone-800 bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-800 pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-sans font-medium uppercase tracking-widest text-amber-400">
                <Utensils className="h-3.5 w-3.5" />
                <span>The Artisan Soup Collection</span>
              </div>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-stone-100">
                Classical French Soups, Consommés &amp; Artisan Sourdough
              </h2>
              <p className="mt-1.5 text-sm text-stone-300 max-w-2xl font-sans leading-relaxed">
                Slow-simmered for hours, double-sieved for satin texture, and paired with bake-at-home par-baked sourdough boules and cultured farm butter apothecary jars.
              </p>
            </div>

            <div className="text-xs font-sans text-stone-400 whitespace-nowrap">
              <span className="text-amber-400 font-semibold">3 Signature Soups</span> · 48h Woolcool Delivery
            </div>
          </div>

          {/* SOUPS CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {(selectedFilter === 'soups' || selectedFilter === 'all' ? soupProducts : []).map((product) => {
              const vote = getVoteDisplay(product.id);

              return (
                <div
                  key={product.id}
                  className="rounded-2xl border border-stone-800 bg-stone-900/70 overflow-hidden flex flex-col justify-between hover:border-amber-500/50 transition-colors duration-300 group"
                >
                  <div>
                    {/* Unobstructed 4:3 Soup Photography */}
                    <div
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setInspectedProduct(product);
                      }}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950 cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.triedFallback) {
                            target.dataset.triedFallback = 'true';
                            if (target.src.includes('/images/')) {
                              target.src = target.src.replace('/images/', '/src/assets/images/');
                            } else if (target.src.includes('/src/assets/images/')) {
                              target.src = target.src.replace('/src/assets/images/', '/images/');
                            }
                          }
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-stone-950/60 to-transparent pointer-events-none" />
                    </div>

                    {/* Clean Unboxed Card Content */}
                    <div className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400 font-sans">
                        <span className="text-amber-400 font-medium">{product.serves}</span>
                        <span aria-hidden="true" className="text-stone-700">·</span>
                        <span>{product.reheatMinutes}</span>
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-stone-50 leading-snug group-hover:text-amber-200 transition-colors">
                        {product.title}
                      </h3>

                      {product.priceDisplay && (
                        <div className="font-serif text-lg font-bold text-amber-300 tabular-nums">
                          {product.priceDisplay}
                        </div>
                      )}

                      <p className="text-sm text-stone-300 leading-relaxed font-sans line-clamp-2 pt-0.5">
                        {product.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Clean Actions Footer */}
                  <div className="px-6 pb-6 pt-3 border-t border-stone-800/70 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          kitchenAudio.playStepComplete();
                          setInspectedProduct(product);
                        }}
                        className="flex-1 rounded-xl border border-stone-700 hover:border-amber-400 bg-stone-950 hover:bg-stone-800 text-xs font-sans font-medium text-stone-200 py-2.5 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Info className="h-3.5 w-3.5 text-amber-400" />
                        <span>Inspect Box</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleVoteYes(product.id, product.title)}
                        className={`rounded-xl px-3.5 py-2.5 font-sans font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer tabular-nums whitespace-nowrap ${
                          vote.userVote === 'would_buy'
                            ? 'bg-emerald-500 text-stone-950'
                            : 'bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-300 border border-emerald-500/40'
                        }`}
                        title="Click to register 1 I Would Buy vote"
                      >
                        {vote.userVote === 'would_buy' ? <Check className="h-3.5 w-3.5" /> : <ThumbsUp className="h-3.5 w-3.5" />}
                        <span>{vote.userVote === 'would_buy' ? `Registered (${vote.yesCount})` : `I Would Buy · ${vote.yesCount}`}</span>
                      </button>
                    </div>

                    {vote.userVote === 'would_buy' && alertPromptForId === product.id && !savedAlerts[product.id] && (
                      <div className="rounded-xl border border-emerald-500/30 bg-stone-950 p-3 space-y-2 text-xs font-sans">
                        <div className="text-emerald-300 font-medium">
                          Registered! Leave your details for a drop notification:
                        </div>
                        <input
                          type="text"
                          value={alertNameInputs[product.id] || ''}
                          onChange={(e) => setAlertNameInputs((prev) => ({ ...prev, [product.id]: e.target.value }))}
                          placeholder="Your name (optional)"
                          className="w-full rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 focus:outline-none"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={alertContactInputs[product.id] || ''}
                            onChange={(e) => setAlertContactInputs((prev) => ({ ...prev, [product.id]: e.target.value }))}
                            placeholder="Email or UK mobile"
                            className="flex-1 rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => void handleAlertSubmit(product.id, product.title)}
                            className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-semibold px-3 py-1.5 text-xs cursor-pointer"
                          >
                            Register
                          </button>
                        </div>
                        {alertError && <div className="text-[11px] text-rose-400">{alertError}</div>}
                      </div>
                    )}

                    {savedAlerts[product.id] && (
                      <span className="text-[11px] text-emerald-400 block text-center font-sans">
                        Registered for dispatch updates.
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* The Anatomy of a Gourmet Soup Lab Unboxing (Cold-Chain Technology) */}
      <section className="py-16 sm:py-24 border-t border-stone-800 bg-stone-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-sans font-medium uppercase tracking-widest text-amber-400 block">
              Packaging Science &amp; Cold-Chain Technology
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-100">
              The Anatomy of a Gourmet Unboxing
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              How our chef boxes arrive in peak restaurant condition without chemicals, compromises, or lukewarm temperatures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box Layer 1 */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-amber-400 tabular-nums">01</span>
                <Package className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                Heavy-Duty Kraft Transit Box
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Custom double-walled recyclable kraft cardboard box specifically dimensioned for courier handling and drop-protection.
              </p>
            </div>

            {/* Box Layer 2 */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-emerald-400 tabular-nums">02</span>
                <Thermometer className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                100% British Woolcool Fleece Liner
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Natural, biodegradable washed sheep’s wool insulation that traps micro-air pockets to hold internal temperatures under 4°C for 48 hours.
              </p>
            </div>

            {/* Box Layer 3 */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-blue-400 tabular-nums">03</span>
                <Droplets className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                Sub-Zero Gel Refrigerant Packs
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Food-grade, non-toxic frozen ice gel sheets placed directly around pouches to create a continuous cold-sink envelope in transit.
              </p>
            </div>

            {/* Box Layer 4 */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-amber-400 tabular-nums">04</span>
                <ShieldCheck className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                BPA-Free Vacuum Soup Pouches
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                High-density food pouches sealed with commercial Cryovac vacuum technology immediately after rapid blast-chilling to lock in aromatics.
              </p>
            </div>

            {/* Box Layer 5 */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-amber-400 tabular-nums">05</span>
                <Award className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                Amber Apothecary Butter Jars
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Recyclable UV-shielded amber glass containers protecting cultured farm butter and chives from oxidation during transport.
              </p>
            </div>

            {/* Box Layer 6 */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-purple-400 tabular-nums">06</span>
                <Sparkles className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                Molecular Flavor Injector Pipettes
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Sterile dropper pipettes holding cold-infused white truffle extract and smoked oak oils, allowing customers to perfume their bowl at the table.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION: Handcrafted Cupcake Suite — All 5 Flavors Along The Bottom */}
      <section id="cupcake-showroom-strip" className="py-16 sm:py-24 border-t border-stone-800 bg-stone-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
            <div>
              <span className="text-xs font-sans font-medium uppercase tracking-widest text-rose-300 block">
                Chef TKW&rsquo;s Sweet Finish Patisserie
              </span>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-stone-100">
                All 5 Signature Artisan Cupcakes
              </h2>
              <p className="mt-1.5 text-sm text-stone-300 max-w-2xl leading-relaxed font-sans">
                Real micro-batch bakery craft. Every cupcake features slow-whipped British butter sponges, handmade molten cores or pure fruit compotes, and constellation-piped Italian meringue buttercream.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  const cupcakeProd = SHOWROOM_PRODUCTS.find(p => p.id === 'cupcakes');
                  if (cupcakeProd) {
                    setModalCupcakeIndex(0);
                    setInspectedProduct(cupcakeProd);
                  }
                }}
                className="rounded-xl border border-amber-500/50 bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 px-4 py-2.5 text-xs font-sans font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg whitespace-nowrap"
              >
                <Info className="h-4 w-4" />
                <span>Inspect Cupcake Box (£18 / £24) &rarr;</span>
              </button>
            </div>
          </div>

          {/* 5 Clean Unobstructed Cupcake Cards Along The Bottom */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {SIGNATURE_CUPCAKES.map((cupcake, idx) => (
              <div
                key={cupcake.id}
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedCupcakeIndex(idx);
                  setModalCupcakeIndex(idx);
                  const cupcakeProd = SHOWROOM_PRODUCTS.find(p => p.id === 'cupcakes');
                  if (cupcakeProd) setInspectedProduct(cupcakeProd);
                }}
                className="group rounded-2xl border border-stone-800 bg-stone-950 overflow-hidden flex flex-col justify-between hover:border-amber-400/60 transition-colors duration-300 cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                    <img
                      src={cupcake.image}
                      alt={cupcake.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.dataset.triedFallback) {
                          target.dataset.triedFallback = 'true';
                          target.src = '/src/assets' + cupcake.image;
                        }
                      }}
                    />
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[11px] font-sans font-medium text-amber-400 block">
                      {cupcake.badge}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-stone-100 group-hover:text-amber-300 transition-colors leading-snug">
                      {cupcake.name}
                    </h3>
                    <p className="text-xs text-stone-300 leading-relaxed font-sans line-clamp-2">
                      {cupcake.tagline}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 border-t border-stone-800/70">
                  <div className="text-xs font-sans font-medium text-stone-300 group-hover:text-amber-300 transition-colors flex items-center justify-between">
                    <span>Inspect Flavour</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Cupcake Guarantee Strip */}
          <div className="rounded-2xl border border-stone-800 bg-stone-950/80 p-5 flex flex-wrap items-center justify-between gap-4 text-xs font-sans">
            <div className="flex items-center gap-3 text-stone-300">
              <span className="text-amber-400 font-semibold">Bakery Packaging:</span>
              <span>Delivered in custom crush-proof dome clamshell containers chilled via DHL 48h Woolcool insulation.</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  handleVoteYes('cupcakes', 'Signature Artisan Sweet Cupcakes (4-Pack / 6-Pack)');
                }}
                className={`rounded-lg px-4 py-2 text-xs font-sans font-semibold transition-colors cursor-pointer flex items-center gap-1.5 tabular-nums border ${
                  getVoteDisplay('cupcakes').userVote === 'would_buy'
                    ? 'bg-emerald-500 border-emerald-400 text-stone-950'
                    : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {getVoteDisplay('cupcakes').userVote === 'would_buy' ? <Check className="h-3.5 w-3.5" /> : <ThumbsUp className="h-3.5 w-3.5" />}
                <span>
                  {getVoteDisplay('cupcakes').userVote === 'would_buy'
                    ? `Registered Cupcakes (${getVoteDisplay('cupcakes').yesCount})`
                    : `I Would Buy Cupcakes · ${getVoteDisplay('cupcakes').yesCount}`}
                </span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Chef TKW's Story & The Science of Flavour */}
      <section className="py-16 sm:py-24 border-t border-stone-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-stone-800 bg-stone-900/80 p-8 sm:p-12 space-y-6">
            <div className="flex items-center gap-2 text-xs font-sans font-medium uppercase tracking-widest text-amber-400">
              <ChefHat className="h-4 w-4" />
              <span>The Founder &amp; The Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-stone-100 max-w-3xl leading-snug">
              "Great soup is not a convenient side dish. It is the purest distillation of culinary discipline."
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-stone-300 leading-relaxed pt-2 font-sans">
              <p>
                After 41 years running elite commercial banquet lines and high-velocity catering services across the UK, Chef TKW created Gourmet Soup Lab to prove that true culinary craftsmanship does not belong trapped in £150-a-head hotel dining rooms.
              </p>
              <p>
                Mass-produced supermarket soups are cooked for shelf-life, filled with water, flour paste, and artificial preservatives. At Gourmet Soup Lab, we extract natural starches through low-temperature kinetic simmering, rely on real 48-hour bone broths, and pack each kit with warm artisan sourdough and cold-pressed infusions.
              </p>
            </div>

            <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full border border-amber-500/40 bg-stone-950 overflow-hidden">
                  <img
                    src="/images/gourmet_soup_lab_logo_1791386939884.jpg"
                    alt="Chef TKW seal"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.triedFallback) {
                        target.dataset.triedFallback = 'true';
                        target.src = '/src/assets/images/gourmet_soup_lab_logo_1791386939884.jpg';
                      }
                    }}
                  />
                </div>
                <div>
                  <span className="font-serif font-bold text-stone-100 block text-sm">Chef TKW</span>
                  <span className="text-xs font-sans text-stone-400">41 Years Catering Elite · Master Chef Founder</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs font-sans">
                {isChefMode ? (
                  <>
                    <button
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        onOpenStartupSuite();
                      }}
                      className="rounded-lg border border-stone-700 bg-stone-950 px-3.5 py-2 hover:bg-stone-800 text-stone-300 transition-colors cursor-pointer font-medium"
                    >
                      View Procurement &amp; Economics &rarr;
                    </button>
                    <button
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        onOpenKitchenClipboard();
                      }}
                      className="rounded-lg border border-stone-700 bg-stone-950 px-3.5 py-2 hover:bg-stone-800 text-stone-300 transition-colors cursor-pointer font-medium"
                    >
                      Open Back-of-House Prep &rarr;
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        onOpenPreOrder();
                      }}
                      className="rounded-lg border border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 px-4 py-2 text-amber-300 font-semibold transition-colors cursor-pointer"
                    >
                      Vote in 25-Order Poll &rarr;
                    </button>
                    <a
                      href="#delivery-timeline"
                      onClick={() => kitchenAudio.playStepComplete()}
                      className="rounded-lg border border-stone-700 bg-stone-950 px-4 py-2 hover:bg-stone-800 text-stone-300 font-medium transition-colors cursor-pointer"
                    >
                      48h Cold-Chain Shipping
                    </a>
                  </>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Showroom Deep Dive Inspection Modal */}
      {inspectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl rounded-3xl border border-amber-500/50 bg-stone-950 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-stone-800 pb-4">
              <div>
                <span className={`inline-block rounded px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider mb-1 ${inspectedProduct.badgeColor}`}>
                  {inspectedProduct.badge}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
                  {inspectedProduct.title}
                </h3>
                {inspectedProduct.frenchTitle && (
                  <span className="text-xs font-serif italic text-amber-400 block mt-0.5">
                    {inspectedProduct.frenchTitle}
                  </span>
                )}
              </div>
              <button
                onClick={() => setInspectedProduct(null)}
                className="rounded-full bg-stone-900 border border-stone-800 p-2 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="space-y-3">
              <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-stone-800">
                <img 
                  src={inspectedProduct.id === 'cupcakes' ? SIGNATURE_CUPCAKES[modalCupcakeIndex].image : inspectedProduct.image} 
                  alt={inspectedProduct.id === 'cupcakes' ? SIGNATURE_CUPCAKES[modalCupcakeIndex].name : inspectedProduct.title} 
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedFallback) {
                      target.dataset.triedFallback = 'true';
                      if (target.src.includes('/images/')) {
                        target.src = target.src.replace('/images/', '/src/assets/images/');
                      }
                    }
                  }}
                />
                {inspectedProduct.id === 'cupcakes' && (
                  <div className="absolute top-3 left-3">
                    <span className={`rounded px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider shadow ${SIGNATURE_CUPCAKES[modalCupcakeIndex].badgeColor}`}>
                      {SIGNATURE_CUPCAKES[modalCupcakeIndex].badge} · {SIGNATURE_CUPCAKES[modalCupcakeIndex].name}
                    </span>
                  </div>
                )}
                {inspectedProduct.id === 'tunnel-boned-roast-showstopper' && (
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="rounded bg-cyan-950/90 backdrop-blur-sm border border-cyan-500/50 text-cyan-300 px-3 py-1 text-xs font-mono font-bold flex items-center gap-1 shadow-lg">
                      <Thermometer className="h-3.5 w-3.5" />
                      <span>Blast-Frozen (-18°C) · Whole 1.8kg+ Tunnel-Boned</span>
                    </span>
                    <span className="rounded bg-amber-400 text-stone-950 px-2.5 py-1 text-xs font-mono font-bold shadow-lg">
                      Oven from Thawed · Feeds 6–8
                    </span>
                  </div>
                )}
                {inspectedProduct.id === 'supreme-luxury-chicken' && (
                  <div className="absolute top-3 left-3">
                    <span className="rounded bg-cyan-950/90 backdrop-blur-sm border border-cyan-500/50 text-cyan-300 px-3 py-1 text-xs font-mono font-bold flex items-center gap-1 shadow-lg">
                      <Thermometer className="h-3.5 w-3.5" />
                      <span>Blast-Frozen (-18°C) · Cryovac Bone-In Supremes</span>
                    </span>
                  </div>
                )}
                {inspectedProduct.id === 'rustic-bistro-chicken' && (
                  <div className="absolute top-3 left-3">
                    <span className="rounded bg-cyan-950/90 backdrop-blur-sm border border-cyan-500/50 text-cyan-300 px-3 py-1 text-xs font-mono font-bold flex items-center gap-1 shadow-lg">
                      <Thermometer className="h-3.5 w-3.5" />
                      <span>Blast-Frozen (-18°C) · Pancetta Thighs & Drums</span>
                    </span>
                  </div>
                )}
                {inspectedProduct.id === 'chicken-fillet' && (
                  <div className="absolute top-3 left-3">
                    <span className="rounded bg-cyan-950/90 backdrop-blur-sm border border-cyan-500/50 text-cyan-300 px-3 py-1 text-xs font-mono font-bold flex items-center gap-1 shadow-lg">
                      <Thermometer className="h-3.5 w-3.5" />
                      <span>Blast-Frozen (-18°C) · Boneless Fillet Feast</span>
                    </span>
                  </div>
                )}
                {inspectedProduct.id === 'buttermilk-chicken-fingers' && (
                  <div className="absolute top-3 left-3">
                    <span className="rounded bg-cyan-950/90 backdrop-blur-sm border border-cyan-500/50 text-cyan-300 px-3 py-1 text-xs font-mono font-bold flex items-center gap-1 shadow-lg">
                      <Thermometer className="h-3.5 w-3.5" />
                      <span>Blast-Frozen (-18°C) · 10 Jumbo Fingers</span>
                    </span>
                  </div>
                )}
              </div>

              {/* If cupcakes: all 5 thumbnails along the bottom of the modal preview */}
              {inspectedProduct.id === 'cupcakes' && (
                <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold flex items-center gap-1.5">
                      <span>🧁</span> Preview All 5 Cupcake Flavors:
                    </span>
                    <span className="text-stone-400 text-[11px] font-mono">{modalCupcakeIndex + 1} of 5</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {SIGNATURE_CUPCAKES.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          kitchenAudio.playStepComplete();
                          setModalCupcakeIndex(idx);
                        }}
                        className={`group relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          modalCupcakeIndex === idx
                            ? 'border-amber-400 ring-2 ring-amber-400/50 scale-105 z-10'
                            : 'border-stone-800 opacity-70 hover:opacity-100 hover:border-stone-600'
                        }`}
                      >
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.triedFallback) {
                              target.dataset.triedFallback = 'true';
                              target.src = '/src/assets' + c.image;
                            }
                          }}
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-black/85 text-[8px] font-mono text-center text-stone-200 truncate px-0.5">
                          {c.shortName}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800/80 text-[11px] font-mono space-y-1">
                    <div className="text-stone-200 font-bold">{SIGNATURE_CUPCAKES[modalCupcakeIndex].name}</div>
                    <div className="text-stone-300 font-sans">{SIGNATURE_CUPCAKES[modalCupcakeIndex].tagline}</div>
                    <div className="text-stone-400 text-[10px] pt-1 flex flex-wrap gap-x-3">
                      <span><strong className="text-amber-400">Core:</strong> {SIGNATURE_CUPCAKES[modalCupcakeIndex].core}</span>
                      <span><strong className="text-emerald-400">Crown:</strong> {SIGNATURE_CUPCAKES[modalCupcakeIndex].topping}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* If tunnel-boned roast showstopper: include printed Cooking & Carving Guide card preview */}
              {inspectedProduct.id === 'tunnel-boned-roast-showstopper' && (
                <div className="rounded-xl border border-amber-500/30 bg-stone-900/90 p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold">
                      📋 Included Heavy Silk Cardstock Cooking & Carving Guide
                    </span>
                    <span className="text-stone-400 text-[11px]">Keep frozen at -18°C · Thaw 24–36h</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <img
                      src="/assets/aistudio/image_b53df40_7d3c9d77.jpg"
                      alt="The Tunnel-Boned Roast Showstopper Product Spec Card"
                      className="w-full rounded-xl border border-stone-800 object-contain bg-stone-950"
                    />
                    <img
                      src="/assets/aistudio/image_1f0b4c31_662a4a0b.jpg"
                      alt="The Tunnel-Boned Roast Cooking and Carving Guide"
                      className="w-full rounded-xl border border-stone-800 object-contain bg-stone-950"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Deep Story & Culinary Science */}
            <div className="space-y-4 text-xs text-stone-300">
              <div>
                <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block mb-1">
                  Culinary Heritage & History:
                </span>
                <p className="leading-relaxed bg-stone-900/60 p-3.5 rounded-xl border border-stone-800">
                  {inspectedProduct.historyText}
                </p>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold block mb-1">
                  Scientific Technique & Texture Synthesis:
                </span>
                <p className="leading-relaxed bg-stone-900/60 p-3.5 rounded-xl border border-stone-800">
                  {inspectedProduct.technique}
                </p>
              </div>

              {/* Complete Unboxing Checklist */}
              <div>
                <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block mb-1.5">
                  Complete Unboxing Checklist:
                </span>
                <ul className="space-y-1.5 bg-stone-900/60 p-4 rounded-xl border border-stone-800">
                  {inspectedProduct.unboxingItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Home Finishing Steps */}
              <div>
                <span className="text-[11px] font-mono uppercase text-blue-400 font-bold block mb-1.5">
                  Home Finishing Protocol ({inspectedProduct.reheatMinutes}):
                </span>
                <ol className="space-y-2 bg-stone-900/60 p-4 rounded-xl border border-stone-800 list-decimal list-inside">
                  {inspectedProduct.finishingSteps.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">
                      <span className="font-sans">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Ingredients & Allergens */}
              <div className="border-t border-stone-800 pt-3 space-y-1">
                <span className="text-[11px] font-mono uppercase text-stone-400 font-bold block">
                  Ingredients Formula (Natasha's Law Compliant):
                </span>
                <p className="text-[11px] text-stone-400 leading-relaxed font-mono">
                  {inspectedProduct.ingredientsText}
                </p>
              </div>
            </div>

            {/* Modal Bottom Vote and Actions */}
            <div className="border-t border-stone-800 pt-4 space-y-3">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-sans text-stone-400">Would you buy this box?</span>
                  <button
                    onClick={() => handleVoteYes(inspectedProduct.id, inspectedProduct.title)}
                    className={`rounded-xl px-4 py-2 font-sans font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer tabular-nums ${
                      getVoteDisplay(inspectedProduct.id).userVote === 'would_buy'
                        ? 'bg-emerald-500 text-stone-950'
                        : 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600/30'
                    }`}
                  >
                    {getVoteDisplay(inspectedProduct.id).userVote === 'would_buy' ? <Check className="h-3.5 w-3.5" /> : <ThumbsUp className="h-3.5 w-3.5" />}
                    <span>
                      {getVoteDisplay(inspectedProduct.id).userVote === 'would_buy'
                        ? `Registered (${getVoteDisplay(inspectedProduct.id).yesCount})`
                        : `I Would Buy · ${getVoteDisplay(inspectedProduct.id).yesCount}`}
                    </span>
                  </button>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setInspectedProduct(null);
                      onOpenPreOrder();
                    }}
                    className="flex-1 sm:flex-initial rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-sans font-semibold px-4 py-2.5 text-xs transition-colors cursor-pointer"
                  >
                    Go to 25-Order Pre-Order Poll &rarr;
                  </button>
                  <button
                    onClick={() => setInspectedProduct(null)}
                    className="rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-300 font-sans px-4 py-2.5 text-xs transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

              {getVoteDisplay(inspectedProduct.id).userVote === 'would_buy' && !savedAlerts[inspectedProduct.id] && (
                <div className="rounded-xl border border-emerald-500/30 bg-stone-900/70 p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-xs font-sans">
                  <input
                    type="text"
                    value={alertNameInputs[inspectedProduct.id] || ''}
                    onChange={(e) => setAlertNameInputs((prev) => ({ ...prev, [inspectedProduct.id]: e.target.value }))}
                    placeholder="Your name (optional)"
                    className="rounded-lg border border-stone-800 bg-stone-950 px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={alertContactInputs[inspectedProduct.id] || ''}
                    onChange={(e) => setAlertContactInputs((prev) => ({ ...prev, [inspectedProduct.id]: e.target.value }))}
                    placeholder="Email or UK mobile for drop alert"
                    className="flex-1 rounded-lg border border-stone-800 bg-stone-950 px-3 py-1.5 text-xs text-stone-100 focus:border-emerald-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => void handleAlertSubmit(inspectedProduct.id, inspectedProduct.title)}
                    className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-semibold px-4 py-1.5 text-xs cursor-pointer whitespace-nowrap"
                  >
                    Register Interest
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
