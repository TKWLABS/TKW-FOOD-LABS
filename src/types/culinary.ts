export interface ConceptIdea {
  id: string;
  title: string;
  category: 'Timing & Orchestration' | 'Flavor Science' | 'Baking & Scaling' | 'Workflow & UX' | 'Inventory & Leftovers';
  tagline: string;
  problemSummary: string;
  whyChatbotsFail: string;
  coreMechanism: string;
  keyFeatures: string[];
  techStackRecommendation: string[];
  hasLiveDemo: boolean;
  demoTabId?: 'conductor' | 'doctor' | 'scaler' | 'matrix';
}

export interface DishStep {
  id: string;
  name: string;
  durationMinutes: number;
  appliance: 'Oven' | 'Stovetop' | 'Prep Counter' | 'Resting Board' | 'Grill' | 'Sous Vide';
  instruction: string;
  criticalNotice?: string;
}

export interface TimedCourse {
  id: string;
  name: string;
  appliance: 'Oven' | 'Stovetop' | 'Board' | 'Grill';
  durationMinutes: number;
  restingMinutes: number;
  instructions: string;
  // Computed relative to T-0:
  startOffsetMinutes: number; // e.g. start at -60 min before dinner
  isCompleted?: boolean;
}

export interface MealPreset {
  id: string;
  title: string;
  description: string;
  totalDurationMinutes: number;
  dishes: TimedCourse[];
}

export interface FlavorEmergency {
  id: string;
  issue: string;
  symptom: string;
  culinaryCause: string;
  immediateActions: {
    step: string;
    science: string;
    amount: string;
  }[];
  whatNotToDo: string;
  exampleDish: string;
}

export interface PanPreset {
  id: string;
  name: string;
  shape: 'round' | 'square' | 'rectangular' | 'loaf' | 'bundt';
  dimensions: string;
  diameterInches?: number;
  widthInches?: number;
  lengthInches?: number;
  depthInches: number;
  areaSqInches: number;
  approxVolumeCups: number;
}

export interface IngredientAffinity {
  id: string;
  name: string;
  category: 'Produce' | 'Protein' | 'Herbs & Spices' | 'Pantry / Umami' | 'Dairy & Fats';
  primaryPairings: string[];
  surprisePairings: string[];
  flavorBridge: string;
  culinaryPrinciple: string;
  classicDish: string;
}
