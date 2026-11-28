import React, { useState } from 'react';
import { 
  Snowflake, 
  Flame, 
  Scale, 
  Lock, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Package, 
  ShieldCheck, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

export const PreBookAndFreezePlaybook: React.FC = () => {
  const [selectedStrategy, setSelectedStrategy] = useState<'fresh' | 'hybrid' | 'frozen'>('hybrid');
  const [testKitsCount, setTestKitsCount] = useState<number>(35);

  // Strategy comparison details
  const strategies = {
    fresh: {
      title: 'Strategy 1: 100% Fresh Cook (Thursday Rush)',
      tagline: 'Cook Thursday morning, chill, ship same afternoon for Friday dinner.',
      shelfLife: '4 to 5 days in customer fridge',
      thursdayStress: 'HIGH (4–6 hour intense kitchen shift: cook, blast-chill, pack before 14:00 DHL pickup)',
      courierBuffer: '24 hours strictly. If DHL delays by 1 day in summer, soup can warm up.',
      customerPerception: 'Michelin restaurant finish. Ultra-fresh aroma, silky unblemished cream emulsion.',
      wasteRisk: 'ZERO if pre-booked, but intense time pressure on Thursday morning.',
      verdict: 'Best for ultra-luxury micro-batches (under 25 kits) where you have plenty of kitchen hands.'
    },
    hybrid: {
      title: 'Strategy 2: The "Smart Hybrid" (Recommended for High Quality)',
      tagline: 'Make rich vegetable stock & aromatics ahead of time; finish with fresh leeks, Ayrshire potatoes & cream on Thursday.',
      shelfLife: '5 days in customer fridge (or freeze at home)',
      thursdayStress: 'LOW / RELAXED (Takes 1.5 hours: thaw stock, fold in fresh potatoes, leeks & cream, pouch & pack)',
      courierBuffer: 'Very safe. Chilled pouches act as mutual thermal sinks in Woolcool.',
      customerPerception: 'Top-tier gourmet. Silky velouté texture, fresh leek perfume, par-baked sourdough crusts up hot.',
      wasteRisk: 'ZERO waste. Any leftover stock base stays frozen for next week’s drop.',
      verdict: 'The gold standard for small batches. Eliminates 70% of Thursday panic while delivering fresh food.'
    },
    frozen: {
      title: 'Strategy 3: 100% Blast-Frozen Soup Packs',
      tagline: 'Batch-cook on Tuesday or Wednesday, freeze solid in vacuum pouches, ship with frozen gel packs.',
      shelfLife: '90 days in freezer',
      thursdayStress: 'ZERO stress. Just pull frozen pouches from freezer, pack into boxes with dry gel packs.',
      courierBuffer: 'BULLETPROOF. The frozen soup pouch acts like a 1.5kg block of ice. Even a 48h courier delay arrives ice-cold.',
      customerPerception: 'Very good, but perceived as "freezer stock" rather than same-day restaurant kit.',
      wasteRisk: 'NEGATIVE waste. Unsold units never spoil; they carry over into subsequent weeks.',
      verdict: 'Best if you have a chest freezer and want to cook when you feel like it, with zero Thursday rush.'
    }
  };

  const current = strategies[selectedStrategy];

  // Dynamic Recipe Multiplier Math based on slider (Ayrshire Leek & Potato Velouté)
  const potatoesKg = (testKitsCount * 0.42).toFixed(2);
  const leeksKg = (testKitsCount * 0.32).toFixed(2);
  const stockLitres = (testKitsCount * 0.65).toFixed(2);
  const creamLitres = (testKitsCount * 0.16).toFixed(2);
  const boulesCount = testKitsCount;
  const grossCash = (testKitsCount * 29.50).toFixed(2);

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Chef-to-Chef Introduction Banner */}
        <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 sm:p-6 shadow-xl mb-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
            <span>Kitchen Operating Manual</span>
            <span className="text-stone-600">·</span>
            <span>Pre-Book Enforcers · The Freeze Question</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            How to Lock Pre-Orders & Decide: Fresh vs. Frozen
          </h1>
          <p className="mt-1.5 text-xs text-stone-300 max-w-3xl leading-relaxed">
            Here is the exact operational playbook to make sure you <strong>never cook speculative food</strong>, never throw stock in the bin, and choose the right chilling vs. freezing setup for nationwide shipping.
          </p>
        </div>

        {/* Section 1: The Big Question - Fresh vs Frozen vs Hybrid */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                <Snowflake className="h-4 w-4" />
                <span>The Big Kitchen Decision</span>
              </div>
              <h2 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
                "Do We Cook Fresh on Thursday, or Freeze Everything?"
              </h2>
            </div>

            {/* 3 Strategy Buttons */}
            <div className="flex flex-wrap gap-1.5 bg-stone-950 p-1.5 rounded-xl border border-stone-800 text-xs">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedStrategy('fresh');
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  selectedStrategy === 'fresh'
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                100% Fresh
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedStrategy('hybrid');
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                  selectedStrategy === 'hybrid'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                <span>Smart Hybrid (Recommended)</span>
              </button>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedStrategy('frozen');
                }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  selectedStrategy === 'frozen'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                100% Blast-Frozen
              </button>
            </div>
          </div>

          {/* Strategy Deep-Dive Card */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Strategy Overview (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-stone-100">
                  {current.title}
                </h3>
                <p className="text-xs text-amber-300 font-mono mt-0.5">
                  "{current.tagline}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                  <span className="text-[11px] font-mono text-stone-400 block mb-0.5">Shelf Life at Home</span>
                  <span className="font-semibold text-stone-100">{current.shelfLife}</span>
                </div>

                <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                  <span className="text-[11px] font-mono text-stone-400 block mb-0.5">Thursday Kitchen Stress</span>
                  <span className="font-semibold text-stone-100">{current.thursdayStress}</span>
                </div>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-2 text-xs">
                <div className="font-semibold text-stone-200">Courier Transit Delay Buffer:</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  {current.courierBuffer}
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-2 text-xs">
                <div className="font-semibold text-stone-200">Customer Quality Perception:</div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  {current.customerPerception}
                </p>
              </div>

              <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-300">
                <strong>Chef Verdict: </strong> {current.verdict}
              </div>
            </div>

            {/* Why Soup is the King of Food Logistics (5 cols) */}
            <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-4 text-xs">
              <div className="flex items-center gap-2 text-amber-400 font-mono uppercase tracking-wider text-[11px]">
                <Flame className="h-4 w-4" />
                <span>The Soup Superpower</span>
              </div>

              <h4 className="font-serif text-base font-medium text-stone-100">
                Why Soup Beats Steaks, Salads & Burgers
              </h4>

              <p className="text-stone-300 text-[11px] leading-relaxed">
                Most food businesses fail by trying to courier fried chicken or assembled burgers—which get soggy in 20 minutes. Soup is unique in the food world:
              </p>

              <div className="space-y-2 text-[11px] text-stone-400">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Tastes Better the Next Day:</strong> Slow aromatics, garlic, leeks, and herbs actually meld and deepen over 24 hours in the pouch.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Acts as its Own Cold Pack:</strong> A 1.5-litre dense liquid block holds sub-zero cold better than plastic insulation.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Can Be Frozen Without Cellular Collapse:</strong> Unlike lettuce or strawberries, pureed soups and veloutés freeze and thaw with 100% texture retention.</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Section 2: How to Enforce "Pre-Book Only" (The 5 Golden Rules) */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl mb-10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold mb-2">
            <Lock className="h-4 w-4" />
            <span>The Operational Discipline</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-medium text-stone-100 mb-2">
            How to Enforce Pre-Booking Only (No Flakes, No Waste)
          </h2>
          <p className="text-xs text-stone-300 max-w-3xl leading-relaxed mb-6">
            If a friend texts you on Thursday asking *"Hey mate, can you squeeze me in one extra kit?"*, you say NO. The moment you break the rule, waste creeps back in. Here are the 5 unbreakable rules:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="font-mono text-amber-400 font-bold text-sm">
                RULE 1: No Confirmation, No Pot
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Never take "verbal guesses" or hope-based cooking. Only confirmed pre-orders are counted on your Thursday prep sheet. Demand must be locked in before you buy one single vegetable.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="font-mono text-rose-400 font-bold text-sm">
                RULE 2: The Wednesday Midnight Lock
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                At Wednesday 23:59:59, the booking order window locks. This gives you peace of mind to wake up at 6:00 AM on Thursday with an exact production number.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="font-mono text-emerald-400 font-bold text-sm">
                RULE 3: Exact Multiplication Math
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                If 25 people pre-booked, your shopping sheet calculates: <code>25 × 420g Ayrshire potatoes = 10.5kg</code>. You do NOT round up to 20kg "just in case". Rounding up is where food waste hides.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="font-mono text-blue-400 font-bold text-sm">
                RULE 4: The "+1 Chef Buffer Pouch"
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Professional kitchens always make exactly <strong>1 single spare pouch</strong> in case a seal tears or a chef drops a spoon. If unused, you eat it yourself for dinner or freeze it. Never make more than 1 spare.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="font-mono text-purple-400 font-bold text-sm">
                RULE 5: DHL Manifest Lock
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Because every order was paid upfront, DHL shipping labels are already printed in batch on Thursday morning. If an order isn't on the clipboard by Wednesday midnight, it physically cannot get a shipping label.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="font-mono text-amber-300 font-bold text-sm">
                RULE 6: Turn FOMO into Next Week's Sales
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                When people see your menu is SOLD OUT on Thursday morning, they get desperate. You immediately give them a button: <em>"Join next Monday's VIP early drop list."</em> Sold-out signs sell food faster than discounts.
              </p>
            </div>

          </div>
        </div>

        {/* Section 3: Interactive "Exact Batch Multiplier Simulator" */}
        <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <Scale className="h-4 w-4" />
                <span>Zero-Waste Recipe Multiplier</span>
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-100">
                Interactive Batch Sizing Simulator
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Slide the confirmed orders slider to see how your Thursday morning shopping list changes down to the exact gram.
              </p>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-mono text-stone-400 block">Upfront Cash in Bank:</span>
              <span className="font-mono text-2xl font-bold text-emerald-400">£{grossCash}</span>
            </div>
          </div>

          {/* Slider */}
          <div className="mt-6 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-stone-300 font-medium">Confirmed Pre-Paid Customers:</span>
              <span className="font-mono font-bold text-amber-400 text-base">{testKitsCount} Kits</span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              value={testKitsCount}
              onChange={(e) => {
                setTestKitsCount(Number(e.target.value));
                kitchenAudio.playStepComplete();
              }}
              className="w-full accent-amber-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-500">
              <span>5 kits (£147.50)</span>
              <span>25 kits (£737.50)</span>
              <span>50 kits MAX CAP (£1,475.00)</span>
            </div>
          </div>

          {/* Sizing Output Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-3">
              <span className="text-stone-400 text-[10px] block font-sans">Ayrshire New Potatoes:</span>
              <span className="font-bold text-amber-300 text-base">{potatoesKg} kg</span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">0g surplus</span>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-3">
              <span className="text-stone-400 text-[10px] block font-sans">Sweet Garden Leeks:</span>
              <span className="font-bold text-amber-300 text-base">{leeksKg} kg</span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">0g surplus</span>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-3">
              <span className="text-stone-400 text-[10px] block font-sans">Velvety Veg Stock:</span>
              <span className="font-bold text-amber-300 text-base">{stockLitres} L</span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">0ml surplus</span>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-3">
              <span className="text-stone-400 text-[10px] block font-sans">Sourdough Boules:</span>
              <span className="font-bold text-amber-300 text-base">{boulesCount} loaves</span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">0 crusts wasted</span>
            </div>
          </div>

          <div className="mt-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              <strong>Zero-Waste Guarantee:</strong> You spent money only on ingredients for {testKitsCount} pre-paid customers. Unsold inventory loss is strictly <strong>£0.00</strong>.
            </span>
          </div>

        </div>

        {/* Section 4: Chef TKW's Thermodynamic Freezing & Emulsion Stability Science */}
        <div className="mt-10 rounded-2xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
              <Snowflake className="h-4 w-4" />
              <span>Culinary Physics & Texture Science</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100 mt-1">
              Thermodynamic Emulsion Stability: What Freezes & What Splits
            </h3>
            <p className="text-xs text-stone-300 mt-1 max-w-3xl leading-relaxed">
              Before you freeze a single pot, learn the science of why soups split when thawed—and how professional chefs prevent it using fat encapsulation and starch gelatinization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl border border-emerald-500/30 bg-stone-950 p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-emerald-400 font-bold">Bone Broth & Reductions</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-bold">10/10 STABLE</span>
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Natural collagen breaks down into rich gelatin. Retains 100% viscosity upon thawing and simmering. Ideal for freezing in 1L flat vacuum blocks.
              </p>
            </div>

            <div className="rounded-xl border border-blue-500/30 bg-stone-950 p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-blue-400 font-bold">Puréed Root Veloutés</span>
                <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-bold">9/10 STABLE</span>
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Cauliflower, parsnip, and squash freeze flawlessly if passed through a fine chinois. Must avoid raw cornflour which causes weeping (syneresis).
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-stone-950 p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-amber-400 font-bold">Heavy Cream Emulsions</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold">8/10 SAFE*</span>
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                *The Chef Rule: Incorporate cream at 72°C using high-shear immersion blending. This encapsulates fat globules so ice crystals cannot tear the emulsion.
              </p>
            </div>

            <div className="rounded-xl border border-rose-500/30 bg-stone-950 p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-rose-400 font-bold">Crunch & Bread Garnishes</span>
                <span className="text-[10px] bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded font-bold">0/10 NEVER</span>
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Sourdough boules, seasoned croutons, and herb butter rosettes MUST NEVER be frozen inside the soup. Pack separately in ambient or chilled sleeves.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
