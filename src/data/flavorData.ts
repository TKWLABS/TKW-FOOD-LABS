import { FlavorEmergency, IngredientAffinity } from '../types/culinary';

export const FLAVOR_EMERGENCIES: FlavorEmergency[] = [
  {
    id: 'salty',
    issue: 'Dish is Way Too Salty',
    symptom: 'Stings the palate, masks delicate flavors, leaves harsh lingering thirst.',
    culinaryCause: 'Over-reduction of salted stock, heavy-handed pinch, or salty ingredients (anchovies, bacon, pecorino) compounded.',
    immediateActions: [
      {
        step: '1. Dilute with unsalted liquid',
        science: 'Direct volumetric dilution lowers ion concentration (sodium chloride).',
        amount: 'Add 1/4 to 1/2 cup unsalted broth, water, or crushed canned tomatoes.'
      },
      {
        step: '2. Coat with Dairy or Fat',
        science: 'Lipids and milk fats coat taste receptors on the tongue, creating a physical barrier that dulls sodium perception.',
        amount: 'Stir in 2 tbsp heavy cream, unsalted butter, crème fraîche, or mascarpone.'
      },
      {
        step: '3. Add Acid & Fresh Herbs',
        science: 'Citric or acetic acid distracts sensory neurons, brightening perceived balance without altering chemical sodium.',
        amount: '1-2 tsp fresh lemon juice or sherry vinegar.'
      },
      {
        step: '4. Expand Starch / Bulk',
        science: 'Adding unsalted cooked beans, noodles, or roasted cubed potatoes absorbs salted liquid evenly throughout the volume.',
        amount: 'Add 1 cup cooked unsalted cannellini beans or diced potato.'
      }
    ],
    whatNotToDo: 'Do NOT throw a raw peeled potato into the pot hoping it will magically "suck out all the salt"—food lab testing shows potatoes absorb equal proportions of water and salt, leaving salinity unchanged unless you add fresh water too.',
    exampleDish: 'Oversalted beef stew, salty marinara sauce, reduced pan glaze'
  },
  {
    id: 'acidic',
    issue: 'Too Acidic / Piercingly Sour',
    symptom: 'Causes mouth puckering, burning in throat, aggressive metallic or vinegar sharpness.',
    culinaryCause: 'Canned tomato acidity, too much vinegar or citrus added early in reduction.',
    immediateActions: [
      {
        step: '1. Chemical Neutralization with Baking Soda',
        science: 'Sodium bicarbonate is an alkaline base ($pH \\approx 8.3$) that chemically reacts with citric/acetic acid to produce neutral water and $CO_2$ gas bubbles.',
        amount: 'Add 1/8 teaspoon baking soda. The pot will fizz gently. Stir and taste.'
      },
      {
        step: '2. Mount with Cold Unsalted Butter',
        science: 'Fat emulsion coats tastebuds and softens the sharp perception of proton ions ($H^+$).',
        amount: 'Vigorously whisk in 2 tablespoons cold cubed butter.'
      },
      {
        step: '3. Introduce Deep Natural Sweetness',
        science: 'Caramelized sweetness acts as a sensory counterbalance, rounding the sharp front-of-mouth acid.',
        amount: '1 tsp dark brown sugar, honey, or a tablespoon of caramelized shallots.'
      }
    ],
    whatNotToDo: 'Do not simply dump white table sugar into tomato sauce without testing a pinch of baking soda first—you will end up with sweet-and-sour ketchup instead of rich sauce.',
    exampleDish: 'San Marzano tomato sauce, lemon piccata, vinaigrette reduction'
  },
  {
    id: 'bitter',
    issue: 'Harshly Bitter / Burnt Edge',
    symptom: 'Sharp back-of-tongue acrid taste, drying astringency.',
    culinaryCause: 'Over-charred garlic, scorched fond at base of pan, or overly tannic herbs/greens (kale, chicory, dried herbs boiled too long).',
    immediateActions: [
      {
        step: '1. Counteract with a Pinch of Salt',
        science: 'Sodium ions physically bind to human bitter taste receptors (TAS2Rs) and suppress bitter signal transmission to the brain.',
        amount: 'Start with 1/4 tsp fine sea salt.'
      },
      {
        step: '2. Introduce Sweetness & Fat Synergy',
        science: 'Sweetness neutralizes the perceived bitterness while fats mask volatile astringent compounds.',
        amount: '1 tsp maple syrup, honey, or heavy cream.'
      },
      {
        step: '3. Fresh Citrus Zest or Acidity',
        science: 'Bright acid redirects attention away from heavy tannic compounds.',
        amount: 'Juice of 1/2 lime or orange.'
      }
    ],
    whatNotToDo: 'If you scorched garlic black at the bottom of the pan, DO NOT scrape the bottom! Pour the liquid carefully into a fresh pan and leave the burnt fond behind. Scorched carbon cannot be chemically rescued once dissolved.',
    exampleDish: 'Burnt garlic soup base, bitter brassica braise, over-extracted coffee reduction'
  },
  {
    id: 'spicy',
    issue: 'Fiery Heat Overload (Too Spicy)',
    symptom: 'Intense capsicum burn, numb lips, sweating, overwhelming heat.',
    culinaryCause: 'Chili seeds, excessive cayenne, or unexpectedly fiery jalapeños/habaneros.',
    immediateActions: [
      {
        step: '1. Add Casein-Rich Dairy',
        science: 'Capsaicin is a fat-soluble, hydrophobic molecule. Casein (milk protein) acts like detergent, binding to capsaicin and washing it away from TRPV1 pain receptors.',
        amount: 'Stir in 3-4 tbsp whole milk Greek yogurt, sour cream, coconut milk, or cheese.'
      },
      {
        step: '2. Introduce Sugar or Honey',
        science: 'Sweetness competes with heat signaling in brain pathways, tempering the burn perception.',
        amount: '1-2 tbsp honey, brown sugar, or sweet fruit purée.'
      },
      {
        step: '3. Increase Starch Buffer',
        science: 'Rice, potatoes, or bread absorb capsaicin-laden oils and dilute each mouthful.',
        amount: 'Serve over generous steamed jasmine rice or fold in cooked potatoes.'
      }
    ],
    whatNotToDo: 'Never chug ice water! Capsaicin is an oil. Water spreads the capsaicin oil around the oral cavity, intensifying the total surface burn.',
    exampleDish: 'Fiery Thai curry, runaway chili con carne, spicy arrabbiata'
  },
  {
    id: 'broken-sauce',
    issue: 'Broken Sauce / Emulsion Separated',
    symptom: 'Oily slick on top, grainy curdled solids on bottom, water separated from fat.',
    culinaryCause: 'Sauce got too hot, fat was whisked in too fast, or acid levels dropped too low to maintain suspension.',
    immediateActions: [
      {
        step: '1. The Ice Cube / Cold Water Whisk (Warm Emulsions)',
        science: 'Cooling the liquid allows emulsifier proteins to reorganize and bridge fat and water droplets.',
        amount: 'Take off heat, drop in 1 ice cube or 1 tsp ice-cold water, whisk vigorously.'
      },
      {
        step: '2. The Fresh Yolk Reset (Hollandaise/Béarnaise/Mayo)',
        science: 'Egg yolk lecithin contains powerful amphiphilic molecules that grab water with one end and fat with the other.',
        amount: 'Whisk 1 fresh egg yolk with 1 tsp warm water in clean bowl, then slowly trickle the broken sauce into the fresh yolk while whisking.'
      },
      {
        step: '3. Immersion Blender Vortex Rescue',
        science: 'High shear force (10,000+ RPM) mechanically pulverizes fat globules into microscopic droplets suspended in water.',
        amount: 'Place stick blender at bottom of jar, run on high for 15 seconds without moving, then slowly pull up.'
      }
    ],
    whatNotToDo: 'Do not continue boiling or cooking a broken sauce—excess heat further denatures the proteins, locking the separation forever.',
    exampleDish: 'Broken hollandaise, split vinaigrette, curdled pan cream sauce'
  },
  {
    id: 'bland',
    issue: 'Dish Tastes Flat, Muddy, or Bland',
    symptom: 'Food tastes like "stuff" rather than having distinct lively flavors; lacks craveable depth.',
    culinaryCause: 'Almost always a lack of ACID or FINISHING SALT (not cooking salt), or missing umami/glutamate foundation.',
    immediateActions: [
      {
        step: '1. The Acid Test (90% of the time it is not salt)',
        science: 'Acid stimulates saliva production, spreading volatile flavor molecules over the retronasal passage.',
        amount: 'Add 1/2 tsp fresh lemon juice, sherry vinegar, or red wine vinegar. Taste immediately.'
      },
      {
        step: '2. Add Glutamate Depth (Umami Bomb)',
        science: 'Free glutamates and inosinates trigger T1R1+T1R3 umami receptors, giving rich mouthfeel.',
        amount: '1 tsp tamari/soy sauce, 1/2 tsp fish sauce, 1 tsp tomato paste, or a grated parmesan rind.'
      },
      {
        step: '3. Finishing Salt (Flaky Sea Salt)',
        science: 'Undissolved salt crystals on food create pleasant micro-bursts of salinity on the tongue.',
        amount: 'Sprinkle flaky Maldon salt right before serving.'
      }
    ],
    whatNotToDo: 'Do not just dump dried herbs into a finished stew—dried herbs taste dusty unless bloomed in hot fat for several minutes.',
    exampleDish: 'Vegetable soup, lentil stew, chicken soup, tomato pasta'
  }
];

export const INGREDIENT_AFFINITIES: IngredientAffinity[] = [
  {
    id: 'salmon',
    name: 'Atlantic Salmon',
    category: 'Protein',
    primaryPairings: ['Dill', 'Lemon', 'Dijon Mustard', 'Cucumber', 'Capers', 'Asparagus'],
    surprisePairings: ['Miso & Maple', 'Pomegranate Molasses', 'Fennel & Grapefruit'],
    flavorBridge: 'Rich fatty fish with high omega-3 requires bright, sharp acidity (citric or acetic) or pungent herbal terpenes (dill, tarragon) to cut through richness.',
    culinaryPrinciple: 'Fat + Acid Balance: Rich oiliness is balanced by volatile terpene aromatics.',
    classicDish: 'Crisp skin pan salmon with lemon-caper brown butter and shaved fennel slaw.'
  },
  {
    id: 'fennel',
    name: 'Fennel Bulb & Fronds',
    category: 'Produce',
    primaryPairings: ['Orange & Citrus', 'Pork', 'Pernod / Anise', 'Parmesan', 'Olive Oil'],
    surprisePairings: ['Dark Chocolate', 'Green Apple', 'Goat Cheese & Honey'],
    flavorBridge: 'Anethole compounds provide natural sweet licorice notes that pair magnificently with savory fats and bright citrus oils.',
    culinaryPrinciple: 'Aromatic Sweetness: Natural sugars caramelize deeply while anethole harmonizes with pork and shellfish.',
    classicDish: 'Shaved raw fennel with blood orange, kalamata olives, and pecorino.'
  },
  {
    id: 'pork',
    name: 'Pork (Chops, Belly, Shoulder)',
    category: 'Protein',
    primaryPairings: ['Apple / Cider', 'Sage', 'Rosemary', 'Mustard', 'Garlic', 'Fennel'],
    surprisePairings: ['Prunes / Dates', 'Coffee Rub', 'Kimchi & Honey'],
    flavorBridge: 'Pork has a naturally mild, sweet fat profile that excels when paired with tart malic acid (apples) or piney resins (sage/rosemary).',
    culinaryPrinciple: 'Sweet-Savory Synergy: Fruit acids slice through gelatin and saturated fats.',
    classicDish: 'Brined pork chop seared in cast iron with browned butter, fried sage, and honey-roasted apples.'
  },
  {
    id: 'mushroom',
    name: 'Wild & Cultivated Mushrooms',
    category: 'Produce',
    primaryPairings: ['Thyme', 'Garlic', 'Shallots', 'Butter', 'Sherry', 'Parmesan'],
    surprisePairings: ['Tarragon', 'Dark Soy & Balsamic', 'Blue Cheese & Walnuts'],
    flavorBridge: 'Loaded with natural glutamates and guanylate ribonucleotides. When browned via Maillard reaction, flavor multiplies 8x.',
    culinaryPrinciple: 'Synergistic Umami: Free amino acids boost perceived savoriness across the whole dish.',
    classicDish: 'Pan-roasted chanterelles with thyme, shallots, deglazed with dry sherry and mounted with cold butter.'
  },
  {
    id: 'goat-cheese',
    name: 'Fresh Chèvre / Goat Cheese',
    category: 'Dairy & Fats',
    primaryPairings: ['Beets', 'Honey', 'Walnuts', 'Thyme', 'Fresh Figs', 'Arugula'],
    surprisePairings: ['Black Pepper & Strawberry', 'Roasted Garlic & Lemon', 'Pistachio'],
    flavorBridge: 'Caproic and caprylic fatty acids give goat milk its signature tangy grassy funk, which begs for floral nectar (honey) and sweet roots (beets).',
    culinaryPrinciple: 'Acid-Sweet Counterpoint: Tangy chalky curd softens under warm honey and roasted earthiness.',
    classicDish: 'Roasted golden and red beets with whipped chèvre, toasted pistachios, and wildflower honey.'
  },
  {
    id: 'duck',
    name: 'Duck Breast & Confit',
    category: 'Protein',
    primaryPairings: ['Orange', 'Cherries', 'Star Anise', 'Port Wine', 'Rosemary', 'Parsnips'],
    surprisePairings: ['Five-Spice & Plum', 'Dark Chocolate & Blackberry', 'Smoked Tea'],
    flavorBridge: 'Dark gaminess and thick subcutaneous fat layer require deep tannins, anthocyanins (dark berries), and warm wood spices.',
    culinaryPrinciple: 'Deep Fruit & Tannin Pairing: Rich waterfowl pairs like red game meat with tart stone fruit reductions.',
    classicDish: 'Pan-roasted duck breast with crispy crosshatch skin, sour cherry and port reduction.'
  },
  {
    id: 'miso',
    name: 'Fermented Miso Paste (White & Red)',
    category: 'Pantry / Umami',
    primaryPairings: ['Butter', 'Eggplant', 'Ginger', 'Scallions', 'Sesame Oil', 'Mirin'],
    surprisePairings: ['Caramel / Brown Butter', 'Corn on the Cob', 'Sweet Potato & Lime'],
    flavorBridge: 'Koji mold breakdown yields high concentrations of free amino acids and sweet maltose. Whisking into butter creates an umami glaze for vegetables and fish.',
    culinaryPrinciple: 'Fermentation Depth: Salty, savory, and sweet in equal measures.',
    classicDish: 'Miso-glazed broiled eggplant (Nasu Dengaku) or sweet corn sautéed with miso butter.'
  },
  {
    id: 'lemon',
    name: 'Fresh Lemon & Zest',
    category: 'Produce',
    primaryPairings: ['Garlic', 'Parsley', 'Extra Virgin Olive Oil', 'Butter', 'Capers', 'Fish'],
    surprisePairings: ['Cardamom', 'Vanilla & Sea Salt', 'Anchovy & Rosemary'],
    flavorBridge: 'Juice contains high citric acid ($pH \\approx 2.2$) that excites salivary glands; peel contains limonene essential oils with floral aroma without sourness.',
    culinaryPrinciple: 'Dual Action (Juice vs Zest): Zest for volatile perfumes, juice for palate cleansing brightness.',
    classicDish: 'Gremolata (lemon zest, minced garlic, flat parsley) over braised osso buco or roast vegetables.'
  }
];
