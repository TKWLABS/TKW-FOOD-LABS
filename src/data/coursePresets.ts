import { MealPreset } from '../types/culinary';

export const MEAL_PRESETS: MealPreset[] = [
  {
    id: 'sunday-roast-chicken',
    title: 'Sunday Roast Chicken Feast',
    description: 'Whole crisp roast chicken, crispy duck fat roast potatoes, sautéed garlic haricots verts, and rich pan-dripping jus.',
    totalDurationMinutes: 80,
    dishes: [
      {
        id: 'chicken',
        name: 'Whole Spatchcock Chicken',
        appliance: 'Oven',
        durationMinutes: 45,
        restingMinutes: 15,
        instructions: 'Roast at 425°F (220°C) until breast hits 160°F / thigh hits 175°F. Rest 15 min under foil tent before carving.',
        startOffsetMinutes: 60 // 60 min before dinner (45 cook + 15 rest = T-0)
      },
      {
        id: 'potatoes',
        name: 'Crispy Roasted Herb Potatoes',
        appliance: 'Oven',
        durationMinutes: 45,
        restingMinutes: 0,
        instructions: 'Parboil with baking soda, shake rough, roast in preheated hot fat at 425°F on lower rack. Flip at minute 30.',
        startOffsetMinutes: 45
      },
      {
        id: 'green-beans',
        name: 'Sautéed Garlic Haricots Verts',
        appliance: 'Stovetop',
        durationMinutes: 8,
        restingMinutes: 0,
        instructions: 'High-heat blister in cast iron with olive oil, finish with minced garlic, lemon zest, and toasted almonds.',
        startOffsetMinutes: 8
      },
      {
        id: 'pan-jus',
        name: 'Pan Dripping Shallot Jus',
        appliance: 'Stovetop',
        durationMinutes: 10,
        restingMinutes: 0,
        instructions: 'Deglaze roasting pan with dry white wine and chicken stock while chicken is resting. Whisk cold butter.',
        startOffsetMinutes: 12
      }
    ]
  },
  {
    id: 'crispy-salmon-dinner',
    title: 'Pan-Seared Salmon & Lemon Orzo',
    description: 'Crispy skin salmon fillets, brown butter lemon orzo with peas, and blistered asparagus.',
    totalDurationMinutes: 30,
    dishes: [
      {
        id: 'orzo',
        name: 'Lemon Herb Butter Orzo',
        appliance: 'Stovetop',
        durationMinutes: 20,
        restingMinutes: 2,
        instructions: 'Simmer orzo in chicken broth for 12 min, fold in parmesan, sweet peas, lemon juice, and chopped dill.',
        startOffsetMinutes: 22
      },
      {
        id: 'asparagus',
        name: 'Roasted Tender Asparagus',
        appliance: 'Oven',
        durationMinutes: 14,
        restingMinutes: 0,
        instructions: 'Toss with olive oil, sea salt, pepper. Roast at 400°F (200°C) until tips are tender-crisp.',
        startOffsetMinutes: 14
      },
      {
        id: 'salmon',
        name: 'Crisp-Skin Atlantic Salmon',
        appliance: 'Stovetop',
        durationMinutes: 8,
        restingMinutes: 3,
        instructions: 'Sear skin-down in smoking stainless steel or cast iron for 5 min (press flat). Flip and cook 2 min.',
        startOffsetMinutes: 11
      }
    ]
  },
  {
    id: 'steakhouse-night',
    title: 'Ribeye Steakhouse Dinner',
    description: 'Thick-cut reverse-seared ribeye, silky pomme purée, and creamed spinach with nutmeg.',
    totalDurationMinutes: 60,
    dishes: [
      {
        id: 'potatoes-puree',
        name: 'Silky Pomme Purée',
        appliance: 'Stovetop',
        durationMinutes: 35,
        restingMinutes: 0,
        instructions: 'Boil Yukon Golds, pass through ricer, mount with warm heavy cream and cold cubed butter.',
        startOffsetMinutes: 40
      },
      {
        id: 'ribeye',
        name: 'Bone-In Ribeye (Reverse Sear)',
        appliance: 'Oven',
        durationMinutes: 35,
        restingMinutes: 10,
        instructions: 'Low oven at 250°F until internal reaches 118°F. Hard sear 90s/side in smoking cast iron with thyme butter.',
        startOffsetMinutes: 50
      },
      {
        id: 'creamed-spinach',
        name: 'Steakhouse Creamed Spinach',
        appliance: 'Stovetop',
        durationMinutes: 10,
        restingMinutes: 0,
        instructions: 'Blanch and squeeze spinach bone-dry. Fold into shallot, heavy cream, garlic, and freshly grated nutmeg.',
        startOffsetMinutes: 10
      }
    ]
  }
];
