import React, { useState } from 'react';
import { INGREDIENT_AFFINITIES } from '../data/flavorData';
import { IngredientAffinity } from '../types/culinary';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Network, 
  Sparkles, 
  BookOpen, 
  Utensils, 
  Layers, 
  Compass, 
  CheckCircle2, 
  Flame 
} from 'lucide-react';

export const FlavorMatrix: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedIngredientId, setSelectedIngredientId] = useState<string>(INGREDIENT_AFFINITIES[0].id);

  const categories = [
    { id: 'all', label: 'All Ingredients' },
    { id: 'Protein', label: 'Proteins' },
    { id: 'Produce', label: 'Produce' },
    { id: 'Dairy & Fats', label: 'Dairy & Fats' },
    { id: 'Pantry / Umami', label: 'Pantry & Umami' },
  ];

  const filteredList = selectedCategory === 'all'
    ? INGREDIENT_AFFINITIES
    : INGREDIENT_AFFINITIES.filter((item) => item.category === selectedCategory);

  const activeItem = INGREDIENT_AFFINITIES.find((item) => item.id === selectedIngredientId) || INGREDIENT_AFFINITIES[0];

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-b border-stone-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400">
            <span>Interactive Kitchen Tool #4</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Food Pairing Science</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            The Flavor Chemistry Affinity Matrix
          </h2>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Instead of telling you to buy 15 new groceries for a recipe, this culinary graph shows which ingredients naturally share volatile aroma compounds (pyrazines, terpenes, and fatty acids) to unlock improvisational cooking from your pantry.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-950 p-1 w-fit">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                kitchenAudio.playStepComplete();
                setSelectedCategory(cat.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-stone-800 text-stone-100 font-semibold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Explorer Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Ingredient Selector Grid (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block mb-2">
              Select Primary Foundation Ingredient
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {filteredList.map((item) => {
                const isSelected = item.id === selectedIngredientId;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setSelectedIngredientId(item.id);
                    }}
                    className={`rounded-lg border p-3.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-blue-500/80 bg-stone-800/95 ring-1 ring-blue-500/30 shadow-md'
                        : 'border-stone-800 bg-stone-900/60 hover:border-stone-700 hover:bg-stone-850'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-stone-100">
                        {item.name}
                      </h4>
                      <span className="text-[11px] text-stone-400">
                        {item.category}
                      </span>
                    </div>

                    <div className="mt-2 text-[11px] text-stone-400 truncate">
                      Pairs with: <span className="text-stone-300">{item.primaryPairings.slice(0, 3).join(', ')}...</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Visual Ingredient Photography Card */}
            <div className="mt-6 rounded-lg border border-stone-800 bg-stone-950 overflow-hidden shadow-lg">
              <div className="aspect-[4/3] w-full relative bg-stone-900">
                <img
                  src="/images/flavor_pairing_ingredients_1791378103454.jpg"
                  alt="Flavor pairing ingredients arranged by aroma profile"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedFallback) {
                      target.dataset.triedFallback = 'true';
                      target.src = '/src/assets/images/flavor_pairing_ingredients_1791378103454.jpg';
                    } else {
                      target.style.display = 'none';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-xs text-stone-300">
                  <span className="font-semibold text-amber-400">Molecular Gastronomy Axiom</span>
                  <p className="text-[11px] text-stone-400 leading-snug mt-0.5">
                    Ingredients that share key chemical volatiles amplify each other’s perceived sweetness and depth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Affinity Analysis (Right 7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl">
            
            <div className="flex items-center justify-between border-b border-stone-800 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-blue-400 font-medium">
                  <Network className="h-4 w-4" />
                  <span>Aroma Affinity Profile</span>
                  <span aria-hidden="true" className="text-stone-600">·</span>
                  <span className="text-stone-400">{activeItem.category}</span>
                </div>
                <h3 className="mt-1 font-serif text-3xl font-medium text-stone-100">
                  {activeItem.name}
                </h3>
              </div>
            </div>

            {/* Primary Classical Pairings */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-300 mb-3">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Primary Classical Harmonies (High Affinity)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeItem.primaryPairings.map((pair, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-stone-700 bg-stone-800 px-3 py-1.5 text-xs text-stone-200 font-medium"
                  >
                    {pair}
                  </span>
                ))}
              </div>
            </div>

            {/* Surprising / Molecular Pairings */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 mb-3">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>Surprising Culinary Pairings (Volatile Compound Bridges)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeItem.surprisePairings.map((pair, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300 font-medium"
                  >
                    {pair}
                  </span>
                ))}
              </div>
            </div>

            {/* The Flavor Bridge */}
            <div className="mt-6 rounded-lg border border-stone-800 bg-stone-950 p-4">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400 block mb-1">
                The Science of the Bridge
              </span>
              <p className="text-xs text-stone-300 leading-relaxed">
                {activeItem.flavorBridge}
              </p>
            </div>

            {/* Culinary Principle & Signature Dish */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded border border-stone-800 bg-stone-950 p-3.5">
                <div className="flex items-center gap-1.5 font-semibold text-stone-200 mb-1">
                  <Compass className="h-3.5 w-3.5 text-amber-400" />
                  <span>Culinary Principle</span>
                </div>
                <p className="text-stone-400 leading-relaxed">
                  {activeItem.culinaryPrinciple}
                </p>
              </div>

              <div className="rounded border border-stone-800 bg-stone-950 p-3.5">
                <div className="flex items-center gap-1.5 font-semibold text-stone-200 mb-1">
                  <Utensils className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Signature Application</span>
                </div>
                <p className="text-stone-400 leading-relaxed">
                  {activeItem.classicDish}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
