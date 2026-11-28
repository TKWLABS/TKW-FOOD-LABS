import { PanPreset } from '../types/culinary';

export const PAN_PRESETS: PanPreset[] = [
  {
    id: 'round-8',
    name: '8-inch Round Cake Pan',
    shape: 'round',
    dimensions: '8" × 2"',
    diameterInches: 8,
    depthInches: 2,
    areaSqInches: 50.27, // pi * 4^2
    approxVolumeCups: 6
  },
  {
    id: 'round-9',
    name: '9-inch Round Cake Pan',
    shape: 'round',
    dimensions: '9" × 2"',
    diameterInches: 9,
    depthInches: 2,
    areaSqInches: 63.62, // pi * 4.5^2
    approxVolumeCups: 8
  },
  {
    id: 'square-8',
    name: '8×8-inch Square Baking Pan',
    shape: 'square',
    dimensions: '8" × 8" × 2"',
    widthInches: 8,
    lengthInches: 8,
    depthInches: 2,
    areaSqInches: 64,
    approxVolumeCups: 8
  },
  {
    id: 'square-9',
    name: '9×9-inch Square Baking Pan',
    shape: 'square',
    dimensions: '9" × 9" × 2"',
    widthInches: 9,
    lengthInches: 9,
    depthInches: 2,
    areaSqInches: 81,
    approxVolumeCups: 10
  },
  {
    id: 'rect-9x13',
    name: '9×13-inch Oblong / Quarter Sheet',
    shape: 'rectangular',
    dimensions: '9" × 13" × 2"',
    widthInches: 9,
    lengthInches: 13,
    depthInches: 2,
    areaSqInches: 117,
    approxVolumeCups: 14
  },
  {
    id: 'loaf-8x4',
    name: 'Standard Loaf Pan (8½×4½")',
    shape: 'loaf',
    dimensions: '8½" × 4½" × 2½"',
    widthInches: 4.5,
    lengthInches: 8.5,
    depthInches: 2.5,
    areaSqInches: 38.25,
    approxVolumeCups: 6
  },
  {
    id: 'springform-9',
    name: '9-inch Springform Pan',
    shape: 'round',
    dimensions: '9" × 3"',
    diameterInches: 9,
    depthInches: 3,
    areaSqInches: 63.62,
    approxVolumeCups: 10
  },
  {
    id: 'bundt-10',
    name: '10-inch Bundt Tube Pan',
    shape: 'bundt',
    dimensions: '10" × 3½"',
    diameterInches: 10,
    depthInches: 3.5,
    areaSqInches: 78.5,
    approxVolumeCups: 12
  }
];

export interface RecipeIngredientItem {
  id: string;
  name: string;
  baseAmount: number;
  unit: string;
  bakersPercentage?: number; // % relative to flour
}

export interface RecipeSample {
  id: string;
  name: string;
  originalPanId: string;
  notes: string;
  ingredients: RecipeIngredientItem[];
}

export const SAMPLE_RECIPES: RecipeSample[] = [
  {
    id: 'vanilla-sponge',
    name: 'Classic Sponge / Birthday Cake',
    originalPanId: 'round-8',
    notes: 'Base recipe for one 8" layer cake. Multiply for 2 or 3 layers.',
    ingredients: [
      { id: 'flour', name: 'All-Purpose Flour', baseAmount: 200, unit: 'g', bakersPercentage: 100 },
      { id: 'sugar', name: 'Granulated Sugar', baseAmount: 200, unit: 'g', bakersPercentage: 100 },
      { id: 'butter', name: 'Unsalted Butter (softened)', baseAmount: 200, unit: 'g', bakersPercentage: 100 },
      { id: 'eggs', name: 'Whole Large Eggs (~50g ea)', baseAmount: 3, unit: 'eggs', bakersPercentage: 75 },
      { id: 'baking-powder', name: 'Baking Powder', baseAmount: 8, unit: 'g', bakersPercentage: 4 },
      { id: 'salt', name: 'Fine Sea Salt', baseAmount: 2, unit: 'g', bakersPercentage: 1 },
      { id: 'milk', name: 'Whole Milk', baseAmount: 30, unit: 'ml', bakersPercentage: 15 }
    ]
  },
  {
    id: 'fudgy-brownies',
    name: 'Salted Dark Chocolate Brownies',
    originalPanId: 'square-8',
    notes: 'Dense, glossy-crusted fudge brownies.',
    ingredients: [
      { id: 'chocolate', name: '70% Dark Chocolate', baseAmount: 170, unit: 'g' },
      { id: 'butter', name: 'Unsalted Butter', baseAmount: 115, unit: 'g' },
      { id: 'sugar', name: 'Granulated Sugar', baseAmount: 200, unit: 'g' },
      { id: 'brown-sugar', name: 'Light Brown Sugar', baseAmount: 50, unit: 'g' },
      { id: 'eggs', name: 'Large Eggs', baseAmount: 2, unit: 'eggs' },
      { id: 'flour', name: 'All-Purpose Flour', baseAmount: 65, unit: 'g' },
      { id: 'cocoa', name: 'Dutch Process Cocoa Powder', baseAmount: 30, unit: 'g' },
      { id: 'salt', name: 'Flaky Sea Salt', baseAmount: 3, unit: 'g' }
    ]
  },
  {
    id: 'sourdough-focaccia',
    name: 'High-Hydration Rosemary Focaccia',
    originalPanId: 'rect-9x13',
    notes: 'Crisp bottom, airy crumb, extra virgin olive oil crust.',
    ingredients: [
      { id: 'flour', name: 'Bread Flour (High Protein)', baseAmount: 400, unit: 'g', bakersPercentage: 100 },
      { id: 'water', name: 'Lukewarm Water', baseAmount: 330, unit: 'g', bakersPercentage: 82.5 },
      { id: 'starter', name: 'Active Sourdough Starter', baseAmount: 80, unit: 'g', bakersPercentage: 20 },
      { id: 'salt', name: 'Fine Sea Salt', baseAmount: 8, unit: 'g', bakersPercentage: 2 },
      { id: 'olive-oil', name: 'Extra Virgin Olive Oil (pan & dimples)', baseAmount: 40, unit: 'ml', bakersPercentage: 10 }
    ]
  }
];
