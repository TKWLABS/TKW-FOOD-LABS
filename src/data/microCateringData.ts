import { ChefProfile } from '../types/microCatering';

export const UK_STATUTORY_ALLERGENS = [
  'Gluten / Wheat',
  'Dairy / Milk',
  'Eggs',
  'Tree Nuts',
  'Peanuts',
  'Soybeans',
  'Sesame Seeds',
  'Fish',
  'Crustaceans',
  'Molluscs',
  'Celery',
  'Mustard',
  'Lupin',
  'Sulphites'
];

export const INITIAL_CHEFS: ChefProfile[] = [
  {
    id: 'chef-maria',
    name: 'Maria Santos',
    brandName: 'Sugar & Spire Bakehouse',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80',
    area: 'Hackney, East London',
    postcodePrefix: 'E8',
    cuisineTags: ['Custom Tiered Cakes', 'Celebration Baking', 'Botanical Pastries', 'Dessert Tables'],
    bio: 'Former pastry chef turned micro-baker. Handcrafted custom tiered cakes with edible botanical finishes and constellation piping from my council-inspected kitchen in Hackney.',
    hygieneRating: 5,
    councilRegistrationNo: 'FSA-LBH-2024-9182',
    councilName: 'London Borough of Hackney Council',
    hygieneCertificateExpiry: '2026-11-15',
    allergenDisclaimersSigned: true,
    insuranceVerified: true,
    weeklySlotCapacity: 4,
    bookedSlotsThisWeek: 2, // 2 slots left!
    isAcceptingOrders: true,
    priceRange: '£45 – £120',
    specialtyDishes: [
      {
        id: 'space-cake',
        title: 'Cosmic & Space-Themed Tiered Celebration Cake',
        price: 65,
        description: 'Two-tier velvet sponge with midnight galaxy buttercream, constellation gold leaf piping, and dark chocolate ganache center. Serves 15–18.',
        serves: 15,
        imageUrl: '/images/artisan_space_cake_1791379652852.jpg',
        leadTimeDays: 3
      },
      {
        id: 'botanical-sponge',
        title: 'Earl Grey & Blackberry Botanical Layer Cake',
        price: 55,
        description: 'Infused sponge with organic blackberry compote and pressed edible violas. Serves 12–14.',
        serves: 12,
        leadTimeDays: 2
      }
    ]
  },
  {
    id: 'chef-tariq',
    name: 'Tariq Al-Mansoor',
    brandName: 'Heritage Spice & Hearth',
    avatar: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=200&q=80',
    area: 'Islington & Highbury',
    postcodePrefix: 'N1',
    cuisineTags: ['Heritage Dum Pukht Biryani', 'Clay Oven Skewers', 'Feast Platters'],
    bio: 'Slow-cooked North Indian and Hyderabadi feast platters prepared in small batches using whole toasted spices and sealed dough pots (dum).',
    hygieneRating: 5,
    councilRegistrationNo: 'FSA-ISL-2023-7419',
    councilName: 'Islington Borough Council',
    hygieneCertificateExpiry: '2027-02-28',
    allergenDisclaimersSigned: true,
    insuranceVerified: true,
    weeklySlotCapacity: 3,
    bookedSlotsThisWeek: 1, // 2 slots left!
    isAcceptingOrders: true,
    priceRange: '£80 – £180',
    specialtyDishes: [
      {
        id: 'biryani-feast',
        title: 'Royal Dum Biryani & Charred Seekh Platter for 15',
        price: 110,
        description: 'Aged basmati infused with Iranian saffron, caramelized shallots, mint raita, and spiced tender skewers. Serves 12–15.',
        serves: 15,
        imageUrl: '/images/micro_catering_platters_1791379666306.jpg',
        leadTimeDays: 2
      }
    ]
  },
  {
    id: 'chef-chloe',
    name: 'Chloe Bennett',
    brandName: 'Sourdough & Pantry Co',
    avatar: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=200&q=80',
    area: 'Brixton & Herne Hill',
    postcodePrefix: 'SW9',
    cuisineTags: ['Artisanal Focaccia Boards', 'Savory Seasonal Tarts', 'Office Grazing'],
    bio: 'Slow-fermented focaccia slabs and heirloom vegetable quiches for neighborhood garden parties and casual studio catering.',
    hygieneRating: 5,
    councilRegistrationNo: 'FSA-LAM-2024-3201',
    councilName: 'Lambeth London Borough Council',
    hygieneCertificateExpiry: '2026-09-30',
    allergenDisclaimersSigned: true,
    insuranceVerified: true,
    weeklySlotCapacity: 3,
    bookedSlotsThisWeek: 3, // FULLY BOOKED -> Auto-hidden from search!
    isAcceptingOrders: false,
    priceRange: '£50 – £110',
    specialtyDishes: [
      {
        id: 'focaccia-graze',
        title: 'Rosemary & Heirloom Tomato Focaccia Board',
        price: 60,
        description: 'Extra virgin olive oil dough with blistered tomatoes, garlic confit, and whipped herb ricotta pot.',
        serves: 16,
        leadTimeDays: 2
      }
    ]
  },
  {
    id: 'chef-amara',
    name: 'Amara Okafor',
    brandName: 'Lagos Hearth & Soul',
    avatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=200&q=80',
    area: 'Peckham & Camberwell',
    postcodePrefix: 'SE15',
    cuisineTags: ['Smoky Party Jollof', 'Suya Skewers', 'West African Feasts'],
    bio: 'Authentic firewood-infused smoky jollof rice, tender peppered beef, and golden plantains crafted in traditional cast pans.',
    hygieneRating: 5,
    councilRegistrationNo: 'FSA-SWK-2024-1104',
    councilName: 'Southwark Borough Council',
    hygieneCertificateExpiry: '2027-04-12',
    allergenDisclaimersSigned: true,
    insuranceVerified: true,
    weeklySlotCapacity: 5,
    bookedSlotsThisWeek: 3, // 2 slots left!
    isAcceptingOrders: true,
    priceRange: '£75 – £160',
    specialtyDishes: [
      {
        id: 'jollof-platter',
        title: 'Signature Smoky Jollof Party Chafing Set for 20',
        price: 120,
        description: 'Full chafing set with long-grain parboiled rice cooked in rich habanero-tomato reduction, 20 glazed suya beef skewers, fried plantains, and slaw.',
        serves: 20,
        leadTimeDays: 2
      }
    ]
  }
];

export const INITIAL_ORDERS: any[] = [
  {
    id: 'ORD-8821',
    buyerName: 'David K.',
    buyerContact: '+44 7700 900142',
    rawRequestPrompt: 'I need a custom tiered birthday cake for 15 people this Saturday, theme is space, budget £60.',
    targetCategory: 'Custom Tiered Cakes',
    portionCount: 15,
    targetDate: 'This Saturday, 2:00 PM',
    budgetBudgetPounds: 65,
    status: 'Chef Pending',
    matchedChefId: 'chef-maria',
    escrowDepositLocked: false,
    chefAccepted: false,
    specSheet: {
      orderTicketId: 'TKT-2026-8821',
      createdAt: '2026-10-07 09:30',
      eventDate: 'Saturday, 14:00',
      deliveryTimeWindow: '13:00 - 14:00',
      fulfillmentType: 'Kitchen Collection',
      postcodeOrAddress: 'Hackney E8 (Collection from Chef Maria)',
      portionCount: 15,
      foodDescription: 'Custom 2-tier space-themed celebration sponge cake with cosmic constellation piping and navy velvet crumb.',
      themeNotes: 'Child space/astronomy birthday party. Needs "Happy 8th Birthday Leo" plaque.',
      declaredAllergies: ['Contains Gluten', 'Contains Dairy', 'Nut-Free Kitchen requested'],
      financials: {
        totalQuote: 65,
        escrowDeposit50Pct: 32.50,
        balanceDueOnHandover: 32.50,
        platformFeePct: 8
      },
      kitchenPrepChecklist: [
        'Bake 8" bottom tier and 6" top tier velvet vanilla sponges (Friday)',
        'Whip navy galaxy Swiss meringue buttercream with edible gold stars (Friday PM)',
        'Assemble and chill internal dowels (Saturday 08:00)',
        'Pipe constellations & set in reinforced cake carrier box (Saturday 11:00)'
      ],
      allergenSafetySignoff: true,
      structuredJsonPayload: {
        order_id: 'ORD-8821',
        category: 'bakery_bespoke',
        portions: 15,
        event_timestamp: '2026-10-10T14:00:00Z',
        dietary: { nut_free: true, vegan: false, gluten_free: false },
        pricing: { total_gbp: 65, deposit_gbp: 32.50, status: 'escrow_hold' }
      }
    }
  }
];
