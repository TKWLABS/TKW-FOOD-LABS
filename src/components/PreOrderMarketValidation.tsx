import React, { useState, useEffect } from 'react';
import { signInWithPopup, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { PreOrderBooking } from '../types/soupDrop';
import { kitchenAudio } from '../services/audioChimes';
import { SIGNATURE_CUPCAKES } from './WebsiteShowroom';
import { LUXURY_DINNER_PARTY_6 } from '../data/labCatalogData';
import { auth, googleProvider } from '../firebase';
import {
  DishTally,
  CustomerVoteChoice,
  LaunchAlertRecord,
  subscribeAdminLaunchAlerts
} from '../services/demandVoteService';
import coteDeBoeufImg from '../assets/images/scottish_cote_de_boeuf_steak_1793392877283.jpg';
import lambFeastImg from '../assets/images/luxury_scottish_lamb_feast_1793395946007.jpg';
import { 
  Sparkles, 
  Flame, 
  Truck, 
  CheckCircle2, 
  Copy, 
  Share2, 
  ShieldCheck, 
  ChevronRight, 
  ThumbsUp,
  ThumbsDown,
  Bell,
  Check,
  Send,
  HelpCircle,
  Package,
  Lock,
  LogOut,
  UserCheck
} from 'lucide-react';

interface PreOrderMarketValidationProps {
  onPreOrder: (booking: PreOrderBooking) => void;
  soldCount: number;
  totalCap: number; // 25
  onOpenKitchenClipboard?: () => void;
  onOpenStartupEconomics?: () => void;
  isChefMode?: boolean;
  demandTallies?: Record<string, DishTally>;
  userVotes?: Record<string, CustomerVoteChoice>;
  savedAlerts?: Record<string, boolean>;
  onRegisterVote?: (dishId: string, dishTitle: string, voteType: 'would_buy' | 'pass') => Promise<void> | void;
  onSaveLaunchAlert?: (dishId: string, dishTitle: string, customerName: string, contactInfo: string) => Promise<void> | void;
}

export const PreOrderMarketValidation: React.FC<PreOrderMarketValidationProps> = ({
  soldCount,
  totalCap = 25,
  onOpenStartupEconomics,
  isChefMode = false,
  demandTallies = {},
  userVotes = {},
  savedAlerts = {},
  onRegisterVote,
  onSaveLaunchAlert
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'chicken' | 'soups' | 'feasts'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedCupcakeIdx, setSelectedCupcakeIdx] = useState<number>(0);

  // State for optional notification prompt
  const [nameInputs, setNameInputs] = useState<Record<string, string>>({});
  const [contactInputs, setContactInputs] = useState<Record<string, string>>({});
  const [alertErrors, setAlertErrors] = useState<Record<string, string>>({});
  const [savingAlertFor, setSavingAlertFor] = useState<string | null>(null);
  const [showNotificationPromptFor, setShowNotificationPromptFor] = useState<string | null>(null);
  const [votingDishId, setVotingDishId] = useState<string | null>(null);

  // Admin-only Firebase Auth + Launch Alerts state (only active in Chef Mode)
  const [adminUser, setAdminUser] = useState<User | null>(() => auth.currentUser);
  const [adminAlerts, setAdminAlerts] = useState<LaunchAlertRecord[]>([]);
  const [adminAuthError, setAdminAuthError] = useState<string>('');

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setAdminUser(user);
      setAdminAuthError('');
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!isChefMode || !adminUser) {
      setAdminAlerts([]);
      return;
    }
    const unsubAlerts = subscribeAdminLaunchAlerts(
      (records) => {
        setAdminAlerts(records);
        setAdminAuthError('');
      },
      (err) => {
        setAdminAuthError(
          err.message.includes('permission')
            ? 'Signed-in account does not have Chef Admin permission to view customer alerts.'
            : 'Unable to load customer alerts right now.'
        );
      }
    );
    return () => unsubAlerts();
  }, [isChefMode, adminUser]);

  const handleAdminSignIn = async () => {
    kitchenAudio.playStepComplete();
    setAdminAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAdminAuthError(err instanceof Error ? err.message : 'Google sign-in cancelled or failed.');
    }
  };

  const handleAdminSignOut = async () => {
    kitchenAudio.playTimerBell();
    await signOut(auth);
    setAdminAlerts([]);
  };

  const thresholdRemaining = Math.max(0, totalCap - soldCount);
  const percentComplete = Math.min(100, Math.round((soldCount / totalCap) * 100));
  const isThresholdMet = soldCount >= totalCap;

  const copyToClipboard = (text: string, key: string) => {
    kitchenAudio.playTimerBell();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // 1-Click I Would Buy vote handler (persists +1 to Firestore starting from 0)
  const handleVoteYes = async (productId: string, productTitle: string) => {
    kitchenAudio.playStepComplete();
    const currentChoice = userVotes[productId] ?? null;

    if (currentChoice === 'would_buy') {
      if (!savedAlerts[productId]) {
        setShowNotificationPromptFor(productId);
      }
      return;
    }

    setShowNotificationPromptFor(productId);
    setVotingDishId(productId);
    try {
      await onRegisterVote?.(productId, productTitle, 'would_buy');
    } finally {
      setVotingDishId(null);
    }
  };

  // 1-Click Pass vote handler (persists to Firestore starting from 0)
  const handleVoteNo = async (productId: string, productTitle: string) => {
    kitchenAudio.playTimerBell();
    const currentChoice = userVotes[productId] ?? null;

    if (currentChoice === 'pass') return;

    if (showNotificationPromptFor === productId) {
      setShowNotificationPromptFor(null);
    }

    setVotingDishId(productId);
    try {
      await onRegisterVote?.(productId, productTitle, 'pass');
    } finally {
      setVotingDishId(null);
    }
  };

  // Save optional Name + Email/Mobile for launch notification
  const handleSaveContact = async (productId: string, productTitle: string) => {
    const contact = (contactInputs[productId] || '').trim();
    const customerName = (nameInputs[productId] || '').trim();

    if (contact.length < 3) {
      setAlertErrors((prev) => ({
        ...prev,
        [productId]: 'Please enter a valid email address or UK mobile number.'
      }));
      return;
    }

    setAlertErrors((prev) => ({ ...prev, [productId]: '' }));
    setSavingAlertFor(productId);
    try {
      await onSaveLaunchAlert?.(productId, productTitle, customerName, contact);
      kitchenAudio.playTimerBell();
      setShowNotificationPromptFor(null);
    } catch (err) {
      setAlertErrors((prev) => ({
        ...prev,
        [productId]: err instanceof Error ? err.message : 'Unable to save details right now.'
      }));
    } finally {
      setSavingAlertFor(null);
    }
  };

  // Chef TKW's Authentic Catalog (Canonical IDs synced with WebsiteShowroom + Firestore)
  const ALL_PREORDER_PRODUCTS = [
    // 🌟 SIGNATURE BANQUETS & PRIVATE DINING
    {
      id: 'plan-a-luxury-dinner-party',
      category: 'feasts',
      badge: 'Plan A · Private Dining (£325 · Serves 6)',
      title: 'The Luxury Dinner Party for 6',
      subtitle: 'Six individually chilled three-course dining crates crafted by Chef TKW—complete with 12-minute finishing schedule, table-side flavour pipettes, and bespoke place cards.',
      serves: 'Serves 4–30 Guests (Base 6)',
      image: LUXURY_DINNER_PARTY_6.backdropImage,
      whatIsInside: [
        '6 × Individual Starter, Main & Patisserie Crates (3 Courses Each)',
        'Fresh Herb Finishing Pipettes & Cultured Estate Butter Rosettes',
        '12-Minute Host Timeline & Printed Place Cards',
        'Woolcool 48h Sub-4°C Chilled Nationwide Courier Delivery'
      ],
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Eggs', 'Sulphites'],
      reheatMinutes: '12 Mins Finishing'
    },
    {
      id: 'scottish-cote-de-boeuf',
      category: 'feasts',
      badge: 'Highlands Masterclass (£110.00 · Serves 2)',
      title: 'Lochgoilhead Scottish Côte de Boeuf Masterclass for Two',
      subtitle: 'Auchnasaul Farm 2-inch thick (~850g–1kg) bone-in Scottish beef forerib infused 24h in tarragon herb oil, with Maître d’Hôtel butter, duck-fat Ayrshire potatoes & peppercorn-whisky jus.',
      serves: 'Generously feeds 2 fine-dining guests',
      image: coteDeBoeufImg,
      whatIsInside: [
        '1 × 2-inch Bone-in Scottish Côte de Boeuf (~850g–1kg, vacuum-sealed)',
        '1 × Frozen Maître d’Hôtel Parsley & Lemon Butter Rosette',
        '1 × 180ml Concentrated Peppercorn & Single Malt Whisky Reduction Jus',
        '1 × 500g Duck-Fat Ayrshire Potatoes, Raw Turned Chateau Veg & Honey-Mustard Glaze'
      ],
      allergens: ['Milk / Dairy', 'Sulphites', 'Gluten / Wheat', 'Mustard'],
      reheatMinutes: '12 Mins Pan Sear & Rest'
    },
    {
      id: 'scottish-lamb-feast',
      category: 'feasts',
      badge: 'Highland Lamb Showpiece (£79.00 – £105.00)',
      title: 'Scottish Lamb Showpiece Feast (Rack or Stuffed Cannon)',
      subtitle: 'French-trimmed 4-bone Scottish lamb racks with sourdough herb crust or boneless bacon-wrapped stuffed loin cannon, with rosemary-redcurrant reduction jus, cold butter quenelles & duck-fat spuds.',
      serves: 'Feeds 2–4 Fine-Dining Guests',
      image: lambFeastImg,
      whatIsInside: [
        '2 × 4-Bone French-Trimmed Scottish Lamb Racks or Stuffed Bacon-Wrapped Cannon',
        '1 × 180ml Rosemary & Redcurrant Reduction Jus + 2 Cold Butter Quenelles',
        '1 × 500g Duck-Fat Ayrshire Potatoes & Turned Chateau Veg',
        '1 × Fresh Garlic & Herb Sourdough Dinner Loaf'
      ],
      allergens: ['Mustard', 'Gluten / Wheat', 'Sulphites', 'Milk / Dairy'],
      reheatMinutes: '14 Mins Sear & Oven Roast'
    },

    // 🍗 CHICKEN OFFERINGS (SOLD BLAST-FROZEN AT -18°C)
    {
      id: 'tunnel-boned-roast-showstopper',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · £79.00 Showstopper',
      title: 'The Tunnel-Boned Roast Showstopper (Whole 1.8kg+ Bird)',
      subtitle: 'Hand-deboned free-range chicken woven in smoked bacon lattice and stuffed with Cumberland sausage, wild mushrooms, charred asparagus, pistachios & brandy apricots. Includes Maple-Mustard Glaze & Cider Tarragon Jus.',
      serves: 'Feeds 6–8 Guests (Whole 1.8kg+ Bird)',
      image: '/assets/aistudio/image_5bc03757_c85c3454.jpg',
      whatIsInside: [
        '1 × Whole 1.8kg+ Tunnel-Boned Free-Range Chicken (Bacon lattice & gourmet farce, -18°C)',
        '1 × Jar of Chef TKW’s Maple-Mustard Finishing Glaze',
        '1 × Pouch of Concentrated Cider & Tarragon Jus',
        'Woolcool 48h Sub-Zero Thermal Box & Heavy Silk Cooking Guide'
      ],
      allergens: ['Nuts (Pistachios)', 'Mustard', 'Sulphites', 'Gluten (Wheat)'],
      reheatMinutes: '1h 15–20m (Oven from Thawed)'
    },
    {
      id: 'supreme-luxury-chicken',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · £79.50 Double Box',
      title: 'The Supreme Luxury Bundle (£79.50 Double Box)',
      subtitle: 'Two premium bone-in chicken supremes brined 12 hours, wild mushroom duxelles, wrapped in pancetta, vacuum-sealed and blast-frozen at -18°C for zero shipping risk. Includes hand-turned veg, glazed new potatoes, red wine reduction & 4 luxury cupcakes.',
      serves: 'Feeds 2–4 Fine-Dining Guests',
      image: '/images/supreme_chicken_vacuum_sealed_1793030952412.jpg',
      whatIsInside: [
        '2 × 320g Bone-in Skin-on Pancetta-Wrapped Chicken Supremes (Wild mushroom duxelles, vacuum-sealed & blast-frozen at -18°C)',
        '1 × 180ml Glass Pot of Rich Red Wine & Rosemary Reduction Jus',
        '1 × 500g Glazed Baby New Potatoes & 350g Turned Heritage Carrots',
        '1 × Presentation Box of 4 Luxury Filled Cupcakes'
      ],
      allergens: ['Milk / Dairy', 'Sulphites', 'Gluten / Wheat', 'Eggs', 'Soya'],
      reheatMinutes: '24 Mins (Oven from Thawed)'
    },
    {
      id: 'rustic-bistro-chicken',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Bistro Tier (£45)',
      title: 'The Rustic Bistro Kit (£45)',
      subtitle: 'Two stuffed bone-in thighs and two drumsticks wrapped in crisp smoked Italian pancetta, vacuum-sealed and blast-frozen at -18°C for zero food waste and zero shipping risk.',
      serves: 'Generously serves 2 bistro appetites',
      image: '/images/rustic_bistro_pancetta_chicken_1793031635688.jpg',
      whatIsInside: [
        '2 × Herb & Garlic Stuffed Bone-in Chicken Thighs (Wrapped in Italian pancetta, vacuum-sealed & blast-frozen at -18°C)',
        '2 × Herb-Seasoned Bone-in Drumsticks (Wrapped in Italian pancetta, vacuum-sealed & blast-frozen at -18°C)',
        '1 × 180ml Glass Jar of Rustic Pan Gravy & Roasted Garlic Reduction',
        '1 × 450g Buttered & Parsleyed New Potatoes',
        '1 × Bag of Artisanal Par-Baked Sourdough Dinner Rolls (4 rolls)'
      ],
      allergens: ['Milk / Dairy', 'Gluten / Wheat'],
      reheatMinutes: '22 Mins (Air Fry / Oven from Thawed)'
    },
    {
      id: 'balmoral-chicken-showpiece',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Highland Banquet (£36.00 / £62.00)',
      title: 'Haggis & Bacon Balmoral Showpiece',
      subtitle: 'Buttermilk-brined chicken breast filled with peppery haggis, wrapped in smoky bacon, vacuum-sealed and blast-frozen at -18°C for zero transit risk. Scottish centrepiece with single-malt whisky sauce.',
      serves: 'Solo (2 Breasts) · Sharing (4 Breasts)',
      image: '/images/balmoral_chicken_feast_1791387625926.jpg',
      whatIsInside: [
        '2 or 4 × Bacon-Wrapped Stuffed Chicken Breasts (Peppery haggis filling, vacuum-sealed & blast-frozen at -18°C)',
        '1 × 150ml Glass Jar of Velvety Single-Malt Scotch Whisky Cream Sauce',
        '1 × 450g Pack of Crushed Heritage Neeps & Buttered Tatties Gratin',
        '1 × 15ml Scotch Heather Honey Finishing Pipette'
      ],
      allergens: ['Gluten / Oats', 'Milk / Dairy', 'Sulphites'],
      reheatMinutes: '22 Mins (Oven from Thawed)'
    },
    {
      id: 'chicken-fillet',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · Gastropub Feast (£38.00 · Serves 2)',
      title: 'Original Crunch & Glaze Boneless Chicken Fillet Feast Box',
      subtitle: '24-hour buttermilk-brined boneless fillets (500g), vacuum-sealed and blast-frozen at -18°C for complete transit safety. Includes dipping hot honey mustard glaze, sweet chilli garlic glaze, seasoned wedges & artisan rolls.',
      serves: 'Generously serves 2 large dinner appetites',
      image: '/images/crunch_glaze_chicken_1791387613581.jpg',
      whatIsInside: [
        '2 × 250g Buttermilk-Brined Prime Boneless Chicken Breast Fillets (Vacuum-sealed & blast-frozen at -18°C)',
        '1 × 120ml Dripping Hot Honey, Mustard & Coriander Glaze pot',
        '1 × 120ml Sweet Chilli, Garlic & Lime Glaze pot',
        '1 × 400g Seasoned British Maris Piper Potato Wedges',
        '2 × Artisan Bakery Crust Rolls'
      ],
      allergens: ['Milk', 'Gluten / Wheat', 'Mustard'],
      reheatMinutes: '16 Mins (Air Fry / Oven from Thawed)'
    },
    {
      id: 'buttermilk-chicken-fingers',
      category: 'chicken',
      badge: 'Blast-Frozen (-18°C) · £28.50 Add-On (£45 Min. Basket)',
      title: '24-Hour Buttermilk Crispy Chicken Fingers (10-Finger Feast)',
      subtitle: '10 jumbo prime British chicken fingers 24h brined in whole buttermilk, vacuum-sealed and blast-frozen at -18°C for 100% shipping safety. Chef TKW’s seasoned shatter dredge shaker bag, dual dipping glazes, seasoned wedges & rolls.',
      serves: 'Generously serves 2 large dinner appetites (10 Fingers)',
      image: '/images/buttermilk_chicken_fingers_1793031614747.jpg',
      whatIsInside: [
        '10 × Jumbo Prime British Chicken Breast Fingers (24h buttermilk-brined in cryovac pouch, blast-frozen at -18°C)',
        '1 × 200g Kraft Bag of Chef TKW’s Signature Seasoned Dredge (Shaker bag)',
        '1 × 120ml Pot of Dripping Hot Honey, English Mustard & Fresh Coriander Glaze',
        '1 × 120ml Pot of Sweet Chilli, Roasted Garlic & Lime Glaze',
        '1 × 450g Seasoned British Maris Piper Potato Wedges',
        '2 × Artisan Bakery Crust Rolls'
      ],
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Mustard'],
      reheatMinutes: '12 Mins (Air Fry from Thawed) / 16 Mins (Oven)'
    },

    // 🍲 MIDDLE: ALL SOUPS
    {
      id: 'ayrshire-leek-potato',
      category: 'soups',
      badge: 'Hero Pilot Box (£29.50)',
      title: 'Ayrshire Leek & Potato Gourmet Velouté Kit',
      subtitle: 'Slow-simmered earthy Ayrshire potatoes, tender braised garden leeks, rich velvety vegetable stock, par-baked sourdough boule, cultured farm butter & smoked oak pipette.',
      serves: 'Generously serves 2–4',
      image: '/images/ayrshire_leek_potato_kit_1791568475922.jpg',
      whatIsInside: [
        '2 × 750ml Ayrshire Leek & Potato Velouté (Blast-chilled pouches, 1.5L total)',
        '1 × 550g Bake-at-Home Artisan Sourdough Boule',
        '1 × 90g Recyclable Glass Jar of Cultured Farm Butter & Fresh Chives',
        '1 × 15ml Smoked Oak Finishing Oil Injector Pipette'
      ],
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Sulphites'],
      reheatMinutes: '8 Mins'
    },
    {
      id: 'creme-de-barry',
      category: 'soups',
      badge: 'Royal Formula (£35.50)',
      title: 'Crème de Barry: A Royal Formula (Madame du Barry Velouté)',
      subtitle: 'Versailles royal cauliflower formula gently simmered in rich white-velvet stock, double-sieved, crispy seasoned golden croutons & white truffle extract pipette.',
      serves: 'Serves 2 generous feast bowls',
      image: '/images/creme_de_barry_kit_1791568492169.jpg',
      whatIsInside: [
        '2 × 500ml White Velvet Cauliflower Velouté pouches',
        '1 × Tub of Signature Crispy Seasoned Golden Croutons',
        '1 × 10g Hand-Piped Garlic & Parsley Butter Rosette',
        '1 × 15ml Cold-Infused White Truffle Extract Pipette'
      ],
      allergens: ['Milk / Dairy', 'Sulphites'],
      reheatMinutes: '7 Mins'
    },
    {
      id: 'french-onion',
      category: 'soups',
      badge: 'Versailles Classic (£32.50)',
      title: 'The Classical French Onion Soup (Soupe à l\'Oignon Gratinée)',
      subtitle: '60-minute slow Maillard caramelized sweet onions, 48-hour beef bone marrow broth, dry white wine deglaze, aged Gruyère sourdough croutes & fresh thyme-sherry pipette.',
      serves: 'Serves 2 pub-caliber portions',
      image: '/images/french_onion_mealkit_1791568510543.jpg',
      whatIsInside: [
        '2 × 500ml 48h Bone Marrow French Onion Broth pouches',
        '2 × Thick Sourdough Croutes loaded with Aged Cave Gruyère',
        '1 × Chilled Tub of Extra Shredded Gruyère AOC for melting',
        '1 × 15ml Cold-Pressed Fresh Thyme & Sherry Pipette'
      ],
      allergens: ['Milk / Dairy', 'Gluten / Wheat', 'Sulphites'],
      reheatMinutes: '8 Mins'
    },

    // 🧁 SWEET FINISH & BAKERY
    {
      id: 'cupcakes',
      category: 'feasts',
      badge: 'Sweet Finish Patisserie (£11.50 – £44.00)',
      title: 'Signature Artisan Sweet Cupcakes (2 / 4 / 6 / 12-Pack)',
      subtitle: 'Handcrafted moist sponges filled with house-made fruit preserves, chocolate lava and caramel cores, topped with constellation piped Italian meringue buttercream.',
      serves: '4 or 6 decadent bakery servings',
      image: SIGNATURE_CUPCAKES[selectedCupcakeIdx].image,
      whatIsInside: [
        '4 or 6 Artisan Sponges (Belgian Chocolate Lava, Salted Caramel, Lemon Meringue, Wild Raspberry, Pecan Coconut)',
        'Protected individual dome bakery transit box'
      ],
      allergens: ['Eggs', 'Milk / Dairy', 'Gluten / Wheat', 'Soya', 'Tree Nuts (Pecan)'],
      reheatMinutes: 'Ready to Eat (Room Temp)'
    },
    {
      id: 'sausage-roll',
      category: 'feasts',
      badge: 'Artisan Bakery',
      title: 'Artisan Heritage Jumbo Pork & Herb Sausage Roll Box',
      subtitle: '450g mammoth log: coarse heritage British pork, aromatic sage, smoked paprika, sweet onions and fresh thyme wrapped in ultra-flaky butter puff pastry.',
      serves: 'Serves 4 hearty slices or 8 party canapés',
      image: '/images/chilled_courier_box_1791380098924.jpg',
      whatIsInside: [
        '1 × 450g Unbaked Pre-Glazed Jumbo Sausage Roll Log',
        '1 × Jar of Spiced Apple & Real Ale Chutney (120g)',
        '1 × Tub of 6 Mini Bite-Sized Party Rolls'
      ],
      allergens: ['Gluten / Wheat', 'Pork', 'Sulphites'],
      reheatMinutes: '20 Mins (Air Fry 180°C / Oven 200°C)'
    }
  ];

  const chickenCount = ALL_PREORDER_PRODUCTS.filter((p) => p.category === 'chicken').length;
  const soupsCount = ALL_PREORDER_PRODUCTS.filter((p) => p.category === 'soups').length;
  const feastsCount = ALL_PREORDER_PRODUCTS.filter((p) => p.category === 'feasts').length;

  const filteredProducts = ALL_PREORDER_PRODUCTS.filter(p => {
    if (activeFilter === 'chicken') return p.category === 'chicken';
    if (activeFilter === 'soups') return p.category === 'soups';
    if (activeFilter === 'feasts') return p.category === 'feasts';
    return true;
  });

  // Promotional Copy Templates ready for Chef TKW to post online
  const PROMO_COPY_WHATSAPP = `🍗 *TKW GOURMET FOOD LABS — PRE-LAUNCH MARKET RESEARCH*
Hi everyone! 41-year catering chef here. Before launching our nationwide luxury blast-frozen gourmet chicken meal kits, prime Scottish meats, artisan soups & cupcakes, we are running a quick market research test!

We need *25 customer confirmations* before commencing production:
• The Tunnel-Boned Roast Showstopper (£79.00): Whole 1.8kg+ hand-deboned free-range chicken woven in bacon lattice with mushroom & pistachio farce (Feeds 6–8)
• The Supreme Luxury Bundle (£79.50 Double Box): 2 Pancetta-wrapped bone-in chicken supremes (vacuum-sealed & blast-frozen to -18°C for 100% food safety) + 4 luxury cupcakes
• The Rustic Bistro Kit (£45): Pancetta-wrapped stuffed thighs & drumsticks (blast-frozen)
• 24h Buttermilk Crispy Chicken Fingers (£28.50 Add-On / £48.00 2-Person Feast): 10 Jumbo fingers + seasoned dredge bag & 2 glazes
• Scottish Balmoral Chicken Feast (£36.00 Solo / £62.00 Sharing)
• All poultry is chef-prepared, vacuum-sealed & blast-frozen at -18°C to completely eliminate shipping risk!
• Classical French Artisan Soups & Bake-at-home Sourdough
• Delivered nationwide next-day via DHL cold-chain.

👉 *WOULD YOU ORDER THIS? Cast your 1-click vote here (YES or NO — zero payment or card details!):*
https://ais-pre-br7zvt5zxobwegqiluklrp-264885243421.europe-west2.run.app`;

  const PROMO_COPY_FACEBOOK = `👨‍🍳 MARKET RESEARCH BEFORE LAUNCH: WOULD YOU ORDER THIS? (25 CONFIRMATIONS NEEDED)

After 41 years in elite professional catering, I am preparing to launch TKW Gourmet Food Labs: restaurant-grade prime meats, Scottish steaks & lamb feasts, blast-frozen gourmet chicken meal kits (-18°C for zero transit risk), artisan soups, and patisserie delivered nationwide in chilled Woolcool insulation via DHL Next-Day.

To ensure zero waste and prove real demand, I am running a pre-launch poll:
WE NEED 25 CONFIRMED "YES" VOTES TO COMMENCE OUR FIRST PRODUCTION RUN!

Zero payment or credit card details required — just a simple click:
👍 YES, I would order this!
👎 NO, not for me.

Check out our chef-crafted boxes:
🍗 The Tunnel-Boned Roast Showstopper £79 (whole 1.8kg+ deboned free-range chicken woven in bacon lattice, feeds 6–8)
🍗 Supreme Luxury Chicken Bundle £79.50 (vacuum-sealed & blast-frozen bone-in chicken + 4 cupcakes)
🍗 Rustic Bistro Kit £45 (pancetta-wrapped thighs & legs, blast-frozen)
🍗 24h Buttermilk Chicken Fingers £28.50 Add-On / £48.00 Feast (10 jumbo fingers with signature dredge & 2 dipping glazes)
🍗 Scottish Balmoral Feast £36 / £62 (blast-frozen at -18°C for 100% food safety) & Classical French Soups

Cast your 1-click vote and tell me what you think:
👉 https://ais-pre-br7zvt5zxobwegqiluklrp-264885243421.europe-west2.run.app`;

  return (
    <div className="py-8 bg-stone-950 text-stone-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Master Market Research Campaign Banner */}
        <div className="rounded-2xl border-2 border-amber-500/60 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            
            {/* Left Col: Explainer & Threshold Statement (NO PRICES ON THRESHOLDS!) */}
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <span className="flex items-center gap-1.5 font-bold bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>Pre-Launch Market Research & Demand Survey</span>
                </span>
                <span className="text-stone-600">·</span>
                <span className="text-stone-300">By Chef TKW (41 Years Catering Elite)</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-stone-100 leading-tight">
                25 Orders Needed to Commence Production
              </h1>

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                Review our chef-prepared boxes below and simply click: <strong>Would you order this? YES or NO.</strong> 
                Zero payment, zero credit card details, and zero hassle. Just your honest interest so we know when to turn on the burners.
              </p>

              {/* Progress Tracker Card - PURE COUNT, ZERO PRICES! */}
              <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-amber-400 font-bold flex items-center gap-2">
                    <Flame className="h-4 w-4" />
                    <span>PRODUCTION THRESHOLD: {soldCount} / {totalCap} ORDERS CONFIRMED</span>
                  </span>
                  <span className="text-stone-300 font-bold">
                    {percentComplete}% of Goal
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-stone-800 rounded-full h-3.5 overflow-hidden p-0.5 border border-stone-700">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${
                      isThresholdMet 
                        ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]' 
                        : 'bg-gradient-to-r from-amber-600 to-amber-400'
                    }`}
                    style={{ width: `${percentComplete}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between text-xs font-mono text-stone-300 pt-1">
                  <span>
                    {isThresholdMet ? (
                      <strong className="text-emerald-400">✓ 25 Order Threshold Reached! Production Run is Unlocked!</strong>
                    ) : (
                      <span>
                        <strong className="text-amber-300">{thresholdRemaining} more orders needed</strong> to commence Thursday production run
                      </span>
                    )}
                  </span>
                  <span className="text-stone-400 text-[11px]">
                    No Payment · No Credit Card Required
                  </span>
                </div>
              </div>

            </div>

            {/* Right Col: Pure Validation Rules */}
            <div className="lg:w-80 shrink-0 space-y-4">
              <div className="rounded-xl border border-emerald-500/40 bg-stone-900/90 p-5 space-y-3 shadow-xl">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 font-bold uppercase">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>100% Free Demand Poll</span>
                </div>
                <div className="space-y-2.5 text-xs text-stone-300">
                  <div className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Just One Click:</strong> Simply tap YES or NO on any box you would like to eat.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>No Credit Cards:</strong> Zero payment details or billing information collected.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>25 Orders Trigger:</strong> When 25 patrons confirm interest, we prepare the ingredients and launch.</span>
                  </div>
                </div>

                {isChefMode && onOpenStartupEconomics && (
                  <button
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      onOpenStartupEconomics();
                    }}
                    className="w-full mt-2 rounded-lg border border-stone-700 bg-stone-950 hover:bg-stone-800 text-[11px] font-mono text-amber-300 py-2 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View 25-Kit Ingredients & Sourcing</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Share Online & Promotional Copy Generator (Developer Mode Only) */}
        {isChefMode && (
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <Share2 className="h-4 w-4" />
                <span>Post Online & Gather 25 Orders</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100 mt-1">
                Shareable Market Research Post Templates
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Copy and paste these pre-written messages onto your WhatsApp groups, Facebook, or Instagram to gather the 25 confirmations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* WhatsApp Template */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-400">
                  📱 WhatsApp Group / Broadcast Copy
                </span>
                <button
                  onClick={() => copyToClipboard(PROMO_COPY_WHATSAPP, 'wa')}
                  className="rounded px-2.5 py-1 text-[11px] font-mono bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'wa' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === 'wa' ? 'Copied!' : 'Copy Text'}</span>
                </button>
              </div>
              <pre className="text-[11px] font-mono text-stone-300 whitespace-pre-wrap bg-stone-900/80 p-3 rounded-lg border border-stone-800 max-h-48 overflow-y-auto">
                {PROMO_COPY_WHATSAPP}
              </pre>
            </div>

            {/* Facebook / Instagram Template */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-blue-400">
                  🌐 Facebook / Instagram Post Copy
                </span>
                <button
                  onClick={() => copyToClipboard(PROMO_COPY_FACEBOOK, 'fb')}
                  className="rounded px-2.5 py-1 text-[11px] font-mono bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey === 'fb' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === 'fb' ? 'Copied!' : 'Copy Text'}</span>
                </button>
              </div>
              <pre className="text-[11px] font-mono text-stone-300 whitespace-pre-wrap bg-stone-900/80 p-3 rounded-lg border border-stone-800 max-h-48 overflow-y-auto">
                {PROMO_COPY_FACEBOOK}
              </pre>
            </div>
          </div>
        </div>
        )}

        {/* Registered Customer Launch Alerts (Chef Mode Admin Panel) */}
        {isChefMode && (
          <div className="rounded-2xl border border-emerald-500/40 bg-stone-900/90 p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                  <UserCheck className="h-4 w-4" />
                  <span>Registered Launch Alerts (Chef Admin Vault)</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100 mt-1">
                  Customer Names &amp; Dispatch Contacts ({adminAlerts.length})
                </h3>
                <p className="text-xs text-stone-400 mt-0.5">
                  Customer contact details are isolated from the public page and readable only when signed in with Chef TKW&apos;s Google admin account.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {adminUser ? (
                  <>
                    <span className="text-xs font-mono text-stone-300">{adminUser.email}</span>
                    <button
                      type="button"
                      onClick={() => void handleAdminSignOut()}
                      className="rounded-lg border border-stone-700 bg-stone-950 hover:bg-stone-800 text-stone-300 px-3 py-1.5 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleAdminSignIn()}
                    className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-mono font-bold px-4 py-2 text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Sign In with Google to View Alerts</span>
                  </button>
                )}
              </div>
            </div>

            {adminAuthError && (
              <div className="rounded-lg border border-rose-500/40 bg-rose-950/30 p-3 text-xs font-mono text-rose-300">
                {adminAuthError}
              </div>
            )}

            {adminUser && !adminAuthError && (
              adminAlerts.length === 0 ? (
                <div className="text-xs font-mono text-stone-400 py-4 text-center">
                  No customer contact alerts registered yet. Vote tallies start at 0 until visitors click &ldquo;1 Would Buy&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
                  {adminAlerts.map((alert) => (
                    <div
                      key={alert.alertId}
                      className="rounded-xl border border-stone-800 bg-stone-950 p-3.5 space-y-1 text-xs font-mono"
                    >
                      <div className="text-amber-300 font-bold truncate">{alert.dishTitle}</div>
                      <div className="text-stone-100">
                        {alert.customerName || 'Anonymous Patron'} · <span className="text-emerald-300">{alert.contactInfo}</span>
                      </div>
                      <div className="text-[10px] text-stone-500">{alert.createdAtLabel}</div>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {/* Product Catalog with 1-Click Would Buy / Pass Voting */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold block">
                The Chef TKW Collection
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-100">
                Would You Buy These Boxes? Click &ldquo;1 Would Buy&rdquo; Below
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-stone-900 p-1 rounded-lg border border-stone-800 text-xs font-mono">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveFilter('all');
                }}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  activeFilter === 'all' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                All Products ({ALL_PREORDER_PRODUCTS.length})
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveFilter('chicken');
                }}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  activeFilter === 'chicken' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🍗 Chicken Feasts ({chickenCount})
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveFilter('soups');
                }}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  activeFilter === 'soups' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🍲 Soups ({soupsCount})
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveFilter('feasts');
                }}
                className={`px-3 py-1.5 rounded transition-colors cursor-pointer ${
                  activeFilter === 'feasts' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🥩 Feasts &amp; Patisserie ({feastsCount})
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProducts.map((product) => {
              const tally = demandTallies[product.id];
              const yesCount = tally?.yesCount ?? 0;
              const noCount = tally?.noCount ?? 0;
              const userVote = userVotes[product.id] ?? null;
              const isAlertSaved = Boolean(savedAlerts[product.id]);
              const totalVotes = yesCount + noCount;
              const approvalRate = totalVotes > 0 ? Math.round((yesCount / totalVotes) * 100) : 0;

              return (
                <div 
                  key={product.id}
                  className={`rounded-2xl border transition-all duration-300 bg-stone-900/90 overflow-hidden flex flex-col justify-between shadow-xl ${
                    userVote === 'would_buy'
                      ? 'border-emerald-500/80 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : userVote === 'pass'
                      ? 'border-stone-700/60 opacity-80'
                      : 'border-stone-800 hover:border-amber-500/40'
                  }`}
                >
                  <div>
                    {/* Hero Image */}
                    <div className="relative h-56 w-full overflow-hidden bg-stone-950">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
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
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/40" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 pr-3">
                        <span className="rounded bg-amber-500 text-stone-950 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider shadow">
                          {product.badge}
                        </span>
                        <span className="rounded bg-black/70 backdrop-blur-sm border border-white/20 text-stone-200 px-2 py-0.5 text-[10px] font-mono">
                          {product.serves}
                        </span>
                      </div>

                      {/* Vote tally pill (Starts at 0 across all dishes) */}
                      <div className="absolute bottom-3 right-3 rounded-full bg-black/80 backdrop-blur-sm border border-stone-700 px-3 py-1 text-[11px] font-mono flex items-center gap-2 tabular-nums">
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <ThumbsUp className="h-3 w-3" />
                          <span>{yesCount} Would Buy</span>
                        </span>
                        <span className="text-stone-500">·</span>
                        <span className="text-stone-400">
                          {totalVotes > 0 ? `${approvalRate}% demand` : '0 votes yet'}
                        </span>
                      </div>
                    </div>

                    {/* If Cupcake Box: 5 Thumbnail Gallery Along The Bottom of Photo */}
                    {product.id === 'cupcakes' && (
                      <div className="bg-stone-950 border-b border-stone-800 p-2.5">
                        <div className="flex items-center justify-between text-[10px] font-mono mb-1.5 px-0.5">
                          <span className="text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <span>🧁</span> 5 Signature Flavors (Tap to preview):
                          </span>
                          <span className="text-stone-300 font-semibold truncate max-w-[150px]">
                            {SIGNATURE_CUPCAKES[selectedCupcakeIdx].shortName}
                          </span>
                        </div>
                        <div className="grid grid-cols-5 gap-1.5">
                          {SIGNATURE_CUPCAKES.map((c, idx) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                kitchenAudio.playStepComplete();
                                setSelectedCupcakeIdx(idx);
                              }}
                              className={`group relative aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                                selectedCupcakeIdx === idx
                                  ? 'border-amber-400 ring-2 ring-amber-400/50 scale-105 z-10'
                                  : 'border-stone-800 opacity-70 hover:opacity-100 hover:border-stone-600'
                              }`}
                              title={c.name}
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
                              <span className="absolute bottom-0 inset-x-0 bg-black/85 text-[7px] font-mono text-center text-stone-200 truncate px-0.5">
                                {c.badge}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Card Content */}
                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-100 leading-snug">
                          {product.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-stone-300 leading-relaxed font-sans">
                          {product.subtitle}
                        </p>
                      </div>

                      {/* What's In The Box Breakdown */}
                      <div className="rounded-xl border border-stone-800 bg-stone-950/80 p-4 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                          <span className="flex items-center gap-1.5">
                            <Package className="h-3.5 w-3.5" />
                            <span>What Comes Inside The Box:</span>
                          </span>
                          <span className="text-stone-400 normal-case">{product.reheatMinutes}</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-stone-300">
                          {product.whatIsInside.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-amber-500 font-bold shrink-0 mt-0.5">▪</span>
                              <span className="leading-tight">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Allergen Tagline */}
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                        <span className="text-stone-400">Allergens:</span>
                        {product.allergens.map((alg, idx) => (
                          <span 
                            key={idx} 
                            className="bg-stone-800/80 text-stone-300 px-2 py-0.5 rounded border border-stone-700 text-[10px]"
                          >
                            {alg}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 1-Click Would Buy / Pass Interaction Zone */}
                  <div className="p-6 pt-0 border-t border-stone-800/80 bg-stone-900/40 space-y-4">
                    <div className="pt-4 flex flex-col space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-stone-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
                          <span>Would You Order This Box?</span>
                        </span>
                        <span className="text-[11px] text-stone-400 font-mono">
                          No payment needed
                        </span>
                      </div>

                      {/* Dual Voting Buttons */}
                      <div className="grid grid-cols-2 gap-3">
                        {/* 1 Would Buy Button */}
                        <button
                          type="button"
                          disabled={votingDishId === product.id}
                          onClick={() => void handleVoteYes(product.id, product.title)}
                          className={`rounded-xl py-3 px-4 font-mono font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer tabular-nums ${
                            userVote === 'would_buy'
                              ? 'bg-emerald-500 text-stone-950 ring-2 ring-emerald-300 shadow-lg'
                              : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 hover:border-emerald-500'
                          }`}
                        >
                          {userVote === 'would_buy' ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <ThumbsUp className="h-4 w-4" />
                          )}
                          <span>
                            {userVote === 'would_buy'
                              ? `Registered (${yesCount})`
                              : `1 Would Buy · ${yesCount}`}
                          </span>
                        </button>

                        {/* Pass Button */}
                        <button
                          type="button"
                          disabled={votingDishId === product.id}
                          onClick={() => void handleVoteNo(product.id, product.title)}
                          className={`rounded-xl py-3 px-4 font-mono font-medium text-xs transition-all flex items-center justify-center gap-2 cursor-pointer tabular-nums ${
                            userVote === 'pass'
                              ? 'bg-stone-800 text-stone-200 ring-2 ring-stone-600'
                              : 'bg-stone-800/50 hover:bg-stone-800 text-stone-400 border border-stone-700/60 hover:text-stone-200'
                          }`}
                        >
                          <ThumbsDown className="h-4 w-4" />
                          <span>{userVote === 'pass' ? `Passed (${noCount})` : `Pass · ${noCount}`}</span>
                        </button>
                      </div>

                      {/* Feedback Banner if voted Would Buy */}
                      {userVote === 'would_buy' && (
                        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-3.5 space-y-2.5 text-xs">
                          <div className="flex items-center justify-between gap-2 text-emerald-300 font-mono font-bold">
                            <span className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                              <span>1 Would Buy registered! Counted toward our 25-order goal.</span>
                            </span>
                            {!isAlertSaved && showNotificationPromptFor !== product.id && (
                              <button
                                type="button"
                                onClick={() => setShowNotificationPromptFor(product.id)}
                                className="text-[11px] underline text-amber-300 hover:text-amber-200 shrink-0 cursor-pointer flex items-center gap-1"
                              >
                                <Bell className="h-3 w-3" />
                                <span>Leave Contact</span>
                              </button>
                            )}
                          </div>

                          {/* Optional Contact Notification Prompt */}
                          {showNotificationPromptFor === product.id && !isAlertSaved ? (
                            <div className="pt-2 border-t border-emerald-500/20 space-y-2">
                              <span className="text-[11px] text-stone-300 block">
                                Optional: Want an alert when this dish reaches 25 orders and commences production?
                              </span>
                              <input
                                type="text"
                                value={nameInputs[product.id] || ''}
                                onChange={(e) => setNameInputs((prev) => ({ ...prev, [product.id]: e.target.value }))}
                                placeholder="Your Name (Optional)"
                                className="w-full rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 font-mono focus:border-emerald-500 focus:outline-none"
                              />
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={contactInputs[product.id] || ''}
                                  onChange={(e) => setContactInputs((prev) => ({ ...prev, [product.id]: e.target.value }))}
                                  placeholder="Your Email or UK Mobile"
                                  className="flex-1 rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 font-mono focus:border-emerald-500 focus:outline-none"
                                />
                                <button
                                  type="button"
                                  disabled={savingAlertFor === product.id}
                                  onClick={() => void handleSaveContact(product.id, product.title)}
                                  className="rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-mono font-bold px-3 py-1.5 text-xs transition-colors cursor-pointer flex items-center gap-1"
                                >
                                  <Send className="h-3 w-3" />
                                  <span>{savingAlertFor === product.id ? 'Saving...' : 'Save'}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setShowNotificationPromptFor(null)}
                                  className="rounded-lg border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-400 px-2 py-1.5 text-xs transition-colors cursor-pointer"
                                >
                                  Skip
                                </button>
                              </div>
                              {alertErrors[product.id] && (
                                <span className="text-[11px] text-rose-400 font-mono block">
                                  {alertErrors[product.id]}
                                </span>
                              )}
                            </div>
                          ) : isAlertSaved ? (
                            <span className="text-[11px] text-emerald-400 block font-mono">
                              ✓ Saved! We&apos;ll notify you when this dish commences production.
                            </span>
                          ) : null}
                        </div>
                      )}

                      {/* Feedback Banner if voted Pass */}
                      {userVote === 'pass' && (
                        <div className="rounded-xl border border-stone-800 bg-stone-950 p-3 text-xs text-stone-400 flex items-center gap-2">
                          <Check className="h-4 w-4 text-stone-500 shrink-0" />
                          <span>Thanks for your honest feedback! You can still switch to &ldquo;1 Would Buy&rdquo; anytime.</span>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout: What Happens Once 25 Orders are Hit */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-400 font-bold uppercase">
            <Truck className="h-4 w-4" />
            <span>The Production Flow Explained</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100">
            How The Small-Batch Production Cycle Works
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-4xl">
            1. <strong>Demand Confirmed:</strong> We collect 25 pre-order confirmations online.<br />
            2. <strong>Fresh Sourcing:</strong> Once 25 is reached, we procure fresh Ayrshire potatoes, leeks, and dairy at wholesale.<br />
            3. <strong>Thursday Batch Cook:</strong> Soups are simmered, blast-chilled, Cryovac sealed, and paired with par-baked sourdough boules.<br />
            4. <strong>Friday Nationwide DHL Arrival:</strong> Packed with 48-hour sub-4°C Woolcool liners and delivered straight to doorsteps nationwide.
          </p>
        </div>

      </div>
    </div>
  );
};
