import React, { useState } from 'react';
import { PAN_PRESETS, SAMPLE_RECIPES } from '../data/bakingPans';
import { PanPreset } from '../types/culinary';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Scale, 
  ArrowRight, 
  Calculator, 
  Info, 
  Sparkles, 
  CheckCircle2, 
  Egg,
  Layers
} from 'lucide-react';

export const BakerPanScaler: React.FC = () => {
  const [sourcePanId, setSourcePanId] = useState<string>('round-8');
  const [targetPanId, setTargetPanId] = useState<string>('rect-9x13');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(SAMPLE_RECIPES[0].id);

  const sourcePan = PAN_PRESETS.find((p) => p.id === sourcePanId) || PAN_PRESETS[0];
  const targetPan = PAN_PRESETS.find((p) => p.id === targetPanId) || PAN_PRESETS[4];
  const selectedRecipe = SAMPLE_RECIPES.find((r) => r.id === selectedRecipeId) || SAMPLE_RECIPES[0];

  // Mathematical scaling multiplier based on surface area
  const areaMultiplier = targetPan.areaSqInches / sourcePan.areaSqInches;
  // Volume scaling multiplier
  const volumeMultiplier = targetPan.approxVolumeCups / sourcePan.approxVolumeCups;

  // Bake time & temperature heuristics
  const getBakingAdvice = () => {
    const depthDelta = targetPan.depthInches - sourcePan.depthInches;
    const areaDelta = targetPan.areaSqInches - sourcePan.areaSqInches;

    if (targetPan.shape === 'loaf' || targetPan.depthInches > 2.2) {
      return {
        tempOffset: 'Lower oven temperature by 25°F (15°C)',
        timeOffset: 'Increase bake time by +25% to +35%',
        rationale: 'Deep pans have a thick core. Lower temperature prevents the crust from burning before the internal crumb cooks to 200°F.',
        color: 'text-amber-400'
      };
    }

    if (areaDelta > 40 && targetPan.depthInches <= sourcePan.depthInches) {
      return {
        tempOffset: 'Keep original oven temperature',
        timeOffset: 'Decrease bake time by 15% to 25%',
        rationale: 'The batter spreads thinner over a larger surface area, allowing heat to penetrate the center much faster. Check with a skewer 8 minutes early.',
        color: 'text-emerald-400'
      };
    }

    return {
      tempOffset: 'Maintain specified oven temperature',
      timeOffset: 'Bake for standard recipe time (± 5 mins)',
      rationale: 'Surface area and batter depth are reasonably comparable.',
      color: 'text-stone-300'
    };
  };

  const advice = getBakingAdvice();

  // Helper for egg fraction explanation
  const formatScaledAmount = (base: number, unit: string) => {
    const scaled = base * areaMultiplier;
    if (unit === 'eggs') {
      const rounded = Math.round(scaled * 10) / 10;
      if (Math.abs(rounded - Math.round(rounded)) < 0.15) {
        return `${Math.round(rounded)} whole eggs`;
      }
      const whole = Math.floor(rounded);
      const frac = Math.round((rounded - whole) * 50); // grams
      return `${whole} whole eggs + ${frac}g beaten egg (~${Math.round(frac / 15)} tbsp)`;
    }

    if (scaled >= 100) {
      return `${Math.round(scaled)} ${unit}`;
    }
    return `${(Math.round(scaled * 10) / 10).toFixed(1)} ${unit}`;
  };

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-b border-stone-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <span>Interactive Kitchen Tool #3</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Baking Geometry & Ratio Math</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            Baker’s Math & Pan Geometry Scaler
          </h2>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Baking is precise chemistry. Simply doubling a cake recipe for a different pan leads to sunken centers or overflow spills. This tool converts surface area ($r^2\pi$ vs $w \times l$) and calculates oven temperature and baking time offsets.
          </p>
        </div>

        {/* Pan Configuration Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Source Pan Selector */}
          <div className="md:col-span-5 rounded-xl border border-stone-800 bg-stone-950 p-5 sm:p-6 shadow-md">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block mb-2">
              1. Original Recipe Pan
            </span>
            <select
              value={sourcePanId}
              onChange={(e) => {
                kitchenAudio.playStepComplete();
                setSourcePanId(e.target.value);
              }}
              className="w-full rounded border border-stone-700 bg-stone-900 px-3 py-2 text-sm font-medium text-stone-100 focus:border-amber-500 focus:outline-none cursor-pointer"
            >
              {PAN_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.dimensions})
                </option>
              ))}
            </select>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded border border-stone-800/80 bg-stone-900/60 p-2.5">
                <span className="text-stone-400 block text-[11px]">Surface Area</span>
                <span className="font-mono text-stone-200 text-sm font-semibold">{sourcePan.areaSqInches} sq in</span>
              </div>
              <div className="rounded border border-stone-800/80 bg-stone-900/60 p-2.5">
                <span className="text-stone-400 block text-[11px]">Approx Volume</span>
                <span className="font-mono text-stone-200 text-sm font-semibold">{sourcePan.approxVolumeCups} cups</span>
              </div>
            </div>
          </div>

          {/* Transfer Indicator */}
          <div className="md:col-span-2 flex flex-col items-center justify-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-stone-800 bg-stone-900 text-amber-400 shadow-md">
              <ArrowRight className="h-5 w-5" />
            </div>
            <div className="mt-2 text-xs font-mono font-bold text-amber-400">
              {areaMultiplier.toFixed(2)}×
            </div>
            <span className="text-[11px] text-stone-400">Area Multiplier</span>
          </div>

          {/* Target Pan Selector */}
          <div className="md:col-span-5 rounded-xl border border-stone-800 bg-stone-950 p-5 sm:p-6 shadow-md">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block mb-2">
              2. Target Pan You Own
            </span>
            <select
              value={targetPanId}
              onChange={(e) => {
                kitchenAudio.playStepComplete();
                setTargetPanId(e.target.value);
              }}
              className="w-full rounded border border-stone-700 bg-stone-900 px-3 py-2 text-sm font-medium text-stone-100 focus:border-emerald-500 focus:outline-none cursor-pointer"
            >
              {PAN_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.dimensions})
                </option>
              ))}
            </select>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded border border-stone-800/80 bg-stone-900/60 p-2.5">
                <span className="text-stone-400 block text-[11px]">Surface Area</span>
                <span className="font-mono text-stone-200 text-sm font-semibold">{targetPan.areaSqInches} sq in</span>
              </div>
              <div className="rounded border border-stone-800/80 bg-stone-900/60 p-2.5">
                <span className="text-stone-400 block text-[11px]">Approx Volume</span>
                <span className="font-mono text-stone-200 text-sm font-semibold">{targetPan.approxVolumeCups} cups</span>
              </div>
            </div>
          </div>

        </div>

        {/* Heat & Time Compensation Heuristic Banner */}
        <div className="mt-6 rounded-lg border border-stone-800 bg-stone-900/90 p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800/80 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-200">
              <Calculator className="h-4 w-4 text-amber-400" />
              <span>Oven Dynamics Adjustment for {targetPan.name}</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className={`font-semibold ${advice.color}`}>{advice.tempOffset}</span>
              <span aria-hidden="true" className="text-stone-700">·</span>
              <span className={`font-semibold ${advice.color}`}>{advice.timeOffset}</span>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-stone-400 leading-relaxed">
            <span className="text-stone-300 font-medium">Baking Science: </span>
            {advice.rationale}
          </p>
        </div>

        {/* Scaled Recipe Ingredient List */}
        <div className="mt-8 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-400">
                <span>Select Recipe Example</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400 font-medium">Auto-Scaled Ingredient Quantities</span>
              </div>
              <h3 className="mt-1 font-serif text-2xl font-medium text-stone-100">
                {selectedRecipe.name}
              </h3>
            </div>

            {/* Recipe toggle tabs */}
            <div className="flex items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-950 p-1">
              {SAMPLE_RECIPES.map((rec) => (
                <button
                  key={rec.id}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setSelectedRecipeId(rec.id);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    selectedRecipeId === rec.id
                      ? 'bg-stone-800 text-stone-100 font-semibold'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {rec.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 text-xs text-stone-400">
            {selectedRecipe.notes} Scaled exactly by factor of <strong className="text-amber-400 font-mono">{areaMultiplier.toFixed(3)}</strong>.
          </p>

          {/* Ingredient Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-800 text-stone-400">
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider">Ingredient</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-right">Original (for {sourcePan.dimensions})</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-right text-emerald-400">Scaled for {targetPan.dimensions}</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-right text-stone-500">Baker's %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/50 text-stone-300">
                {selectedRecipe.ingredients.map((ing) => (
                  <tr key={ing.id} className="hover:bg-stone-850/50 transition-colors">
                    <td className="py-3 px-3 font-medium text-stone-100 flex items-center gap-2">
                      {ing.unit === 'eggs' && <Egg className="h-3.5 w-3.5 text-amber-400" />}
                      <span>{ing.name}</span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-stone-400 tabular-nums">
                      {ing.baseAmount} {ing.unit}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-emerald-300 tabular-nums">
                      {formatScaledAmount(ing.baseAmount, ing.unit)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-stone-500 tabular-nums">
                      {ing.bakersPercentage ? `${ing.bakersPercentage}%` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Egg Splitting Practical Tip */}
          <div className="mt-6 rounded border border-stone-800 bg-stone-950 p-3.5 flex items-start gap-2.5 text-xs text-stone-400">
            <Info className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>The Home Baker's Egg Rule:</strong> One large grade A egg without shell weighs exactly ~50g (30g white, 20g yolk). To split an egg accurately, crack it into a small bowl, whisk vigorously with a fork until homogenized, then weigh out the required grams on a digital scale.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
