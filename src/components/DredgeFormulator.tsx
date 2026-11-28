import React, { useState } from 'react';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Scale, 
  Sparkles, 
  Sliders, 
  RotateCcw, 
  Copy, 
  CheckCircle2, 
  Printer, 
  Flame, 
  Droplets, 
  Layers, 
  Info, 
  TrendingUp, 
  Coins, 
  ShieldCheck, 
  ChefHat 
} from 'lucide-react';

interface DredgePreset {
  id: string;
  name: string;
  badge: string;
  description: string;
  flourPct: number;
  cornstarchPct: number;
  bakingPowderPct: number;
  spicesPct: number;
  textureRating: {
    shatterCrunch: number; // 1-10
    craggyRidges: number;  // 1-10
    sauceAdhesion: number; // 1-10
    browningSpeed: string; // 'Fast', 'Moderate', 'Slow'
  };
}

const PRESET_FORMULAS: DredgePreset[] = [
  {
    id: 'heritage-gastropub',
    name: 'Original Heritage Gastropub',
    badge: 'Sturdy & Golden',
    description: 'Traditional pub dredge engineered with high flour ratio for a golden, hearty, craggy bite that never goes soggy under heavy dipping glazes.',
    flourPct: 75,
    cornstarchPct: 20,
    bakingPowderPct: 0,
    spicesPct: 5,
    textureRating: {
      shatterCrunch: 7.5,
      craggyRidges: 8.0,
      sauceAdhesion: 9.5,
      browningSpeed: 'Fast (12-14 mins)'
    }
  },
  {
    id: 'buttermilk-shatter',
    name: 'Buttermilk Shatter-Ridge',
    badge: 'Chef TKW Signature',
    description: 'The culinary sweet spot: 32% cornstarch creates a glass-like shatter crust, while 2% baking powder triggers micro-steam blisters for extreme shagginess.',
    flourPct: 62,
    cornstarchPct: 32,
    bakingPowderPct: 2,
    spicesPct: 4,
    textureRating: {
      shatterCrunch: 9.8,
      craggyRidges: 9.5,
      sauceAdhesion: 9.0,
      browningSpeed: 'Moderate (14-16 mins)'
    }
  },
  {
    id: 'southern-flake',
    name: 'Southern Craggy Flake',
    badge: 'Extra Jagged Ridges',
    description: 'Higher spice punch with moderate starch. Ideal for double-dipping in buttermilk for massive jagged flakes with noticeable warmth.',
    flourPct: 60,
    cornstarchPct: 28,
    bakingPowderPct: 3,
    spicesPct: 9,
    textureRating: {
      shatterCrunch: 9.0,
      craggyRidges: 9.8,
      sauceAdhesion: 8.5,
      browningSpeed: 'Fast (12 mins)'
    }
  },
  {
    id: 'glass-crust-karaage',
    name: 'Ultra-Glass Karaage Crust',
    badge: 'Delicate Glass-Bite',
    description: 'Nearly 1:1 ratio of starch to flour. Yields an ultra-crisp, translucent brittle casing that crackles like porcelain on the first bite.',
    flourPct: 48,
    cornstarchPct: 46,
    bakingPowderPct: 2,
    spicesPct: 4,
    textureRating: {
      shatterCrunch: 10.0,
      craggyRidges: 7.0,
      sauceAdhesion: 8.0,
      browningSpeed: 'Slow (16-18 mins)'
    }
  }
];

interface DredgeFormulatorProps {
  onApplyPresetToKit?: (kitId: string, formulaSummary: string) => void;
  onOpenKitchenClipboard?: () => void;
}

export const DredgeFormulator: React.FC<DredgeFormulatorProps> = ({
  onApplyPresetToKit,
  onOpenKitchenClipboard
}) => {
  // Current ratio sliders
  const [activePresetId, setActivePresetId] = useState<string>('buttermilk-shatter');
  const [flourPct, setFlourPct] = useState<number>(62);
  const [cornstarchPct, setCornstarchPct] = useState<number>(32);
  const [bakingPowderPct, setBakingPowderPct] = useState<number>(2);
  const [spicesPct, setSpicesPct] = useState<number>(4);

  // Multi-portion batch scaling
  const [batchPortions, setBatchPortions] = useState<number>(25); // 25 portions (250 fingers)
  const [dredgeGramsPerPortion, setDredgeGramsPerPortion] = useState<number>(180); // 180g per 10 fingers
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Retail pricing simulation
  const [simRetailPrice, setSimRetailPrice] = useState<number>(26.50);

  // Sum check
  const totalRatio = flourPct + cornstarchPct + bakingPowderPct + spicesPct;
  const isRatioValid = totalRatio === 100;

  // Apply a preset
  const handleSelectPreset = (preset: DredgePreset) => {
    kitchenAudio.playStepComplete();
    setActivePresetId(preset.id);
    setFlourPct(preset.flourPct);
    setCornstarchPct(preset.cornstarchPct);
    setBakingPowderPct(preset.bakingPowderPct);
    setSpicesPct(preset.spicesPct);
  };

  // Sliders with auto-rebalancing
  const handleFlourChange = (val: number) => {
    setActivePresetId('custom');
    setFlourPct(val);
  };

  const handleCornstarchChange = (val: number) => {
    setActivePresetId('custom');
    setCornstarchPct(val);
  };

  const handleBakingPowderChange = (val: number) => {
    setActivePresetId('custom');
    setBakingPowderPct(val);
  };

  const handleSpicesChange = (val: number) => {
    setActivePresetId('custom');
    setSpicesPct(val);
  };

  // Normalize to 100%
  const handleNormalizeTo100 = () => {
    kitchenAudio.playStepComplete();
    if (totalRatio === 0) return;
    const factor = 100 / totalRatio;
    setFlourPct(Math.round(flourPct * factor));
    setCornstarchPct(Math.round(cornstarchPct * factor));
    setBakingPowderPct(Math.round(bakingPowderPct * factor));
    const remainder = 100 - (Math.round(flourPct * factor) + Math.round(cornstarchPct * factor) + Math.round(bakingPowderPct * factor));
    setSpicesPct(Math.max(1, remainder));
  };

  // Real-time batch math
  const totalDredgeBatchGrams = batchPortions * dredgeGramsPerPortion;
  const totalDredgeBatchKg = (totalDredgeBatchGrams / 1000).toFixed(2);

  // Normalized percentages for actual weights
  const normFactor = totalRatio > 0 ? 100 / totalRatio : 1;
  const effFlourPct = (flourPct * normFactor) / 100;
  const effCornstarchPct = (cornstarchPct * normFactor) / 100;
  const effBakingPowderPct = (bakingPowderPct * normFactor) / 100;
  const effSpicesPct = (spicesPct * normFactor) / 100;

  const flourWeightGrams = Math.round(totalDredgeBatchGrams * effFlourPct);
  const cornstarchWeightGrams = Math.round(totalDredgeBatchGrams * effCornstarchPct);
  const bakingPowderWeightGrams = Math.round(totalDredgeBatchGrams * effBakingPowderPct);
  const totalSpicesWeightGrams = Math.round(totalDredgeBatchGrams * effSpicesPct);

  // Sub-spice matrix distribution (Chef TKW's proprietary blend)
  const spicesBreakdown = [
    { name: 'Smoked Spanish Sweet Paprika', share: 0.30, grams: Math.round(totalSpicesWeightGrams * 0.30), note: 'Deep color & gentle woodsmoke' },
    { name: 'Roasted Garlic Granules', share: 0.25, grams: Math.round(totalSpicesWeightGrams * 0.25), note: 'Savory allium umami base' },
    { name: 'Toasted Onion Powder', share: 0.20, grams: Math.round(totalSpicesWeightGrams * 0.20), note: 'Caramelized sweet allium background' },
    { name: 'Cracked Tellicherry Black Pepper', share: 0.12, grams: Math.round(totalSpicesWeightGrams * 0.12), note: 'Sharp piquant contrast' },
    { name: 'Fine Maldon Sea Salt Flakes', share: 0.10, grams: Math.round(totalSpicesWeightGrams * 0.10), note: 'Clean sodium bridge' },
    { name: 'Aged Cayenne & White Pepper', share: 0.03, grams: Math.max(1, Math.round(totalSpicesWeightGrams * 0.03)), note: 'Subtle throat kick' }
  ];

  // Raw chicken & brine metrics for batch
  const totalFingersCount = batchPortions * 10;
  const rawChickenKg = ((totalFingersCount * 50) / 1000).toFixed(1); // 50g per finger = 500g / portion
  const buttermilkBrineLitres = ((batchPortions * 250) / 1000).toFixed(1); // 250ml brine per portion
  const glazePotsCount = batchPortions * 2; // 2 glazes per portion

  // Economic analysis
  const flourCost = (flourWeightGrams / 1000) * 0.90; // ~£0.90 / kg wholesale
  const cornstarchCost = (cornstarchWeightGrams / 1000) * 1.80; // ~£1.80 / kg wholesale
  const bakingPowderCost = (bakingPowderWeightGrams / 1000) * 4.00;
  const spiceCost = (totalSpicesWeightGrams / 1000) * 12.00; // ~£12.00 / kg mixed spices
  const totalDredgeCost = flourCost + cornstarchCost + bakingPowderCost + spiceCost;
  const dredgeCostPerPortion = totalDredgeCost / batchPortions;

  // Complete kit cost estimate per 10-finger portion
  const chickenCostPerPortion = 3.20; // 500g British prime tenderloins
  const buttermilkBrineCost = 0.65; // 250ml spiced cultured buttermilk
  const dualGlazesCost = 1.30; // 2x 120ml scratch glaze tubs
  const potatoWedgesCost = 0.85; // 400g seasoned wedges
  const rollsCost = 0.35; // 2x bakery dinner rolls
  const packagingCost = 0.85; // cryovac pouch, kraft shaker bag, labels
  const totalKitCostPerPortion = chickenCostPerPortion + buttermilkBrineCost + dualGlazesCost + potatoWedgesCost + rollsCost + packagingCost + dredgeCostPerPortion;
  const netProfitPerPortion = simRetailPrice - totalKitCostPerPortion;
  const grossMarginPct = ((netProfitPerPortion / simRetailPrice) * 100).toFixed(1);

  // Copy batch spec sheet
  const handleCopySpec = () => {
    kitchenAudio.playTimerBell();
    const text = `🍗 GOURMET CHICKEN LABS — DREDGE FORMULATION & BATCH SHEET
=============================================================
Batch Size: ${batchPortions} Portions (${totalFingersCount} Jumbo Chicken Fingers)
Preset Formula: ${PRESET_FORMULAS.find(p => p.id === activePresetId)?.name || 'Custom Chef Formulation'}
Total Dredge Target: ${totalDredgeBatchKg} kg (${totalDredgeBatchGrams}g)

RATIO BREAKDOWN:
• Plain Wheat Flour: ${flourPct}% -> ${flourWeightGrams}g (${(flourWeightGrams / 1000).toFixed(2)} kg)
• Pure Cornstarch: ${cornstarchPct}% -> ${cornstarchWeightGrams}g (${(cornstarchWeightGrams / 1000).toFixed(2)} kg)
• Baking Powder: ${bakingPowderPct}% -> ${bakingPowderWeightGrams}g
• Spice Matrix: ${spicesPct}% -> ${totalSpicesWeightGrams}g

SPICE MATRIX BREAKDOWN (${totalSpicesWeightGrams}g TOTAL):
${spicesBreakdown.map(s => `  - ${s.name}: ${s.grams}g (${(s.share * 100).toFixed(0)}%)`).join('\n')}

CHICKEN & 24H BRINE LOGISTICS:
• Prime British Tenderloins: ${rawChickenKg} kg (${totalFingersCount} fingers)
• 24h Cultured Buttermilk Brine: ${buttermilkBrineLitres} Litres
• Scratch Glaze Pots Required: ${glazePotsCount} pots (Hot Honey & Sweet Chilli)

KITCHEN PACKING SPEC:
• Pack into ${batchPortions} × 180g Kraft Window Dredge Shaker Bags.
• Store in cool dry ambient pantry. Shelf-life: 6 months sealed.

COMMERCIAL METRICS:
• Est. Dredge Cost / Portion: £${dredgeCostPerPortion.toFixed(2)}
• Total Kit Cost / Portion: £${totalKitCostPerPortion.toFixed(2)}
• Retail Price: £${simRetailPrice.toFixed(2)}
• Projected Gross Margin: ${grossMarginPct}% (£${netProfitPerPortion.toFixed(2)} profit / portion)
=============================================================`;

    navigator.clipboard.writeText(text);
    setCopiedKey('spec');
    setTimeout(() => setCopiedKey(null), 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-mono font-bold text-amber-300">
              <ChefHat className="h-3.5 w-3.5" />
              <span>CHEF TKW BACK-OF-HOUSE TOOL · DREDGE FORMULATOR & BATCH SCALER</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-medium text-stone-100">
              Crispy Chicken Finger Dredge Matrix
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
              Fine-tune the precise ratio of unbleached wheat flour, cornstarch, and bespoke spices. Calculate exact gram weights for multi-portion batch runs (from 1 to 100 portions of 10-piece chicken fingers) with instant cost and margin analysis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleCopySpec}
              className="rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-mono font-bold text-xs px-4 py-2.5 transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              {copiedKey === 'spec' ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-stone-950" />
                  <span>Spec Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Kitchen Batch Sheet</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Quick Batch Summary Bar */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-stone-800 text-xs font-mono">
          <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-3">
            <span className="text-stone-400 text-[10px] block uppercase">Current Batch Target</span>
            <span className="text-amber-300 text-base sm:text-lg font-bold">
              {batchPortions} Portions
            </span>
            <span className="text-stone-500 text-[10px] block">({totalFingersCount} chicken fingers)</span>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-3">
            <span className="text-stone-400 text-[10px] block uppercase">Total Dry Dredge Weight</span>
            <span className="text-emerald-300 text-base sm:text-lg font-bold">
              {totalDredgeBatchKg} kg
            </span>
            <span className="text-stone-500 text-[10px] block">({totalDredgeBatchGrams} grams)</span>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-3">
            <span className="text-stone-400 text-[10px] block uppercase">Raw Chicken Needed</span>
            <span className="text-blue-300 text-base sm:text-lg font-bold">
              {rawChickenKg} kg
            </span>
            <span className="text-stone-500 text-[10px] block">(50g tenderloins)</span>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-3">
            <span className="text-stone-400 text-[10px] block uppercase">Projected Margin</span>
            <span className="text-purple-300 text-base sm:text-lg font-bold">
              {grossMarginPct}% GP
            </span>
            <span className="text-stone-500 text-[10px] block">(£{netProfitPerPortion.toFixed(2)} profit / box)</span>
          </div>
        </div>
      </div>

      {/* Preset Profile Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Select Chef Dredge Preset or Customize Below:</span>
          </span>
          <span className="text-stone-400 text-[11px] font-mono">
            Active: <strong className="text-amber-300">{PRESET_FORMULAS.find(p => p.id === activePresetId)?.name || 'Custom Formulation'}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRESET_FORMULAS.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <div
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer text-xs ${
                  isSelected
                    ? 'border-amber-400 bg-amber-500/10 shadow-xl ring-2 ring-amber-400/40'
                    : 'border-stone-800 bg-stone-900/70 hover:border-stone-700 hover:bg-stone-900'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                      isSelected ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-300'
                    }`}>
                      {preset.badge}
                    </span>
                    {isSelected && (
                      <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-serif text-base font-bold text-stone-100">
                      {preset.name}
                    </h3>
                    <p className="mt-1 text-[11px] text-stone-300 leading-relaxed font-sans line-clamp-3">
                      {preset.description}
                    </p>
                  </div>

                  {/* Ratio Quick Formula */}
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-2.5 space-y-1 font-mono text-[11px]">
                    <div className="flex justify-between text-stone-300">
                      <span className="text-amber-400">Flour:</span>
                      <strong>{preset.flourPct}%</strong>
                    </div>
                    <div className="flex justify-between text-stone-300">
                      <span className="text-emerald-400">Cornstarch:</span>
                      <strong>{preset.cornstarchPct}%</strong>
                    </div>
                    {preset.bakingPowderPct > 0 && (
                      <div className="flex justify-between text-stone-300">
                        <span className="text-blue-400">Baking Powder:</span>
                        <strong>{preset.bakingPowderPct}%</strong>
                      </div>
                    )}
                    <div className="flex justify-between text-stone-300">
                      <span className="text-rose-400">Spices Matrix:</span>
                      <strong>{preset.spicesPct}%</strong>
                    </div>
                  </div>

                  {/* Texture Rating Matrix */}
                  <div className="pt-2 border-t border-stone-800/80 space-y-1 text-[10px] font-mono">
                    <div className="flex justify-between">
                      <span className="text-stone-400">Shatter Crunch:</span>
                      <span className="text-amber-300 font-bold">{preset.textureRating.shatterCrunch} / 10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Craggy Ridges:</span>
                      <span className="text-emerald-300 font-bold">{preset.textureRating.craggyRidges} / 10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Glaze Adhesion:</span>
                      <span className="text-blue-300 font-bold">{preset.textureRating.sauceAdhesion} / 10</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-800/80">
                  <div className={`w-full py-1.5 rounded-lg text-center font-mono font-bold text-[11px] transition-colors ${
                    isSelected ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-400 group-hover:text-stone-200'
                  }`}>
                    {isSelected ? '✓ Active Formula' : 'Load Formula'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Left Ratio Sliders, Right Real-Time Multi-Portion Batch Scaler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Precision Ratio Adjuster (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-stone-800 bg-stone-900/90 p-6 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-stone-800 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Chemistry Ratio Adjuster
              </span>
              <h3 className="font-serif text-lg font-bold text-stone-100">
                Component Percentages
              </h3>
            </div>
            
            <div className="text-right font-mono">
              <span className={`text-xs px-2 py-1 rounded font-bold ${
                isRatioValid ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              }`}>
                Total: {totalRatio}% {isRatioValid ? '✓ Balanced' : '(Needs Balance)'}
              </span>
            </div>
          </div>

          {!isRatioValid && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 flex items-center justify-between gap-3 text-xs font-mono text-rose-300">
              <span>Your ratios equal {totalRatio}% (target 100%).</span>
              <button
                onClick={handleNormalizeTo100}
                className="rounded-lg bg-rose-500 hover:bg-rose-400 text-stone-950 px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
              >
                Auto-Scale to 100%
              </button>
            </div>
          )}

          {/* Ratio Slider 1: Flour */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-stone-300 font-bold flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span>Unbleached Plain Wheat Flour</span>
              </span>
              <span className="text-amber-400 font-bold text-sm">{flourPct}%</span>
            </div>
            <input
              type="range"
              min={30}
              max={90}
              step={1}
              value={flourPct}
              onChange={(e) => handleFlourChange(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-stone-500 font-mono">
              <span>Structure & Body (Soft Bready)</span>
              <span>30% - 90%</span>
            </div>
          </div>

          {/* Ratio Slider 2: Cornstarch */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-stone-300 font-bold flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span>Pure Cornstarch (Starch Matrix)</span>
              </span>
              <span className="text-emerald-400 font-bold text-sm">{cornstarchPct}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={55}
              step={1}
              value={cornstarchPct}
              onChange={(e) => handleCornstarchChange(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-stone-500 font-mono">
              <span>Shatter Crunch (Prevents Gluten Chew)</span>
              <span>5% - 55%</span>
            </div>
          </div>

          {/* Ratio Slider 3: Baking Powder */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-stone-300 font-bold flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                <span>Baking Powder (Blister Expander)</span>
              </span>
              <span className="text-blue-400 font-bold text-sm">{bakingPowderPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={6}
              step={0.5}
              value={bakingPowderPct}
              onChange={(e) => handleBakingPowderChange(Number(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-stone-500 font-mono">
              <span>Micro-Steam Pocket Aeration</span>
              <span>0% - 6%</span>
            </div>
          </div>

          {/* Ratio Slider 4: Spices */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-stone-300 font-bold flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span>Spices & Seasoning Matrix</span>
              </span>
              <span className="text-rose-400 font-bold text-sm">{spicesPct}%</span>
            </div>
            <input
              type="range"
              min={2}
              max={15}
              step={0.5}
              value={spicesPct}
              onChange={(e) => handleSpicesChange(Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-stone-500 font-mono">
              <span>Aroma, Heat & Sodium Balance</span>
              <span>2% - 15%</span>
            </div>
          </div>

          {/* Scientific Texture Dynamics Card */}
          <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2.5 text-xs font-mono">
            <span className="text-amber-400 font-bold uppercase text-[11px] block flex items-center gap-1">
              <Info className="h-3.5 w-3.5" />
              <span>Physics & Texture Prediction:</span>
            </span>
            <div className="space-y-1.5 text-stone-300 text-[11px] leading-relaxed">
              <div>
                <strong>Gluten Inactivation:</strong> At {cornstarchPct}% cornstarch, gluten protein formation is reduced by ~{(cornstarchPct * 1.6).toFixed(0)}%, preventing a rubbery chew when reheating in home ovens.
              </div>
              <div>
                <strong>Maillard Caramelisation:</strong> Browning rate is rated <span className="text-amber-300 font-bold">{flourPct > 70 ? 'Fast (flour fructose Maillard)' : 'Moderate (high starch slows burning)'}</span>.
              </div>
              <div>
                <strong>Air Fryer Behavior:</strong> {bakingPowderPct > 0 ? `Micro-air blisters activate at 95°C, expanding surface area by +${(bakingPowderPct * 12).toFixed(0)}% for glaze adherence.` : 'Dense, tight shatter shell with lower moisture loss.'}
              </div>
            </div>
          </div>

        </div>

        {/* Right Col: Multi-Portion Batch Weight Calculator (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 space-y-6 shadow-xl">
            
            {/* Batch Selector Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  Scale by Kitchen Service Run
                </span>
                <h3 className="font-serif text-xl font-bold text-stone-100">
                  Real-Time Multi-Portion Weight Calculator
                </h3>
              </div>

              {/* Quick Preset Batch Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 bg-stone-950 p-1 rounded-xl border border-stone-800 text-xs font-mono">
                {[1, 5, 10, 25, 50, 100].map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setBatchPortions(num);
                    }}
                    className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                      batchPortions === num
                        ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {num === 1 ? '1 Port.' : `${num} Pk`}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-stone-300 flex justify-between">
                  <span>Batch Portions (10 fingers / portion):</span>
                  <strong className="text-amber-400 font-bold">{batchPortions} portions</strong>
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={batchPortions}
                  onChange={(e) => setBatchPortions(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2 text-sm font-mono text-stone-100 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-stone-300 flex justify-between">
                  <span>Dredge per 10-Piece Portion:</span>
                  <strong className="text-emerald-400 font-bold">{dredgeGramsPerPortion}g</strong>
                </label>
                <input
                  type="number"
                  min={100}
                  max={300}
                  step={10}
                  value={dredgeGramsPerPortion}
                  onChange={(e) => setDredgeGramsPerPortion(Math.max(50, Number(e.target.value)))}
                  className="w-full rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2 text-sm font-mono text-stone-100 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            {/* THE SCALE READOUT: Large Digital Gram Weights */}
            <div className="rounded-2xl border-2 border-stone-800 bg-stone-950 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-amber-400" />
                  <span className="font-mono text-xs uppercase tracking-wider text-stone-300 font-bold">
                    Scale Dispenser Breakdown (Exact Weights)
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-400 font-bold">
                  Total: {totalDredgeBatchGrams.toLocaleString()}g ({totalDredgeBatchKg} kg)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                
                {/* Flour */}
                <div className="rounded-xl border border-amber-500/20 bg-stone-900/80 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                    Plain Flour ({flourPct}%)
                  </span>
                  <div className="font-mono text-xl font-bold text-stone-100">
                    {flourWeightGrams.toLocaleString()}g
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">
                    ({(flourWeightGrams / 1000).toFixed(2)} kg)
                  </span>
                </div>

                {/* Cornstarch */}
                <div className="rounded-xl border border-emerald-500/20 bg-stone-900/80 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                    Cornstarch ({cornstarchPct}%)
                  </span>
                  <div className="font-mono text-xl font-bold text-stone-100">
                    {cornstarchWeightGrams.toLocaleString()}g
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">
                    ({(cornstarchWeightGrams / 1000).toFixed(2)} kg)
                  </span>
                </div>

                {/* Baking Powder */}
                <div className="rounded-xl border border-blue-500/20 bg-stone-900/80 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-blue-400 font-bold block">
                    Baking Powder ({bakingPowderPct}%)
                  </span>
                  <div className="font-mono text-xl font-bold text-stone-100">
                    {bakingPowderWeightGrams.toLocaleString()}g
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">
                    ({(bakingPowderWeightGrams / 1000).toFixed(3)} kg)
                  </span>
                </div>

                {/* Spices Matrix */}
                <div className="rounded-xl border border-rose-500/20 bg-stone-900/80 p-3 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-rose-400 font-bold block">
                    Total Spices ({spicesPct}%)
                  </span>
                  <div className="font-mono text-xl font-bold text-stone-100">
                    {totalSpicesWeightGrams.toLocaleString()}g
                  </div>
                  <span className="text-[10px] font-mono text-stone-400">
                    (6 blend spices)
                  </span>
                </div>

              </div>

              {/* Sub-Spices Detailed Gram Breakdown */}
              <div className="mt-4 pt-4 border-t border-stone-800 space-y-2">
                <span className="text-[11px] font-mono text-amber-400 uppercase font-bold block">
                  Individual Spice Scale Weights ({totalSpicesWeightGrams}g Total Mix):
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  {spicesBreakdown.map((spice, idx) => (
                    <div 
                      key={idx}
                      className="rounded-lg border border-stone-800/80 bg-stone-900/60 p-2.5 flex items-center justify-between"
                    >
                      <div className="space-y-0.5">
                        <span className="text-stone-200 font-medium block">{spice.name}</span>
                        <span className="text-[10px] text-stone-500">{spice.note}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-rose-300 font-bold text-sm block">{spice.grams}g</span>
                        <span className="text-[10px] text-stone-500">{(spice.share * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Total Service Run Integration Checklist */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-5 space-y-3 font-mono text-xs">
              <span className="text-amber-400 font-bold uppercase text-[11px] flex items-center gap-1.5">
                <Layers className="h-4 w-4" />
                <span>Synchronized Kitchen Prep for {batchPortions} Portions ({totalFingersCount} Fingers):</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
                  <span className="text-stone-400 text-[10px] block">Fresh Prime British Chicken:</span>
                  <span className="text-stone-100 font-bold text-sm">{rawChickenKg} kg</span>
                  <span className="text-stone-500 text-[10px] block">{totalFingersCount} × 50g tenderloins</span>
                </div>

                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
                  <span className="text-stone-400 text-[10px] block">24h Cultured Buttermilk Brine:</span>
                  <span className="text-stone-100 font-bold text-sm">{buttermilkBrineLitres} Litres</span>
                  <span className="text-stone-500 text-[10px] block">1.8% salt, garlic, herbs</span>
                </div>

                <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
                  <span className="text-stone-400 text-[10px] block">Tamper-Evident Glaze Pots:</span>
                  <span className="text-stone-100 font-bold text-sm">{glazePotsCount} Tubs</span>
                  <span className="text-stone-500 text-[10px] block">Half Hot Honey, Half Sweet Chilli</span>
                </div>
              </div>
            </div>

            {/* Commercial Margin & Pricing Real-Time Calculator */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-4 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-amber-400" />
                  <span className="font-bold text-stone-200 uppercase tracking-wide">
                    Batch Profitability & Commercial Economics
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-stone-400 text-[11px]">Retail Price:</span>
                  <div className="flex items-center gap-1 bg-stone-950 px-2.5 py-1 rounded-lg border border-stone-800">
                    <span className="text-amber-400 font-bold">£</span>
                    <input
                      type="number"
                      step={0.50}
                      value={simRetailPrice}
                      onChange={(e) => setSimRetailPrice(Number(e.target.value))}
                      className="w-14 bg-transparent text-stone-100 font-bold focus:outline-none text-right"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Dredge Cost / Box:</span>
                  <span className="text-stone-200 font-bold">£{dredgeCostPerPortion.toFixed(2)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Total Kit BOM Cost:</span>
                  <span className="text-stone-200 font-bold">£{totalKitCostPerPortion.toFixed(2)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Net Profit / Box:</span>
                  <span className="text-emerald-400 font-bold">£{netProfitPerPortion.toFixed(2)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-stone-950 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Gross Profit %:</span>
                  <span className="text-purple-300 font-bold">{grossMarginPct}% GP</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-stone-400 text-[10px] pt-1">
                <span>Total Batch Gross Revenue ({batchPortions} boxes): <strong className="text-stone-200">£{(batchPortions * simRetailPrice).toFixed(2)}</strong></span>
                <span>Total Batch Net Profit: <strong className="text-emerald-400">£{(batchPortions * netProfitPerPortion).toFixed(2)}</strong></span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
