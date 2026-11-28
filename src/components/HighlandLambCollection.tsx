import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  Award, 
  Scale, 
  Droplets, 
  ArrowRight, 
  AlertTriangle,
  Layers,
  Utensils,
  MapPin,
  HeartHandshake,
  Check,
  CreditCard,
  Thermometer,
  ChevronRight,
  Calculator,
  Plus,
  Minus,
  Users
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';
import { SCOTTISH_LAMB_FEAST_DATA, ScottishLambCutOption } from '../data/labCatalogData';

interface HighlandLambCollectionProps {
  onPreOrder: (title: string, price: number) => void;
}

export const HighlandLambCollection: React.FC<HighlandLambCollectionProps> = ({
  onPreOrder
}) => {
  const feast = SCOTTISH_LAMB_FEAST_DATA;
  const [selectedCutId, setSelectedCutId] = useState<string>('herb-crusted-half-rack');
  const [activeTab, setActiveTab] = useState<'cuts' | 'prep' | 'service' | 'sides'>('cuts');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Pricing calculator state for half racks (£79) and lamb cannons (£89)
  const [calcRackQty, setCalcRackQty] = useState<number>(1);
  const [calcCannonQty, setCalcCannonQty] = useState<number>(1);

  const totalRackCost = calcRackQty * 79;
  const totalCannonCost = calcCannonQty * 89;
  const totalCost = totalRackCost + totalCannonCost;
  const totalBoxes = calcRackQty + calcCannonQty;
  const totalGuests = (calcRackQty * 2) + (calcCannonQty * 2);
  const costPerHead = totalGuests > 0 ? totalCost / totalGuests : 0;

  const selectedCut = feast.options.find(opt => opt.id === selectedCutId) || feast.options[0];

  const handleOrder = (title: string, price: number) => {
    kitchenAudio.playTimerBell();
    onPreOrder(title, price);
    setToastMessage(`Added "${title}" (£${price.toFixed(2)}) to Friday Dispatch!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-8 bg-stone-950 text-stone-100">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-2xl border-2 border-emerald-400 bg-stone-900/95 p-4 shadow-2xl backdrop-blur-md text-emerald-300 font-mono text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Collection Header Banner */}
      <div className="relative rounded-3xl border-2 border-emerald-500/50 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-10 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="rounded-full bg-emerald-500 text-stone-950 font-bold px-3 py-0.5 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Highland Lamb Collection
            </span>
            <span className="rounded-full bg-stone-900 border border-emerald-500/40 text-emerald-300 px-3 py-0.5 font-semibold flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-red-400" />
              Argyll & Western Highlands Hill-Grazed
            </span>
            <span className="text-stone-400 hidden sm:inline">|</span>
            <span className="text-stone-300">Butchered Fresh to Pre-Order · 24h Cold-Pressed Herb Oil</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8 space-y-2">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-100 tracking-tight leading-tight">
                The Highland Lamb Collection
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans max-w-3xl">
                Engineered by Chef TKW (41 Years Catering Elite) to solve the classic dinner party divide: bone-in theatrical elegance vs. 100% boneless melt-in-mouth luxury. Featuring <strong>Herb-Crusted French-Trimmed Half Racks</strong> and <strong>Butterflied Bacon-Wrapped Lamb Cannons</strong>, accompanied by hand-turned raw chateau veg, duck-fat Ayrshire potatoes, and a theatrical red wine and redcurrant butter jus pan deglaze.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/80 p-4 text-xs font-mono space-y-1">
                <div className="text-emerald-400 font-bold flex items-center gap-2">
                  <Flame className="h-4 w-4" />
                  <span>Dual Cut Masterclass</span>
                </div>
                <div className="text-stone-400 text-[11px]">Half Rack (£79) · Cannon (£89) · Grand Duo (£105)</div>
                <div className="text-amber-400 text-[10px]">Finished by you at home in under 20 mins</div>
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="pt-4 border-t border-stone-800/80 flex flex-wrap gap-2 text-xs font-mono">
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('cuts');
              }}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer font-semibold flex items-center gap-1.5 ${
                activeTab === 'cuts'
                  ? 'bg-emerald-500 text-stone-950 font-bold shadow'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              <ChefHat className="h-4 w-4" />
              <span>1. Featured Cuts & Pricing</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('prep');
              }}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer font-semibold flex items-center gap-1.5 ${
                activeTab === 'prep'
                  ? 'bg-emerald-500 text-stone-950 font-bold shadow'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              <Flame className="h-4 w-4" />
              <span>2. Preparation Requirements (Kitchen & Home)</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('service');
              }}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer font-semibold flex items-center gap-1.5 ${
                activeTab === 'service'
                  ? 'bg-emerald-500 text-stone-950 font-bold shadow'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              <Droplets className="h-4 w-4" />
              <span>3. Service & Theatrical Jus Deglaze</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('sides');
              }}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer font-semibold flex items-center gap-1.5 ${
                activeTab === 'sides'
                  ? 'bg-emerald-500 text-stone-950 font-bold shadow'
                  : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
              }`}
            >
              <Utensils className="h-4 w-4" />
              <span>4. Signature Accompaniments</span>
            </button>
          </div>
        </div>
      </div>

      {/* HIGHLAND LAMB PRICING & PORTION CALCULATOR ROW */}
      <div className="rounded-3xl border-2 border-emerald-500/50 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
              <Calculator className="h-4 w-4 text-emerald-400" />
              <span>Highland Lamb Pricing Calculator · Live Cost & Portion Estimator</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              Interactive Lamb Feast Calculator
            </h3>
            <p className="text-xs text-stone-300 font-mono">
              Adjust box quantities to calculate total cost, guest servings, and per-head pricing
            </p>
          </div>

          {/* Quick Party Size Presets */}
          <div className="flex flex-wrap items-center gap-1.5 bg-stone-950/80 p-1.5 rounded-2xl border border-stone-800 text-xs font-mono">
            <span className="text-[10px] text-stone-400 px-2 uppercase font-bold">Party Presets:</span>
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playStepComplete();
                setCalcRackQty(1);
                setCalcCannonQty(0);
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                calcRackQty === 1 && calcCannonQty === 0
                  ? 'bg-emerald-500 text-stone-950 font-bold'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              2 Guests (Rack)
            </button>
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playStepComplete();
                setCalcRackQty(0);
                setCalcCannonQty(1);
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                calcRackQty === 0 && calcCannonQty === 1
                  ? 'bg-emerald-500 text-stone-950 font-bold'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              2 Guests (Cannon)
            </button>
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playStepComplete();
                setCalcRackQty(1);
                setCalcCannonQty(1);
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                calcRackQty === 1 && calcCannonQty === 1
                  ? 'bg-emerald-500 text-stone-950 font-bold'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              4 Guests (Duo)
            </button>
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playStepComplete();
                setCalcRackQty(2);
                setCalcCannonQty(1);
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                calcRackQty === 2 && calcCannonQty === 1
                  ? 'bg-emerald-500 text-stone-950 font-bold'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              6 Guests
            </button>
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playStepComplete();
                setCalcRackQty(2);
                setCalcCannonQty(2);
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                calcRackQty === 2 && calcCannonQty === 2
                  ? 'bg-emerald-500 text-stone-950 font-bold'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
            >
              8 Guests
            </button>
          </div>
        </div>

        {/* Dual Cut Calculator Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Cut 1: Herb-Crusted Half Rack */}
          <div className="rounded-2xl border-2 border-emerald-500/30 bg-stone-950/70 p-5 space-y-4 hover:border-emerald-500/60 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  🦴 French-Trimmed Bone-In Rack
                </span>
                <h4 className="font-serif text-lg font-bold text-stone-100">
                  Herb-Crusted Half Rack (£79.00)
                </h4>
                <p className="text-xs text-stone-400 font-mono">
                  Feeds 2 Guests · 4 Rib Bones · Sourdough Herb Crush & Jus
                </p>
              </div>
              <div className="text-right">
                <span className="font-mono text-2xl font-bold text-emerald-400">
                  £{(calcRackQty * 79).toFixed(2)}
                </span>
                <span className="block text-[10px] text-stone-500 font-mono">
                  ({calcRackQty * 2} servings)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-stone-800/80">
              <span className="text-xs font-mono text-stone-300">Half Rack Boxes (£79 each):</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setCalcRackQty(Math.max(0, calcRackQty - 1));
                  }}
                  className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 flex items-center justify-center font-bold text-base transition-colors cursor-pointer disabled:opacity-30"
                  disabled={calcRackQty <= 0}
                  aria-label="Decrease half rack quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-mono text-lg font-bold w-8 text-center text-stone-100">
                  {calcRackQty}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setCalcRackQty(calcRackQty + 1);
                  }}
                  className="w-8 h-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 flex items-center justify-center font-bold text-base transition-colors cursor-pointer"
                  aria-label="Increase half rack quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Cut 2: Butterflied Bacon-Wrapped Cannon */}
          <div className="rounded-2xl border-2 border-amber-500/30 bg-stone-950/70 p-5 space-y-4 hover:border-amber-500/60 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                  ✨ 100% Boneless Stuffed Loin
                </span>
                <h4 className="font-serif text-lg font-bold text-stone-100">
                  Bacon-Wrapped Lamb Cannon (£89.00)
                </h4>
                <p className="text-xs text-stone-400 font-mono">
                  Feeds 2 Guests · 500g+ Whole Cannon · Mushroom Spinach Farce & Jus
                </p>
              </div>
              <div className="text-right">
                <span className="font-mono text-2xl font-bold text-amber-400">
                  £{(calcCannonQty * 89).toFixed(2)}
                </span>
                <span className="block text-[10px] text-stone-500 font-mono">
                  ({calcCannonQty * 2} servings)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-stone-800/80">
              <span className="text-xs font-mono text-stone-300">Lamb Cannon Boxes (£89 each):</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setCalcCannonQty(Math.max(0, calcCannonQty - 1));
                  }}
                  className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 flex items-center justify-center font-bold text-base transition-colors cursor-pointer disabled:opacity-30"
                  disabled={calcCannonQty <= 0}
                  aria-label="Decrease cannon quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-mono text-lg font-bold w-8 text-center text-stone-100">
                  {calcCannonQty}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setCalcCannonQty(calcCannonQty + 1);
                  }}
                  className="w-8 h-8 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 flex items-center justify-center font-bold text-base transition-colors cursor-pointer"
                  aria-label="Increase cannon quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Live Calculation Summary & Pre-Order Action Row */}
        <div className="rounded-2xl border-2 border-emerald-500/40 bg-stone-950 p-5 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto text-left font-mono">
            <div className="space-y-0.5">
              <span className="text-[10px] text-stone-400 uppercase block">Total Boxes</span>
              <span className="text-lg font-bold text-stone-200">{totalBoxes} Boxes</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-stone-400 uppercase block">Guest Servings</span>
              <span className="text-lg font-bold text-emerald-400 flex items-center gap-1">
                <Users className="h-4 w-4" />
                {totalGuests} Guests
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-stone-400 uppercase block">Per-Head Cost</span>
              <span className="text-lg font-bold text-amber-300">
                £{costPerHead.toFixed(2)}
              </span>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-stone-400 uppercase block">Total Cost</span>
              <span className="text-2xl font-bold text-emerald-400">
                £{totalCost.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <div className="text-center sm:text-right font-mono text-[11px] text-stone-400">
              <div className="text-emerald-400 font-bold">✓ Free DHL Next-Day Cold-Chain</div>
              <div>Duck-Fat Spuds, Turned Veg & Jus Included</div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (totalBoxes === 0) {
                  setToastMessage('Please select at least 1 box.');
                  setTimeout(() => setToastMessage(null), 2500);
                  return;
                }
                const description = `Highland Lamb Custom (${calcRackQty > 0 ? `${calcRackQty}x Half Rack` : ''}${calcRackQty > 0 && calcCannonQty > 0 ? ' + ' : ''}${calcCannonQty > 0 ? `${calcCannonQty}x Cannon` : ''})`;
                handleOrder(description, totalCost);
              }}
              disabled={totalBoxes === 0}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-stone-950 font-mono font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl hover:shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-40"
            >
              <CreditCard className="h-4 w-4" />
              <span>Pre-Book Calculated Order (£{totalCost.toFixed(2)})</span>
            </button>
          </div>
        </div>

      </div>

      {/* TAB 1: FEATURED CUTS & ORDERING */}
      {activeTab === 'cuts' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <div>
              <h3 className="font-serif text-2xl font-bold text-stone-100">
                The Highland Lamb Collection Cuts
              </h3>
              <p className="text-xs text-stone-400 font-mono">
                Select between bone-in French-trimmed half racks or boneless bacon-wrapped cannons
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold hidden sm:inline">
              ✓ All Kits Include Sides & Redcurrant Butter Jus
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Cut 1: Herb-Crusted Half Rack */}
            <div className="rounded-3xl border-2 border-emerald-500/40 bg-stone-900/90 p-6 shadow-xl flex flex-col justify-between space-y-6 hover:border-emerald-400 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold uppercase tracking-wider">
                    Classic Bone-In Elegance
                  </span>
                  <span className="text-xs font-mono text-stone-400">🦴 Bone-In Rack</span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl font-bold text-stone-100">
                    Herb-Crusted Half Racks of Scottish Lamb
                  </h4>
                  <p className="text-xs text-amber-300 font-mono">
                    French-Trimmed 4-Bone Racks · Toasted Sourdough & Herb Crust
                  </p>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  Prime Scottish grass-fed lamb rack, French-trimmed flush to expose pristine bone handles. 24-hour marinated in cold-pressed garlic and mountain rosemary oil. Delivered with Chef TKW’s Toasted Sourdough, Fresh Parsley & Thyme Herb Crush and Dijon glaze.
                </p>

                {/* Key Culinary Specs */}
                <div className="rounded-2xl border border-stone-800 bg-stone-950 p-3.5 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Servings:</span>
                    <span>2 Generous Servings (2 × 4-Bone Racks)</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Preparation:</span>
                    <span>Pan Sear 3m · Oven 12–14m at 200°C</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Core Temp:</span>
                    <span className="text-emerald-400 font-bold">54°C–56°C (Ruby Pink)</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Resting:</span>
                    <span className="text-amber-400">Mandatory 6–8 Mins</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="font-mono text-3xl font-bold text-emerald-400">£79.00</span>
                    <span className="text-xs text-stone-400 font-mono ml-2">Complete Feast Box</span>
                  </div>
                  <span className="text-xs text-stone-400 font-mono">£39.50 / head</span>
                </div>

                <button
                  onClick={() => handleOrder('Highland Lamb: Herb-Crusted Half Racks (£79)', 79.00)}
                  className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-stone-950 font-mono font-bold py-3 text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Pre-Book Half Racks Box (£79.00)</span>
                </button>
              </div>
            </div>

            {/* Cut 2: Butterflied Bacon-Wrapped Cannon */}
            <div className="rounded-3xl border-2 border-emerald-500/40 bg-stone-900/90 p-6 shadow-xl flex flex-col justify-between space-y-6 hover:border-emerald-400 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold uppercase tracking-wider">
                    100% Boneless Luxury
                  </span>
                  <span className="text-xs font-mono text-emerald-400">✨ Zero Bone & Zero Waste</span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl font-bold text-stone-100">
                    Butterflied Bacon-Wrapped Lamb Cannons
                  </h4>
                  <p className="text-xs text-amber-300 font-mono">
                    Whole Boneless Loin · Wild Garlic, Spinach & Mushroom Farce
                  </p>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  The prized boneless loin eye muscle—the tenderest, most succulent cut on the lamb with zero bone and zero gristle. Butterflied flat, rolled with wild garlic, spinach, rosemary & mushroom farce, then wrapped in dry-cured smoked Ayrshire bacon that continuously bastes the loin as it roasts.
                </p>

                {/* Key Culinary Specs */}
                <div className="rounded-2xl border border-stone-800 bg-stone-950 p-3.5 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Servings:</span>
                    <span>2 Generous Servings (500g+ Whole Cannon)</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Preparation:</span>
                    <span>Pan Crisp 4m · Oven 14–16m at 180°C</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Core Temp:</span>
                    <span className="text-emerald-400 font-bold">56°C–58°C (Succulent Pink)</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Resting:</span>
                    <span className="text-amber-400">Mandatory 8–10 Mins (Sets Farce)</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="font-mono text-3xl font-bold text-emerald-400">£89.00</span>
                    <span className="text-xs text-stone-400 font-mono ml-2">Complete Feast Box</span>
                  </div>
                  <span className="text-xs text-stone-400 font-mono">£44.50 / head</span>
                </div>

                <button
                  onClick={() => handleOrder('Highland Lamb: Bacon-Wrapped Cannons (£89)', 89.00)}
                  className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-stone-950 font-mono font-bold py-3 text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Pre-Book Lamb Cannon Box (£89.00)</span>
                </button>
              </div>
            </div>

            {/* Cut 3: The Highland Grand Duo */}
            <div className="rounded-3xl border-2 border-amber-500/60 bg-gradient-to-b from-stone-900 to-stone-950 p-6 shadow-2xl flex flex-col justify-between space-y-6 hover:border-amber-400 transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-500 text-stone-950 text-xs font-mono font-bold uppercase tracking-wider">
                    👑 The Grand Duo Experience
                  </span>
                  <span className="text-xs font-mono text-amber-300">Best of Both Worlds</span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif text-2xl font-bold text-stone-100">
                    The Highland Grand Banquet Duo
                  </h4>
                  <p className="text-xs text-amber-300 font-mono">
                    1 × Herb-Crusted Rack + 1 × Stuffed Bacon Cannon
                  </p>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed font-sans">
                  The complete multi-texture feast: enjoy the bone-in cutlet ceremony alongside thick rounds of bacon-wrapped stuffed cannon loin. Designed for tables that want both styles, complete with generous duck-fat spuds, turned veg, and double butter jus.
                </p>

                {/* Key Culinary Specs */}
                <div className="rounded-2xl border border-amber-500/30 bg-stone-950 p-3.5 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Servings:</span>
                    <span>Feeds 2–4 Fine-Dining Guests</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Preparation:</span>
                    <span>Skillet Sear & Oven Roast Together (14m)</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Includes:</span>
                    <span className="text-amber-400">Both Cuts + Complete Signature Sides</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-300">
                    <span className="text-stone-400">Delivery:</span>
                    <span className="text-emerald-400">Free DHL Next-Day Cold Chain</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="font-mono text-3xl font-bold text-amber-400">£105.00</span>
                    <span className="text-xs text-stone-400 font-mono ml-2">Duo Banquet Box</span>
                  </div>
                  <span className="text-xs text-stone-400 font-mono">Feeds 2–4 Guests</span>
                </div>

                <button
                  onClick={() => handleOrder('Highland Lamb: Grand Banquet Duo (£105)', 105.00)}
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 font-mono font-bold py-3 text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Pre-Book Grand Duo Box (£105.00)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PREPARATION REQUIREMENTS (DETAILED PROTOCOL) */}
      {activeTab === 'prep' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              Preparation Requirements (BOH & Home Chef Protocol)
            </h3>
            <p className="text-xs text-stone-400 font-mono">
              Strict step-by-step culinary procedures for cooking the Half Rack and Lamb Cannon to perfection
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Cut A Prep: Herb-Crusted Half Rack */}
            <div className="rounded-3xl border-2 border-emerald-500/40 bg-stone-900/90 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-sm">
                  <ChefHat className="h-5 w-5" />
                  <span>Preparation: Herb-Crusted Half Rack</span>
                </div>
                <span className="text-xs font-mono text-stone-400">French-Trimmed Bone-In</span>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">1</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Room-Temperature Temper (30 Minutes)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Take the 24-hour herb-marinated half racks out of the cold-chain package 30 minutes before cooking. Never drop ice-cold lamb into a hot pan; cold meat shocks, tightens muscle fibers, and drops pan heat.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">2</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Cast-Iron Fat-Cap Sear (3–4 Minutes)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Preheat a heavy cast-iron skillet over high heat until smoking lightly. Place rack <strong>fat-side down first</strong>. Sear for 3–4 minutes without moving to render down the fat cap into a crisp, deep golden crust while creating rich caramelized fond on the skillet base.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">3</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Dijon Glaze & Herb Crush Adhesion</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Transfer seared rack to a board (keep the searing skillet with its caramelized juices on the stove). Brush rendered fat cap with Chef TKW's Dijon adhesive glaze, then firmly pack on the sourdough panko, fresh rosemary, mountain thyme & garlic crust.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">4</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Precision Oven Roast (12–14 Minutes at 200°C)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Roast in preheated oven at 200°C Fan (220°C Conventional) for 12–14 minutes. Target internal core temperature with meat probe is <strong>54°C–56°C</strong> for blushing ruby-pink tenderness (or 16 mins for medium 60°C).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-amber-950/40 p-3.5 rounded-2xl border border-amber-500/40">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">5</span>
                  <div className="space-y-1">
                    <strong className="text-amber-300 block font-mono text-sm">Mandatory Board Rest (6–8 Minutes)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Transfer to a warm board under loose tin foil. <em>Never carve hot</em>. During this rest, the meat relaxes, internal pressure drops, and savory juices redistribute back into the muscle core.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cut B Prep: Butterflied Bacon-Wrapped Cannon */}
            <div className="rounded-3xl border-2 border-emerald-500/40 bg-stone-900/90 p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-sm">
                  <ChefHat className="h-5 w-5" />
                  <span>Preparation: Bacon-Wrapped Stuffed Cannon</span>
                </div>
                <span className="text-xs font-mono text-stone-400">100% Boneless Loin</span>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">1</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Room-Temperature Temper (25 Minutes)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Allow the vacuum-sealed stuffed loin cannon to come up to ambient kitchen temperature for 25 minutes. Pat exterior dry with paper towel to guarantee a crisp bacon sizzle.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">2</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Pan Sizzle & Seam-Down Seal (4–5 Minutes)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Heat a pan with a knob of butter over medium-high heat. Lay cannon <strong>seam-side down first</strong> to seal the bacon bacon jacket. Rotate every 60 seconds to render the smoked streaky bacon golden and crisp on all sides.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">3</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Self-Basting Oven Roast (14–16 Minutes at 180°C)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Transfer pan into oven at 180°C Fan. As the cannon roasts, the rendered bacon fat continuously bastes the lean loin meat underneath, keeping the delicate core succulent while heating the wild garlic and mushroom farce.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-stone-950 p-3.5 rounded-2xl border border-stone-800">
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">4</span>
                  <div className="space-y-1">
                    <strong className="text-stone-100 block font-mono text-sm">Internal Thermometer Check (56°C–58°C)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Probe the thickest part of the meat (avoiding just the stuffing center). Remove from oven once core registers <strong>56°C–58°C</strong>. Residual heat during resting will elevate it to the sweet spot of medium-rare tenderness.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-amber-950/40 p-3.5 rounded-2xl border border-amber-500/40">
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-mono font-bold flex items-center justify-center text-xs shrink-0">5</span>
                  <div className="space-y-1">
                    <strong className="text-amber-300 block font-mono text-sm">Mandatory Farce-Setting Rest (8–10 Minutes)</strong>
                    <p className="text-stone-300 leading-relaxed">
                      Rest on a carving board under loose foil for a full 8–10 minutes. This rest is essential for both the muscle juices to settle and the internal spinach-mushroom farce to firm up so it slices into clean, beautiful rounds without unrolling.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: SERVICE REQUIREMENTS & PAN DEGLAZE */}
      {activeTab === 'service' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              Service Requirements & Theatrical Red Wine Deglaze
            </h3>
            <p className="text-xs text-stone-400 font-mono">
              The high-end restaurant finish: pan deglazing, monter au beurre gloss, and table plating standards
            </p>
          </div>

          {/* Master Deglaze & Monter au Beurre Feature Card */}
          <div className="rounded-3xl border-2 border-amber-500/50 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-4">
              <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-base">
                <Droplets className="h-5 w-5" />
                <span>The Signature Rosemary & Tart Redcurrant Jus (Monter au Beurre)</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-bold">
                180ml Concentrated Jus Included in Box
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400 block uppercase">Step 1: The Sizzle Deglaze</span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Keep the hot lamb searing pan on medium heat. Splash in <strong>30ml (2 tbsp) of dry red wine</strong>. The wine instantly sizzles and steams, dissolving all the caramelized meat drippings (fond) baked onto the pan base.
                </p>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-400 block uppercase">Step 2: Add Redcurrant Jus</span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Pour in the entire 180ml pouch of Chef TKW's Rosemary & Redcurrant reduction jus. Let it bubble gently for 30–45 seconds, marrying the fresh pan fond with the tart sweet redcurrants and concentrated lamb stock.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-2">
                <span className="text-xs font-mono font-bold text-amber-300 block uppercase">Step 3: Off-Heat Cold Butter Swirl</span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  <strong>Remove skillet completely OFF THE HEAT</strong>. Drop in the 2 chilled butter quenelles. Whisk or swirl vigorously until the cold butter emulsifies into the hot reduction, producing a mirror-like high gloss (*monter au beurre*) with an unctuous coat-the-back-of-the-spoon velvet body.
                </p>
              </div>
            </div>
          </div>

          {/* Carving & Plating Specifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Half Rack Service */}
            <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <h4 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
                  <Utensils className="h-4 w-4 text-emerald-400" />
                  Carving & Service: Herb-Crusted Half Rack
                </h4>
                <span className="text-xs font-mono text-emerald-400">Bone Handles</span>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Carving Angle:</strong> Invert rack cutlet-side up so bone pathways are visible. Glide a sharp chef's knife directly between the rib bones to produce clean, ruby-pink single or double cutlets.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Theatrical Presentation:</strong> Interlock the exposed white bone handles standing upright in the center of pre-warmed plates (60°C).</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Sauce Service:</strong> Spoon the glossy rosemary-redcurrant jus around the base of the meat; never pour directly over the herb crust to maintain crunch.</span>
                </li>
              </ul>
            </div>

            {/* Lamb Cannon Service */}
            <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                <h4 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
                  <Utensils className="h-4 w-4 text-amber-400" />
                  Carving & Service: Bacon-Wrapped Cannon
                </h4>
                <span className="text-xs font-mono text-amber-300">Medallion Slices</span>
              </div>

              <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Carving Angle:</strong> Use a long, un-serrated slicing knife. Carve on a 45° bias into 1-inch thick medallions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Visual Spiral Reveal:</strong> Each medallion will reveal a crisp outer bacon ring, blushing tender pink lamb loin, and the dark green spinach and wild mushroom spiral core.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Sauce Service:</strong> Blanket the medallions generously in the hot mirror-gloss redcurrant butter reduction jus, letting it seep into the sliced surface.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      )}

      {/* TAB 4: SIGNATURE ACCOMPANIMENTS */}
      {activeTab === 'sides' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h3 className="font-serif text-2xl font-bold text-stone-100">
              Signature Accompaniments (Included with Every Lamb Feast)
            </h3>
            <p className="text-xs text-stone-400 font-mono">
              Chef TKW’s signature duck-fat potatoes, hand-turned raw chateau vegetables & squeezy tossing glaze
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Side 1: Duck-Fat Ayrshire Potatoes */}
            <div className="rounded-3xl border border-stone-800 bg-stone-900/80 p-5 space-y-3">
              <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold uppercase">
                🥔 Ayrshire Potatoes
              </span>
              <h4 className="font-serif text-lg font-bold text-stone-100">
                Duck-Fat Roasted Ayrshire Spuds
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Par-boiled, steam-dried until microscopic cracks form on the exterior, then basted in high-smoke duck fat and sea salt. When oven-roasted on a baking tray for 22 minutes, the edges blister into intense crisp golden ridges while the center remains fluffy and buttery.
              </p>
              <div className="text-[11px] font-mono text-stone-400 pt-2 border-t border-stone-800">
                Prep: 22 Mins alongside lamb at 200°C
              </div>
            </div>

            {/* Side 2: Raw Chateau Turned Veg */}
            <div className="rounded-3xl border border-stone-800 bg-stone-900/80 p-5 space-y-3">
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold uppercase">
                🥕 Hand-Turned Chateau Veg
              </span>
              <h4 className="font-serif text-lg font-bold text-stone-100">
                Raw 7-Sided Chateau Carrots & Courgettes
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Courgettes are 95% water—blanching them in a prep kitchen causes them to bleed water and go mushy in transit. Chef TKW carves the classic 7-sided barrel shape <strong>raw</strong>. You drop them into boiling water for exactly 4–5 minutes at home for pristine, crisp-tender garden sweetness.
              </p>
              <div className="text-[11px] font-mono text-stone-400 pt-2 border-t border-stone-800">
                Prep: 5 Mins boiling water · Drain hot
              </div>
            </div>

            {/* Side 3: Squeezy Honey-Mustard Glaze */}
            <div className="rounded-3xl border border-stone-800 bg-stone-900/80 p-5 space-y-3">
              <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-xs font-bold uppercase">
                🍯 The Pot-Shake Glaze
              </span>
              <h4 className="font-serif text-lg font-bold text-stone-100">
                Honey-Mustard & Herb Squeezy Glaze
              </h4>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                Packed in an 80ml squeezy chef pouch. After draining your boiled carrots and courgettes, return them to the empty hot pot off the flame, squirt in the honey-mustard herb glaze, and give it an aggressive chef-shake. The residual pot heat melts the honey and coats every facet in a golden, glossy sheen.
              </p>
              <div className="text-[11px] font-mono text-stone-400 pt-2 border-t border-stone-800">
                Service: 15s vigorous pot-shake off heat
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Operational Summary Comparison Table */}
      <div className="rounded-3xl border border-stone-800 bg-stone-900/60 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-2 text-stone-100 font-serif font-bold text-lg">
            <Scale className="h-5 w-5 text-emerald-400" />
            <span>Highland Lamb Collection: Preparation & Service Matrix</span>
          </div>
          <span className="text-xs font-mono text-stone-400">Chef Operational Reference</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-stone-800 text-stone-400">
                <th className="py-2.5 px-3">Cut Parameter</th>
                <th className="py-2.5 px-3 text-emerald-400">Herb-Crusted Half Rack (£79)</th>
                <th className="py-2.5 px-3 text-amber-400">Bacon-Wrapped Cannon (£89)</th>
                <th className="py-2.5 px-3 text-stone-300">Grand Duo (£105)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/60 text-stone-300">
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Cut Anatomy</td>
                <td className="py-2.5 px-3">French-trimmed 4-bone rib rack</td>
                <td className="py-2.5 px-3">Boneless loin eye wrapped in bacon</td>
                <td className="py-2.5 px-3">Both 4-bone rack + stuffed cannon</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Pre-Cook Temper</td>
                <td className="py-2.5 px-3">30 mins at room temperature</td>
                <td className="py-2.5 px-3">25 mins at room temperature</td>
                <td className="py-2.5 px-3">30 mins at room temperature</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Pan Searing</td>
                <td className="py-2.5 px-3">3–4 mins fat cap down first</td>
                <td className="py-2.5 px-3">4–5 mins seam-down first</td>
                <td className="py-2.5 px-3">Sear rack & cannon in wide skillet</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Crusting / Baste</td>
                <td className="py-2.5 px-3">Dijon glaze + sourdough herb crush</td>
                <td className="py-2.5 px-3">Smoked bacon self-basting in oven</td>
                <td className="py-2.5 px-3">Herb crust on rack + bacon on cannon</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Oven Roast & Core</td>
                <td className="py-2.5 px-3">12–14 mins at 200°C (Core 55°C)</td>
                <td className="py-2.5 px-3">14–16 mins at 180°C (Core 57°C)</td>
                <td className="py-2.5 px-3">14 mins at 185°C (Combined)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Board Rest Time</td>
                <td className="py-2.5 px-3">6–8 mins under loose foil</td>
                <td className="py-2.5 px-3">8–10 mins (sets the farce)</td>
                <td className="py-2.5 px-3">8 mins under loose foil</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Sauce Deglaze</td>
                <td className="py-2.5 px-3">Red wine fond sizzle + 180ml jus</td>
                <td className="py-2.5 px-3">Red wine fond sizzle + 180ml jus</td>
                <td className="py-2.5 px-3">Red wine fond sizzle + double jus</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Monter au Beurre</td>
                <td className="py-2.5 px-3">2 knobs cold butter swirled off heat</td>
                <td className="py-2.5 px-3">2 knobs cold butter swirled off heat</td>
                <td className="py-2.5 px-3">2 knobs cold butter swirled off heat</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-bold text-stone-400">Carving Protocol</td>
                <td className="py-2.5 px-3">Slice cleanly between rib bones</td>
                <td className="py-2.5 px-3">Slice 1-inch rounds on 45° bias</td>
                <td className="py-2.5 px-3">Cutlets on left, rounds on right</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
