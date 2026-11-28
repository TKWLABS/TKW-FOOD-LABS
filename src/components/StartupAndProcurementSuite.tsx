import React, { useState } from 'react';
import { 
  STARTUP_EQUIPMENT_ITEMS, 
  LUXURY_PACKAGING_ITEMS, 
  WHOLESALE_INGREDIENTS_50_KITS, 
  BATCH_FINANCIAL_PROFILE,
  VALIDATION_25_PROFILE,
  YUMBLES_MARKETPLACE_PROFILE,
  UNIVERSAL_CREDIT_GUIDE,
  StartupEquipmentItem,
  LuxuryPackagingItem,
  WholesaleIngredientItem
} from '../data/startupProcurementData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Package, 
  Layers, 
  Coins, 
  Wrench, 
  CheckCircle2, 
  Copy, 
  Printer, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  Flame, 
  Truck, 
  AlertTriangle, 
  FileText, 
  Thermometer, 
  RotateCcw,
  ShoppingBag,
  Sliders,
  Award,
  Check,
  ChevronRight,
  Shield,
  TrendingUp,
  Percent,
  HelpCircle,
  Info,
  Calendar,
  Building2,
  Scale,
  Receipt
} from 'lucide-react';

interface StartupAndProcurementSuiteProps {
  onOpenCustomerDrop?: () => void;
  onOpenKitchenClipboard?: () => void;
}

export const StartupAndProcurementSuite: React.FC<StartupAndProcurementSuiteProps> = ({
  onOpenCustomerDrop,
  onOpenKitchenClipboard
}) => {
  const [activeTab, setActiveTab] = useState<'packaging' | 'ingredients' | 'equipment' | 'economics' | 'yumbles' | 'uc_benefits' | 'checklist'>('packaging');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedPackagingCategory, setSelectedPackagingCategory] = useState<string>('all');
  const [selectedIngredientCategory, setSelectedIngredientCategory] = useState<string>('all');
  
  // Interactive Simulator State (Defaults to 25 Kits Validation Threshold)
  const [simBatchSize, setSimBatchSize] = useState<number>(25);
  const [simKitPrice, setSimKitPrice] = useState<number>(29.50);

  // Universal Credit Calculator State
  const [ucMonthlyKits, setUcMonthlyKits] = useState<number>(30);
  const [selectedYumblesProduct, setSelectedYumblesProduct] = useState<'soup' | 'cupcakes'>('soup');

  // Procurement Checklist State (stored in local state)
  const [checkedTaskIds, setCheckedTaskIds] = useState<string[]>([
    'chk-fsa-reg',
    'chk-equipment-nisbets'
  ]);

  const toggleChecklist = (id: string) => {
    kitchenAudio.playStepComplete();
    setCheckedTaskIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const copyToClipboard = (text: string, key: string) => {
    kitchenAudio.playTimerBell();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Math for dynamic simulator
  const simGross = simBatchSize * simKitPrice;
  const simIngredientsCost = (simBatchSize / 50) * BATCH_FINANCIAL_PROFILE.totalIngredientsCost50Gbp;
  const simPackagingCost = (simBatchSize / 50) * BATCH_FINANCIAL_PROFILE.totalLuxuryPackagingCost50Gbp;
  const simCourierCost = simBatchSize * 5.95; // DHL next-day collection
  const simMerchantFee = simGross * 0.025;
  const simTotalFulfillment = simIngredientsCost + simPackagingCost + simCourierCost + simMerchantFee;
  const simNetProfit = simGross - simTotalFulfillment;
  const simProfitPerKit = simNetProfit / simBatchSize;
  const simMarginPct = ((simNetProfit / simGross) * 100).toFixed(1);

  // Universal Credit Calculator Math
  const ucKitPrice = 32.50;
  const ucGross = ucMonthlyKits * ucKitPrice;
  const ucExpenses = ucMonthlyKits * 17.31; // £5.02 food + £5.60 packaging (plain black box + pouches + woolcool) + £5.95 DHL + £0.74 card fee
  const ucNetProfit = Math.max(0, ucGross - ucExpenses);
  const ucTaperReduction = ucNetProfit * 0.55; // 55p reduction per £1 profit
  const ucKeptExtraCash = ucNetProfit * 0.45; // Chef TKW keeps 45p per £1 profit as pure extra take-home income on top of his UC

  // Packaging summary total
  const totalPackagingCost50 = LUXURY_PACKAGING_ITEMS.reduce((sum, item) => sum + item.batchCost50Gbp, 0);
  const packagingPerKitCost = totalPackagingCost50 / 50;

  // Ingredients summary total
  const totalIngredientsCost50 = WHOLESALE_INGREDIENTS_50_KITS.reduce((sum, item) => sum + item.totalCost50KitsGbp, 0);
  const ingredientPerKitCost = totalIngredientsCost50 / 50;

  // Equipment summary total
  const totalEquipmentCost = STARTUP_EQUIPMENT_ITEMS.reduce((sum, item) => sum + item.totalCostGbp, 0);

  return (
    <div className="py-8 bg-stone-950 text-stone-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Master Header */}
        <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <span className="flex items-center gap-1.5 font-bold">
                  <Award className="h-4 w-4" />
                  <span>Verified Procurement Engine</span>
                </span>
                <span className="text-stone-600">·</span>
                <span className="text-stone-300">25-Kit Zero Funds Validation Threshold (£737.50 Pre-Sold)</span>
                <span className="text-stone-600">·</span>
                <span className="text-emerald-400">UK Supplier Direct</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-stone-100">
                Startup Costs, Ingredients & High-Luxury Packaging Suite
              </h1>
              
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                Every single pot, lid, Woolcool thermal fleece, amber apothecary jar, ingredient gram, and wholesale SKU mapped out. 
                <strong>25 Orders Needed to Commence:</strong> You spend <strong className="text-emerald-400 font-mono">£0.00 of personal money</strong>. 
                25 pre-orders provide £737.50 upfront, funding all wholesale ingredients (£125.45) and Woolcool packaging (£154.75), pocketing <strong className="text-emerald-400 font-mono">£290.11 clear net profit</strong>.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              {onOpenCustomerDrop && (
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    onOpenCustomerDrop();
                  }}
                  className="rounded-lg bg-amber-500 hover:bg-amber-400 px-4 py-2.5 text-xs font-bold text-stone-950 transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>View Live 50-Kit Drop</span>
                </button>
              )}

              {onOpenKitchenClipboard && (
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    onOpenKitchenClipboard();
                  }}
                  className="rounded-lg border border-stone-700 bg-stone-900 hover:bg-stone-800 px-4 py-2.5 text-xs font-semibold text-stone-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-emerald-400" />
                  <span>Kitchen Clipboard</span>
                </button>
              )}
            </div>
          </div>

          {/* 5-Metric Economics Strip */}
          <div className="mt-8 pt-6 border-t border-stone-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="rounded-xl border border-stone-800/80 bg-stone-900/80 p-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                Pre-Order Cash In Bank
              </span>
              <div className="font-mono text-2xl font-bold text-emerald-400 mt-1">
                £{BATCH_FINANCIAL_PROFILE.preOrderGrossRevenueGbp.toFixed(2)}
              </div>
              <span className="text-[10px] text-stone-500 font-mono mt-0.5 block">
                50 kits @ £29.50 upfront
              </span>
            </div>

            <div className="rounded-xl border border-stone-800/80 bg-stone-900/80 p-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                50-Kit Luxury Packaging
              </span>
              <div className="font-mono text-2xl font-bold text-amber-400 mt-1">
                £{totalPackagingCost50.toFixed(2)}
              </div>
              <span className="text-[10px] text-stone-500 font-mono mt-0.5 block">
                £{packagingPerKitCost.toFixed(2)} per unboxing kit
              </span>
            </div>

            <div className="rounded-xl border border-stone-800/80 bg-stone-900/80 p-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                Wholesale Ingredients (75L)
              </span>
              <div className="font-mono text-2xl font-bold text-amber-400 mt-1">
                £{totalIngredientsCost50.toFixed(2)}
              </div>
              <span className="text-[10px] text-stone-500 font-mono mt-0.5 block">
                £{ingredientPerKitCost.toFixed(2)} food cost / kit
              </span>
            </div>

            <div className="rounded-xl border border-stone-800/80 bg-stone-900/80 p-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                One-Time Equipment Tools
              </span>
              <div className="font-mono text-2xl font-bold text-stone-200 mt-1">
                £{totalEquipmentCost.toFixed(2)}
              </div>
              <span className="text-[10px] text-emerald-400 font-mono mt-0.5 block">
                100% paid off on Day 1
              </span>
            </div>

            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3.5 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold block">
                Batch 1 Clear Net Profit
              </span>
              <div className="font-mono text-2xl font-black text-emerald-400 mt-1">
                £{BATCH_FINANCIAL_PROFILE.batchNetProfitGbp.toFixed(2)}
              </div>
              <span className="text-[10px] text-emerald-300/80 font-mono mt-0.5 block">
                Net clear in 1 afternoon
              </span>
            </div>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex border-b border-stone-800 overflow-x-auto gap-2 pb-2">
          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('packaging');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'packaging'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:text-white'
            }`}
          >
            <Package className="h-4 w-4" />
            <span>High-Luxury Packaging (50 Kits)</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('ingredients');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'ingredients'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:text-white'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Wholesale Ingredients BOM (75L Batch)</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('equipment');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'equipment'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:text-white'
            }`}
          >
            <Wrench className="h-4 w-4" />
            <span>One-Time Equipment (£{totalEquipmentCost.toFixed(2)} · 3 Pots Owned)</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('economics');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'economics'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:text-white'
            }`}
          >
            <Coins className="h-4 w-4" />
            <span>Live Scaler & Profit Simulator</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('yumbles');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'yumbles'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-amber-500/40 text-amber-300 hover:text-white'
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-amber-400" />
            <span>Selling on Yumbles (Marketplace Suite)</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('uc_benefits');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'uc_benefits'
                ? 'bg-emerald-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-emerald-500/40 text-emerald-300 hover:text-white'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Universal Credit (Benefits Protection Shield)</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('checklist');
            }}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'checklist'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:text-white'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Master Procurement Checklist</span>
          </button>
        </div>

        {/* TAB 1: LUXURY PACKAGING SUITE */}
        {activeTab === 'packaging' && (
          <div className="space-y-8">
            {/* Unboxing Architecture Visual Guide */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                    <Sparkles className="h-4 w-4" />
                    <span>The Unboxing Ritual · 5-Star Presentation Architecture</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Anatomy of the £29.50–£35.50 Luxury Chilled Meal Kit
                  </h3>
                </div>

                <button
                  onClick={() => {
                    const text = LUXURY_PACKAGING_ITEMS.map(i => 
                      `• ${i.name} (${i.dimensionOrVolume}): 50 units @ £${i.unitCostGbp.toFixed(2)} = £${i.batchCost50Gbp.toFixed(2)} [Supplier: ${i.supplier}]`
                    ).join('\n');
                    copyToClipboard(text, 'all-pkg');
                  }}
                  className="rounded-lg border border-stone-700 bg-stone-950 hover:bg-stone-800 px-3.5 py-2 text-xs font-mono text-stone-200 transition-colors flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <Copy className="h-3.5 w-3.5 text-amber-400" />
                  <span>{copiedKey === 'all-pkg' ? 'Copied All Packaging!' : 'Copy Packaging BOM'}</span>
                </button>
              </div>

              {/* Visual Layer Flow */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-amber-400 font-bold text-[11px]">LAYER 1: OUTER CARTON & SEAL</span>
                    <span className="font-mono text-[10px] text-stone-500">Rigid Barrier</span>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-stone-200">
                    Double-Wall Kraft Mailer + Tamper Tape
                  </h4>
                  <p className="text-stone-400 leading-relaxed text-[11px]">
                    Heavyweight fluted Kraft box (240x200x160mm) sealed with reinforced cold-chain security tape. Puncture-resistant and courier conveyor-proof.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-cyan-400 font-bold text-[11px]">LAYER 2: 48H THERMAL BUFFER</span>
                    <span className="font-mono text-[10px] text-emerald-400">Sub-4°C Hold</span>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-stone-200">
                    Woolcool British Fleece + 2x Hydropac Gels
                  </h4>
                  <p className="text-stone-400 leading-relaxed text-[11px]">
                    100% natural British sheep wool pouch holds contents below 4°C for 48 hours. 2x 500g refrigerant gel packs (-18°C frozen) eliminate soggy cardboard.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-amber-300 font-bold text-[11px]">LAYER 3: THE HIGH TABLE ELEMENTS</span>
                    <span className="font-mono text-[10px] text-stone-500">Table Theatre</span>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-stone-200">
                    Glass Jars, Pipettes & Sourdough Sleeve
                  </h4>
                  <p className="text-stone-400 leading-relaxed text-[11px]">
                    Stand-up matte Cryovac pouch (750ml), micro-perforated sourdough boule wrap, amber glass pot for cultured butter, and 15ml flavour pipette.
                  </p>
                </div>
              </div>

              {/* Plain Black Box & Pouch Savings Banner */}
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-xs font-mono space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-amber-400 font-bold uppercase flex items-center gap-1.5">
                    <span>💡</span> CHEF TKW PACKAGING UPGRADE & CONTAINER SAVINGS:
                  </span>
                  <span className="text-emerald-400 font-bold">SAVING £23+ PER BATCH</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-stone-300 font-sans text-xs">
                  <div>
                    <strong className="text-white font-mono block mb-0.5">• Plain Matte Black Outer Boxes (£1.38 each):</strong>
                    Sleek, minimalist high-end look. Eliminates £350 tooling fees for custom print plates. Works gorgeously with gold/white tamper labels.
                  </div>
                  <div>
                    <strong className="text-white font-mono block mb-0.5">• Cryovac Stand-Up Pouches vs Plastic Tubs:</strong>
                    Using food-grade vacuum heat-seal pouches saves £20–£25 per 50 kits (£0.19 vs £0.65 each). Pouches store completely flat in your kitchen, never crack or pop lids in courier transit, and fit inside Woolcool wrap much better!
                  </div>
                </div>
              </div>
            </div>

            {/* Packaging Component Details Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {LUXURY_PACKAGING_ITEMS.map((item) => (
                <div 
                  key={item.id}
                  className="rounded-xl border border-stone-800 bg-stone-900/80 p-5 space-y-4 hover:border-amber-500/50 transition-colors shadow-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 font-bold">
                        {item.role.replace('_', ' ')}
                      </span>
                      <h4 className="font-serif text-base font-bold text-stone-100">
                        {item.name}
                      </h4>
                      <div className="text-[11px] font-mono text-emerald-400">
                        {item.dimensionOrVolume}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-base font-bold text-stone-100 block">
                        £{item.batchCost50Gbp.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">
                        £{item.unitCostGbp.toFixed(2)} / unit (50 qty)
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-300 leading-relaxed border-t border-stone-800/80 pt-3">
                    {item.luxuryDetails}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono bg-stone-950 p-2.5 rounded-lg border border-stone-800/80">
                    <div>
                      <span className="text-stone-500 block text-[9px] uppercase">UK SUPPLIER SOURCE:</span>
                      <span className="text-stone-200 font-semibold truncate block">{item.supplier}</span>
                      <span className="text-amber-400 text-[10px]">{item.supplierWebsite}</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[9px] uppercase">FOOD SAFETY & COLD CHAIN:</span>
                      <span className="text-emerald-300 font-medium text-[10px] block">{item.thermalSafetyRating}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono text-[10px] text-stone-400">
                      Pack Size: {item.packSize} units
                    </span>
                    <button
                      onClick={() => {
                        const copyString = `Order spec: ${item.name} | Qty: 50 units | Supplier: ${item.supplier} (${item.supplierWebsite}) | Dimensions: ${item.dimensionOrVolume}`;
                        copyToClipboard(copyString, item.id);
                      }}
                      className="rounded border border-stone-700 bg-stone-950 hover:bg-stone-800 px-2.5 py-1 text-[11px] font-mono text-stone-300 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="h-3 w-3 text-stone-400" />
                      <span>{copiedKey === item.id ? 'Copied Spec!' : 'Copy Order Spec'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Packaging Total Callout */}
            <div className="rounded-xl border border-amber-500/30 bg-stone-900/90 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-amber-400 font-bold block">
                  Packaging Budget Summary for 50 Units
                </span>
                <p className="text-xs text-stone-300 mt-1">
                  100% of these 10 components cost <strong className="text-white font-mono">£309.50</strong> total (£6.19 per luxury kit). 
                  Customers happily pay £29.50 because the Woolcool fleece and amber glass jars look and feel like an elite Michelin tasting experience.
                </p>
              </div>

              <div className="font-mono text-right shrink-0">
                <span className="text-2xl font-black text-amber-400">£{totalPackagingCost50.toFixed(2)}</span>
                <span className="text-[10px] text-stone-400 block font-mono">Total 50-Kit Packaging Capital</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WHOLESALE INGREDIENTS BOM */}
        {activeTab === 'ingredients' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    <Layers className="h-4 w-4" />
                    <span>75-Litre Batch Yield · 50 Luxury Meal Kits</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Ayrshire Leek & Potato Velouté Wholesale Bill of Materials
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Calculated for Thursday wholesale market procurement. Every gram and litre costed at real Booker & produce market trade rates.
                  </p>
                </div>

                <button
                  onClick={() => {
                    const text = WHOLESALE_INGREDIENTS_50_KITS.map(i => 
                      `• ${i.ingredient}: ${i.qtyFor50Kits}${i.unit} (Single: ${i.qtyPerKitDisplay}) = £${i.totalCost50KitsGbp.toFixed(2)} [${i.supplier}]`
                    ).join('\n');
                    copyToClipboard(text, 'all-ing');
                  }}
                  className="rounded-lg border border-stone-700 bg-stone-950 hover:bg-stone-800 px-3.5 py-2 text-xs font-mono text-stone-200 transition-colors flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <Copy className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{copiedKey === 'all-ing' ? 'Copied Shopping List!' : 'Copy Wholesale Shopping List'}</span>
                </button>
              </div>

              {/* Wholesale Ingredients Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-stone-950 text-stone-400 uppercase font-mono text-[10px] tracking-wider border-b border-stone-800">
                    <tr>
                      <th className="py-3 px-4">Ingredient & Specification</th>
                      <th className="py-3 px-3">Per Kit</th>
                      <th className="py-3 px-3">50 Kits Total</th>
                      <th className="py-3 px-3">Wholesale Source</th>
                      <th className="py-3 px-3">Trade Pack Price</th>
                      <th className="py-3 px-4 text-right">50-Kit Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800 font-mono">
                    {WHOLESALE_INGREDIENTS_50_KITS.map((item) => (
                      <tr key={item.id} className="hover:bg-stone-950/60 transition-colors">
                        <td className="py-3.5 px-4 font-sans">
                          <div className="font-bold text-stone-100 text-xs">{item.ingredient}</div>
                          <div className="text-[10px] text-stone-400 mt-0.5 leading-snug">{item.chefTommyNote}</div>
                          {item.allergens.length > 0 && (
                            <div className="mt-1 flex gap-1">
                              {item.allergens.map(a => (
                                <span key={a} className="bg-rose-950 text-rose-300 border border-rose-800/80 text-[8px] font-mono px-1.5 py-0.2 rounded font-bold">
                                  {a}
                                </span>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-stone-300 text-[11px] whitespace-nowrap">
                          {item.qtyPerKitDisplay}
                        </td>
                        <td className="py-3.5 px-3 font-bold text-amber-400 text-xs whitespace-nowrap">
                          {item.qtyFor50Kits} {item.unit}
                        </td>
                        <td className="py-3.5 px-3 text-stone-300 text-[11px]">
                          {item.supplier}
                        </td>
                        <td className="py-3.5 px-3 text-stone-400 text-[10px] whitespace-nowrap">
                          {item.supplierPackSize} @ £{item.supplierPackPriceGbp.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-bold text-stone-100 text-xs whitespace-nowrap">
                          £{item.totalCost50KitsGbp.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t-2 border-stone-700 bg-stone-950/80 font-mono">
                    <tr>
                      <td colSpan={5} className="py-3 px-4 font-bold text-stone-200 uppercase tracking-wider text-xs">
                        Total Wholesale Ingredients for 50 Kits (75 Litres)
                      </td>
                      <td className="py-3 px-4 text-right font-black text-emerald-400 text-base">
                        £{totalIngredientsCost50.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Chef Food Cost Insight */}
              <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
                <div className="text-stone-300">
                  <span className="text-amber-400 font-bold block mb-1">CHEF REALITY CHECK: 17.0% FOOD COST</span>
                  At <strong className="text-stone-100">£250.90 total raw food cost</strong> against <strong className="text-emerald-400">£1,475.00 gross pre-orders</strong>, 
                  your raw food cost percentage is just <strong>17.0%</strong>. Restaurant industry targets are 28%–32%. You are running at elite commercial efficiency.
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-xs text-stone-500 block">Food Cost Per Kit:</span>
                  <span className="text-xl font-bold text-emerald-400 font-mono">£{ingredientPerKitCost.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ONE-TIME FIXED EQUIPMENT */}
        {activeTab === 'equipment' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                    <Wrench className="h-4 w-4" />
                    <span>Fixed Capital · 3 Pots Already Owned (Saved £78.50)</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    The Streamlined £{totalEquipmentCost.toFixed(2)} Equipment & Compliance Brigade
                  </h3>
                  <p className="text-xs text-stone-300 mt-1">
                    Chef TKW already owns 3 commercial stockpots! You only need the 750W immersion stick blender, digital probe, precision scale, and impulse heat sealer to begin production.
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs text-stone-400 font-mono block">One-Off Investment:</span>
                  <span className="font-mono text-2xl font-bold text-emerald-400">£{totalEquipmentCost.toFixed(2)}</span>
                  <span className="text-[10px] text-emerald-400/80 font-mono block">Reduced from £324.99</span>
                </div>
              </div>

              {/* Equipment Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {STARTUP_EQUIPMENT_ITEMS.map((item) => (
                  <div 
                    key={item.id}
                    className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3.5 hover:border-amber-500/40 transition-colors shadow-md"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-mono text-amber-400 uppercase font-bold tracking-wider">
                          {item.category.replace('_', ' ')}
                        </span>
                        <h4 className="font-serif text-base font-bold text-stone-100 mt-0.5">
                          {item.name}
                        </h4>
                      </div>

                      <div className="font-mono text-base font-bold text-emerald-400 shrink-0">
                        £{item.totalCostGbp.toFixed(2)}
                      </div>
                    </div>

                    <p className="text-xs text-stone-300 leading-relaxed font-sans">
                      {item.spec}
                    </p>

                    <div className="p-3 rounded-lg bg-stone-900 border border-stone-800/80 space-y-1 text-xs">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-stone-500 uppercase text-[9px]">SUPPLIER:</span>
                        <span className="text-stone-300 font-medium">{item.supplier}</span>
                      </div>
                      <div className="text-[10px] text-amber-300/80 font-mono">
                        {item.supplierUrlHint}
                      </div>
                    </div>

                    <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-2.5 text-[11px] text-amber-200 italic font-serif leading-snug">
                      "{item.chefTommyTip}"
                    </div>
                  </div>
                ))}
              </div>

              {/* Equipment Payback Note */}
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 text-xs font-mono space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase text-[11px]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>The Day-1 Self-Funded Rule</span>
                </div>
                <p className="text-stone-300 leading-relaxed font-sans">
                  Because 50 pre-sold meal kits generate <strong>£1,475.00 cash upfront</strong>, and your raw batch fulfillment costs are <strong>£894.78</strong>, 
                  your net profit on your very first Thursday drop is <strong>£580.22</strong>. 
                  This pays off your entire <strong>£324.99 equipment setup on Day 1</strong>, leaving you with <strong>£255.23 clear profit</strong> in your pocket on your opening week.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LIVE SCALER & PROFIT SIMULATOR */}
        {activeTab === 'economics' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                    <Coins className="h-4 w-4" />
                    <span>Real-Time Cashflow Modeller</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Live Batch Volume & Profit Scaler
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Adjust your drop size and pricing to see exact wholesale costs, courier fees, and clear take-home profit.
                  </p>
                </div>

                <div className="text-right shrink-0 font-mono">
                  <span className="text-xs text-stone-400 block">Projected Net Margin:</span>
                  <span className="text-xl font-bold text-emerald-400">{simMarginPct}% Clear</span>
                </div>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-6">
                  {/* Batch Volume Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-stone-300 font-medium">Weekly Pre-Sold Drop Size:</span>
                      <span className="font-mono text-base font-bold text-amber-400 bg-stone-950 px-2.5 py-1 rounded border border-stone-800">
                        {simBatchSize} Meal Kits
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      step="5"
                      value={simBatchSize}
                      onChange={(e) => setSimBatchSize(Number(e.target.value))}
                      className="w-full accent-amber-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                      <span>20 kits (Easy start)</span>
                      <span>50 kits (First Drop Target)</span>
                      <span>100 kits (Double Pot Run)</span>
                    </div>
                  </div>

                  {/* Price Per Kit Selector */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-stone-300 font-medium">Price Per Kit:</span>
                      <span className="font-mono text-base font-bold text-emerald-400 bg-stone-950 px-2.5 py-1 rounded border border-stone-800">
                        £{simKitPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[29.50, 35.50, 38.00].map((p) => (
                        <button
                          key={p}
                          onClick={() => {
                            kitchenAudio.playStepComplete();
                            setSimKitPrice(p);
                          }}
                          className={`py-2 px-3 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                            simKitPrice === p
                              ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                              : 'border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200'
                          }`}
                        >
                          £{p.toFixed(2)} {p === 29.50 ? '(Leek & Potato)' : p === 35.50 ? '(Crème de Barry)' : '(Chicken Feast)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cost Breakdown Waterfall */}
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between text-stone-300 font-bold">
                      <span>Gross Pre-Order Inflow:</span>
                      <span className="text-emerald-400 font-mono">£{simGross.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- Wholesale Ingredients (17% target):</span>
                      <span className="text-rose-400">-£{simIngredientsCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- High-Luxury Packaging Suite (£6.19/kit):</span>
                      <span className="text-rose-400">-£{simPackagingCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- DHL Next-Day Chilled Courier (£5.95/kit):</span>
                      <span className="text-rose-400">-£{simCourierCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- PayPal 1-Click Merchant Fee (2.5%):</span>
                      <span className="text-rose-400">-£{simMerchantFee.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-stone-800 pt-2 flex justify-between text-stone-200 font-bold">
                      <span>Total Fulfillment Outlay:</span>
                      <span className="text-stone-300">£{simTotalFulfillment.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Right 6 cols: Big Take-Home Payout Card */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl border-2 border-emerald-500/60 bg-stone-950 p-6 sm:p-8 space-y-6 shadow-2xl">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                        Verified Net Cash in Your Bank
                      </span>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-mono text-4xl sm:text-5xl font-black text-stone-100">
                          £{simNetProfit.toFixed(0)}
                        </span>
                        <span className="text-stone-400 text-sm font-serif">clear net profit per drop</span>
                      </div>
                      <span className="text-xs text-stone-400 font-mono mt-1 block">
                        £{simProfitPerKit.toFixed(2)} clear profit per single kit sold
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-stone-800 pt-4">
                      <div className="rounded-lg bg-stone-900/80 p-3.5 border border-stone-800">
                        <span className="text-[10px] font-mono text-stone-400 block uppercase">MONTHLY PROFIT (4 WEEKS):</span>
                        <span className="font-mono text-2xl font-bold text-emerald-400 mt-1 block">
                          £{(simNetProfit * 4.33).toFixed(0)}
                        </span>
                        <span className="text-[10px] text-stone-500">1 afternoon prep/week</span>
                      </div>

                      <div className="rounded-lg bg-stone-900/80 p-3.5 border border-stone-800">
                        <span className="text-[10px] font-mono text-stone-400 block uppercase">ANNUAL RUN-RATE:</span>
                        <span className="font-mono text-2xl font-bold text-amber-400 mt-1 block">
                          £{(simNetProfit * 52).toFixed(0)}
                        </span>
                        <span className="text-[10px] text-stone-500">Zero restaurant rent</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs text-amber-200 leading-relaxed font-serif">
                      "At <strong>{simBatchSize} kits</strong>, you gross <strong>£{simGross.toFixed(0)}</strong> before buying anything. 
                      You pay Booker and Woolcool <strong>£{simTotalFulfillment.toFixed(0)}</strong>, hand the boxes to DHL at your door, and keep <strong>£{simNetProfit.toFixed(0)}</strong> clear."
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MASTER PROCUREMENT CHECKLIST */}
        {activeTab === 'checklist' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Countdown to Drop 1 · Execution Timeline</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Master Procurement & Launch Checklist
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Tick off each phase as you order equipment, secure packaging, and prepare your kitchen for your first 50 kits.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-emerald-400 font-bold">
                    {checkedTaskIds.length} / 8 Tasks Done
                  </span>
                </div>
              </div>

              {/* Checklist Items */}
              <div className="space-y-3 font-sans">
                {[
                  {
                    id: 'chk-fsa-reg',
                    phase: 'PHASE 1: LEGAL & COMPLIANCE',
                    title: 'FSA Local Council Registration & Level 2 Hygiene Cert',
                    cost: '£15.00',
                    action: 'Complete free council online food registration & take 2h Level 2 cert online.'
                  },
                  {
                    id: 'chk-equipment-nisbets',
                    phase: 'PHASE 2: ONE-OFF EQUIPMENT',
                    title: 'Order 20L Heavy Stockpot, 750W Stick Blender & Thermapen',
                    cost: '£309.99',
                    action: 'Nisbets & ETI orders placed. Check 3-ply sandwich base pot and calibrate probe.'
                  },
                  {
                    id: 'chk-woolcool-packaging',
                    phase: 'PHASE 3: LUXURY PACKAGING SUITE',
                    title: 'Order 50x Woolcool Liners & 100x Hydropac Gel Ice Packs',
                    cost: '£134.50',
                    action: 'Delivered to flat. Freeze all 100 gel packs flat in freezer at -18°C for 48 hours.'
                  },
                  {
                    id: 'chk-amber-jars-pouches',
                    phase: 'PHASE 3: LUXURY PACKAGING SUITE',
                    title: 'Source 50x Stand-Up Cryovac Pouches & Amber Glass Butter Pots',
                    cost: '£46.50',
                    action: 'PouchDirect & Ampulla orders arrived. Ready for sanitized batch filling.'
                  },
                  {
                    id: 'chk-bread-sourdough',
                    phase: 'PHASE 4: ARTISAN BAKERY SUPPLY',
                    title: 'Reserve 50x Par-Baked Artisan Sourdough Boules (550g)',
                    cost: '£70.00',
                    action: 'Booker Artisan or local bakery supply account locked for Thursday morning pickup.'
                  },
                  {
                    id: 'chk-preorders-lock',
                    phase: 'PHASE 5: PRE-ORDER CASH COLLECTION',
                    title: 'Lock 50 Pre-Orders via PayPal / 1-Click Drop by Wednesday 23:59',
                    cost: '+£1,475.00 inflow',
                    action: 'Hard order lock. Exactly 50 kits paid = exact wholesale market shopping list.'
                  },
                  {
                    id: 'chk-wholesale-thursday',
                    phase: 'PHASE 6: INGREDIENT SOURCING',
                    title: 'Thursday 08:00 Wholesale Run (21kg Potatoes, 16kg Leeks, Butter, Cream)',
                    cost: '£180.90',
                    action: 'Buy with customer pre-order cash. Transport to flat kitchen prep counter.'
                  },
                  {
                    id: 'chk-cook-dhl-dispatch',
                    phase: 'PHASE 7: BATCH COOK & DISPATCH',
                    title: 'Thursday 09:00 Cook Steps 1–20, Pack Woolcool Boxes, DHL 14:00 Pickup',
                    cost: '£297.50 (Courier)',
                    action: 'Rapid-cool to <5°C, seal pouches, slap 4x6 barcode labels, hand to courier.'
                  }
                ].map((task) => {
                  const isDone = checkedTaskIds.includes(task.id);
                  return (
                    <div 
                      key={task.id}
                      onClick={() => toggleChecklist(task.id)}
                      className={`rounded-xl border p-4 transition-all cursor-pointer flex items-start gap-4 ${
                        isDone 
                          ? 'border-emerald-500/50 bg-emerald-950/20' 
                          : 'border-stone-800 bg-stone-950 hover:border-stone-700'
                      }`}
                    >
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isDone 
                          ? 'border-emerald-500 bg-emerald-500 text-stone-950' 
                          : 'border-stone-700 bg-stone-900'
                      }`}>
                        {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                            {task.phase}
                          </span>
                          <span className={`font-mono text-xs font-bold ${isDone ? 'text-emerald-400' : 'text-stone-300'}`}>
                            {task.cost}
                          </span>
                        </div>
                        <h4 className={`text-sm font-semibold transition-colors ${isDone ? 'text-emerald-200 line-through' : 'text-stone-100'}`}>
                          {task.title}
                        </h4>
                        <p className="text-xs text-stone-400 leading-snug">
                          {task.action}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SELLING ON YUMBLES (MARKETPLACE SUITE) */}
        {activeTab === 'yumbles' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Master Verdict Banner */}
            <div className="rounded-2xl border border-amber-500/50 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-stone-800 pb-6">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                    <ShoppingBag className="h-4 w-4" />
                    <span>Marketplace Analysis & Expansion Strategy · {YUMBLES_MARKETPLACE_PROFILE.marketplaceName}</span>
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-stone-100">
                    Selling Gourmet Kits on Yumbles: Strategy, Requirements & Economics
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                    {YUMBLES_MARKETPLACE_PROFILE.verdictSummary}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-5 text-center shrink-0 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold block">
                    Chef TKW Strategic Verdict
                  </span>
                  <div className="text-2xl font-black text-emerald-400 font-mono">
                    100% GREEN LIGHT
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300/80 block">
                    Zero Ad Spend · 18% Pay-on-Sale Cut
                  </span>
                </div>
              </div>

              {/* 3 Core Strategic Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-amber-400 font-bold uppercase">01. ZERO AD SPEND RISK</span>
                    <Coins className="h-4 w-4 text-amber-400" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-stone-100">250k Pre-Qualified Foodies</h4>
                  <p className="text-xs text-stone-300 leading-relaxed font-sans">
                    You don't need to burn £500/month learning Facebook or Google ads. Yumbles already attracts UK customers specifically browsing to buy independent British chef food gifts and luxury hampers.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-rose-400 font-bold uppercase">02. CUPCAKE PATISSERIE FIT</span>
                    <Sparkles className="h-4 w-4 text-rose-400" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-stone-100">Huge Bakery Gifting Audience</h4>
                  <p className="text-xs text-stone-300 leading-relaxed font-sans">
                    Yumbles customers love artisanal bakery. Your 5-flavor cupcake collection (4-pack & 6-pack) is a prime candidate for corporate hampers, birthdays, and weekend dining additions.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400 font-bold uppercase">03. BATCH POSTAL DISPATCH</span>
                    <Truck className="h-4 w-4 text-cyan-400" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-stone-100">Operates on Your Schedule</h4>
                  <p className="text-xs text-stone-300 leading-relaxed font-sans">
                    Unlike Deliveroo on-demand hot food, Yumbles is built for batch makers: cook on Wednesday, pack in Woolcool, and dispatch DHL 24h on Thursday for Friday arrival.
                  </p>
                </div>
              </div>
            </div>

            {/* SECTION 1: BUSINESS REQUIREMENTS FOR YUMBLES */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Compliance & Marketplace Standards</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Business Requirements for Selling Gourmet Kits on Yumbles
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Yumbles maintains strict artisan standards to protect its brand. Here is the exact 6-point checklist needed to get approved:
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-3 py-1.5 rounded-lg font-bold shrink-0">
                  Status: 100% Prepared in this App
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  {
                    title: '1. Local Council Food Business Registration',
                    authority: 'Food Standards Agency (FSA)',
                    cost: 'FREE',
                    timeline: 'Instant online (28 days before trading)',
                    desc: 'Mandatory statutory registration with your local municipal council Environmental Health department under the Food Safety Act 1990. Qualifies your domestic kitchen for official inspection and a 5-star hygiene rating.',
                    tommyPrep: 'Fill in the free 5-minute online form on your local borough website.'
                  },
                  {
                    title: '2. Level 2 Food Hygiene & Safety Certificate',
                    authority: 'Catering & Perishables Standard',
                    cost: '£15.00',
                    timeline: '2 hours online course',
                    desc: 'Proves accredited knowledge of cross-contamination prevention, chilled food storage, rapid blast cooling methods, and HACCP (Hazard Analysis Critical Control Point) controls for fresh perishables.',
                    tommyPrep: 'High Speed Training or Virtual College accredited Level 2 cert.'
                  },
                  {
                    title: '3. Natasha\'s Law Allergen Compliance',
                    authority: 'UK PPDS Regulations',
                    cost: '£0.00 (Built-in)',
                    timeline: 'Immediate template ready',
                    desc: 'Every pre-packed meal kit and soup pouch must feature a printed label stating the exact product name, full ingredient list, and all recognized allergens typed in BOLD CAPITALS (e.g. MILK, CELERY, WHEAT/GLUTEN).',
                    tommyPrep: 'Exact Natasha\'s Law label text for all 3 soups is already prepared in this app.'
                  },
                  {
                    title: '4. 48-Hour Cold Chain Thermal Proof',
                    authority: 'Sub-4°C Courier Perishables Rule',
                    cost: '£6.19 / kit (Woolcool + Gels)',
                    timeline: 'Validated packaging',
                    desc: 'Yumbles requires that fresh chilled kits arrive below 4°C. Our packaging specification—100% British sheep wool fleece liners and dual Hydropac 500g ice gel packs pre-frozen at -18°C—guarantees safe sub-4°C temps for 48 hours.',
                    tommyPrep: 'Woolcool fleece liners and dual ice gel packs meet and exceed their thermal SLA.'
                  },
                  {
                    title: '5. Product & Public Liability Insurance',
                    authority: 'Commercial Artisan Food Cover',
                    cost: '~£12–£15 / month',
                    timeline: 'Instant policy activation',
                    desc: 'Standard £2M to £5M indemnity insurance policy covering food preparation and courier dispatch. Required by all UK marketplaces to protect both the chef and customers against accidental liability claims.',
                    tommyPrep: 'BGi.uk or Direct Line for Business caterer policy.'
                  },
                  {
                    title: '6. Tracked 24-Hour Courier SLA',
                    authority: 'DHL / DPD / Royal Mail Tracked 24',
                    cost: '£5.95 / box',
                    timeline: 'Thursday pickup for Friday arrival',
                    desc: 'Makers must use a reputable tracked 24-hour courier service. Tracking codes must be entered into the Yumbles seller portal on the day of dispatch so the recipient receives live delivery countdown notifications.',
                    tommyPrep: 'Book Thursday doorstep collection via DHL Parcel UK / DPD.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3 flex flex-col justify-between hover:border-amber-500/40 transition-colors">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">{item.authority}</span>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/80 font-bold">{item.cost}</span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-stone-100">{item.title}</h4>
                      <p className="text-xs text-stone-300 leading-relaxed font-sans">{item.desc}</p>
                    </div>

                    <div className="rounded-lg bg-stone-900 border border-stone-800 p-2.5 space-y-1 text-[11px] font-mono">
                      <div className="text-stone-400 text-[10px] uppercase font-bold">Chef TKW Action:</div>
                      <div className="text-amber-200">{item.tommyPrep}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 2: COMMISSION STRUCTURES & PAYOUT MECHANICS */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                    <Percent className="h-4 w-4" />
                    <span>Commercial Terms & Settlement Mechanics</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Yumbles Commission Structures & Real Take-Home Payouts
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    Yumbles charges a standard <strong>18% + VAT success fee</strong> on completed items. Zero listing fees, zero monthly subscriptions, and zero payment processing deductions.
                  </p>
                </div>

                {/* Product Toggle */}
                <div className="flex rounded-xl bg-stone-950 p-1 border border-stone-800 shrink-0">
                  <button
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setSelectedYumblesProduct('soup');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      selectedYumblesProduct === 'soup'
                        ? 'bg-amber-500 text-stone-950'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    £35 Soup Meal Kit
                  </button>
                  <button
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setSelectedYumblesProduct('cupcakes');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                      selectedYumblesProduct === 'cupcakes'
                        ? 'bg-amber-500 text-stone-950'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    £24 Cupcake Box (6-Pack)
                  </button>
                </div>
              </div>

              {/* Real Fee Waterfall for Selected Product */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3 font-mono text-xs">
                    <div className="flex justify-between text-stone-100 font-bold text-sm border-b border-stone-800 pb-2">
                      <span>{selectedYumblesProduct === 'soup' ? 'Gourmet Soup Velouté Kit (2-Person)' : 'Signature 5-Flavor Patisserie Cupcakes (6-Pack)'}</span>
                      <span className="text-emerald-400">{selectedYumblesProduct === 'soup' ? '£35.00' : '£24.00'}</span>
                    </div>

                    <div className="flex justify-between text-rose-300">
                      <span>- Yumbles Platform Commission (18% success fee):</span>
                      <span className="font-bold">{selectedYumblesProduct === 'soup' ? '-£6.30' : '-£4.32'}</span>
                    </div>

                    <div className="flex justify-between text-stone-300 font-semibold bg-stone-900/60 p-2 rounded">
                      <span>= Net Maker Payout From Yumbles:</span>
                      <span className="text-amber-300">{selectedYumblesProduct === 'soup' ? '£28.70' : '£19.68'}</span>
                    </div>

                    <div className="flex justify-between text-stone-400 text-[11px] pt-1">
                      <span>- Raw Wholesale Ingredients:</span>
                      <span className="text-rose-400">{selectedYumblesProduct === 'soup' ? '-£5.02' : '-£2.40'}</span>
                    </div>

                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- Packaging Suite (Plain Black Box + Pouches / Inserts):</span>
                      <span className="text-rose-400">{selectedYumblesProduct === 'soup' ? '-£5.60' : '-£1.20'}</span>
                    </div>

                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- DHL Chilled / Tracked Courier:</span>
                      <span className="text-rose-400">{selectedYumblesProduct === 'soup' ? '-£5.95' : '-£3.95'}</span>
                    </div>

                    <div className="flex justify-between text-stone-400 text-[11px]">
                      <span>- Payment Gateway Fees (Stripe/Card):</span>
                      <span className="text-emerald-400">£0.00 (Covered by Yumbles!)</span>
                    </div>

                    <div className="border-t-2 border-stone-700 pt-3 flex justify-between items-baseline">
                      <span className="text-sm font-bold text-stone-100 uppercase">Chef TKW Net Take-Home In Bank:</span>
                      <span className="text-2xl font-black text-emerald-400">
                        {selectedYumblesProduct === 'soup' ? '£12.13' : '£12.13'}
                      </span>
                    </div>
                  </div>

                  {/* BACS Settlement Mechanics */}
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2 text-xs font-sans">
                    <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase">
                      <Building2 className="h-4 w-4" />
                      <span>Bi-Monthly Automated BACS Settlement Schedule</span>
                    </div>
                    <p className="text-stone-300 leading-relaxed text-xs">
                      Yumbles deposits maker earnings directly into your UK bank account twice a month (typically on the <strong>1st</strong> and <strong>16th</strong> of each month). 
                      Unlike direct card processing where you handle fraud or disputes, Yumbles manages customer payments and remittance, meaning steady, predictable deposits with zero credit card chargeback headaches.
                    </p>
                  </div>
                </div>

                {/* Right Column: Comparative Profit Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border-2 border-amber-500/60 bg-stone-950 p-6 space-y-5 shadow-2xl">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                        Clean Net Margin After All Fees
                      </span>
                      <div className="text-4xl font-mono font-black text-stone-100 mt-1">
                        {selectedYumblesProduct === 'soup' ? '34.7%' : '50.5%'}
                      </div>
                      <span className="text-xs text-stone-400 font-serif">
                        {selectedYumblesProduct === 'soup' 
                          ? '£12.13 clean profit per soup kit with ZERO personal ad spend' 
                          : '£12.13 clean profit on a 6-pack cupcake box'}
                      </span>
                    </div>

                    <div className="space-y-2.5 border-t border-stone-800 pt-4 font-mono text-xs">
                      <div className="flex justify-between text-stone-300">
                        <span>15 Kits / Week on Yumbles:</span>
                        <span className="font-bold text-emerald-400">£181.95 clear / week</span>
                      </div>
                      <div className="flex justify-between text-stone-300">
                        <span>30 Kits / Week on Yumbles:</span>
                        <span className="font-bold text-emerald-400">£363.90 clear / week</span>
                      </div>
                      <div className="flex justify-between text-stone-300">
                        <span>Monthly Extra Net Profit:</span>
                        <span className="font-bold text-amber-400">£788.00–£1,576.00</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 text-xs text-amber-200 font-serif leading-relaxed">
                      "Because your raw food cost is only ~17%, giving up 18% to Yumbles is the best marketing deal in the UK: you get 250,000 customers browsing your food, and you only pay them when cash is in hand."
                    </div>
                  </div>
                </div>
              </div>

              {/* Multi-Channel Economic Comparison Table */}
              <div className="space-y-3 pt-4 border-t border-stone-800">
                <h4 className="font-serif text-lg font-bold text-stone-100">
                  Channel Profitability Matrix: Direct Showroom vs Yumbles vs Deliveroo
                </h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-sans">
                    <thead className="bg-stone-950 text-stone-400 uppercase font-mono text-[10px] tracking-wider border-b border-stone-800">
                      <tr>
                        <th className="py-3 px-4">Sales Channel</th>
                        <th className="py-3 px-3">Price</th>
                        <th className="py-3 px-3">Platform Cut</th>
                        <th className="py-3 px-3">Food & Pack</th>
                        <th className="py-3 px-3">Delivery</th>
                        <th className="py-3 px-3">Net Profit</th>
                        <th className="py-3 px-3">Net Margin</th>
                        <th className="py-3 px-4">Customer Acquisition (CAC)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800 font-mono text-xs">
                      {YUMBLES_MARKETPLACE_PROFILE.unitEconomicsComparison.map((row, idx) => (
                        <tr key={idx} className={row.channel.includes('Yumbles') ? 'bg-amber-500/5 font-semibold text-amber-200' : 'hover:bg-stone-950/60'}>
                          <td className="py-3.5 px-4 font-sans font-bold text-stone-100">
                            {row.channel}
                          </td>
                          <td className="py-3.5 px-3">£{row.sellingPrice.toFixed(2)}</td>
                          <td className="py-3.5 px-3 text-rose-400">£{row.platformCut.toFixed(2)}</td>
                          <td className="py-3.5 px-3 text-stone-400">£{(row.ingredientsCost + row.packagingCost).toFixed(2)}</td>
                          <td className="py-3.5 px-3 text-stone-400">£{row.courierCost.toFixed(2)}</td>
                          <td className="py-3.5 px-3 text-emerald-400 font-bold text-sm">£{row.netProfit.toFixed(2)}</td>
                          <td className="py-3.5 px-3 text-stone-200">{row.netMarginPct}%</td>
                          <td className="py-3.5 px-4 font-sans text-stone-400 text-[11px]">{row.customerAcquisitionCost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* SECTION 3: POTENTIAL REACH & AUDIENCE DEMOGRAPHICS */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                    <TrendingUp className="h-4 w-4" />
                    <span>Market Size & Expansion Channels</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Potential Reach & Customer Demographics on Yumbles
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    How listing on Yumbles scales Chef TKW's business from a hyper-local neighborhood drop to a national UK gourmet brand:
                  </p>
                </div>
                <div className="font-mono text-right shrink-0">
                  <span className="text-xs text-stone-400 block">Total Active Reach:</span>
                  <span className="text-xl font-bold text-cyan-400">250,000+ UK Foodies</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 font-sans">
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">DEMOGRAPHIC PROFILE</span>
                  <h4 className="font-serif text-lg font-bold text-stone-100">Affluent ABC1 Food Lovers</h4>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    Yumbles shoppers are 30–65 years old, high-disposable-income foodies, dinner party hosts, and thoughtful gift buyers who intentionally seek out independent British food makers over supermarket mass production.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">BASKET VALUE</span>
                  <h4 className="font-serif text-lg font-bold text-stone-100">£38–£65 Average Order</h4>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    Shoppers rarely buy just one single item. They routinely bundle a soup velouté meal kit with a 6-pack of artisan cupcakes, or buy dual-dinner kits for weekend entertaining.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">GEOGRAPHIC REACH</span>
                  <h4 className="font-serif text-lg font-bold text-stone-100">Nationwide UK Coverage</h4>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    Orders flow from London, Edinburgh, Cotswolds, Manchester, Bath, and rural towns across England, Scotland, and Wales. Your domestic kitchen becomes a national direct-to-consumer brand.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-2">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">SEASONAL SURGES</span>
                  <h4 className="font-serif text-lg font-bold text-stone-100">Autumn & Winter Peak</h4>
                  <p className="text-xs text-stone-300 leading-relaxed">
                    September to March is peak soup and comfort dining season. November/December sees a 3x–4x spike in corporate and family gourmet gifting hampers, creating huge revenue surges.
                  </p>
                </div>
              </div>

              {/* Weekly Production Rhythm */}
              <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3 font-sans">
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold tracking-wider block">
                  The Hybrid Workflow: How Chef TKW Operates Both Direct & Yumbles on 1 Cooking Day
                </span>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 space-y-1">
                    <span className="text-amber-400 font-bold block text-[11px]">WEDNESDAY 23:59</span>
                    <span className="text-stone-200 block font-sans">Order Tally Locked</span>
                    <p className="text-stone-400 font-sans text-[11px]">
                      Combine 20 direct website pre-orders + 15 Yumbles marketplace orders = 35 total kits.
                    </p>
                  </div>
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 space-y-1">
                    <span className="text-blue-400 font-bold block text-[11px]">THURSDAY 08:00</span>
                    <span className="text-stone-200 block font-sans">1 Batch Cook in 3 Pots</span>
                    <p className="text-stone-400 font-sans text-[11px]">
                      Cook all 35 portions in one morning. Chill rapidly and heat-seal in Cryovac pouches.
                    </p>
                  </div>
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 space-y-1">
                    <span className="text-emerald-400 font-bold block text-[11px]">THURSDAY 14:00</span>
                    <span className="text-stone-200 block font-sans">Single DHL Courier Pickup</span>
                    <p className="text-stone-400 font-sans text-[11px]">
                      Pack Plain Black boxes with Woolcool fleece & ice packs. DHL van collects all 35 boxes together.
                    </p>
                  </div>
                  <div className="bg-stone-900 p-3 rounded-lg border border-stone-800 space-y-1">
                    <span className="text-purple-400 font-bold block text-[11px]">FRIDAY 12:00</span>
                    <span className="text-stone-200 block font-sans">Nationwide Unboxing</span>
                    <p className="text-stone-400 font-sans text-[11px]">
                      Customers across the UK enjoy gourmet dinner. Direct cash is in Stripe; Yumbles remits bi-monthly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick-Copy Application Bio */}
            <div className="rounded-2xl border border-amber-500/30 bg-stone-950 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-serif text-lg font-bold text-stone-100 block">
                  Ready to Apply as an Artisan Maker on Yumbles?
                </span>
                <p className="text-xs text-stone-400">
                  Application takes ~10 minutes at <strong className="text-amber-400 font-mono">yumbles.com/sell</strong>. Use this pre-drafted chef bio:
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    const text = `🥩 TKW GOURMET FOOD LABS — YUMBLES SELLER APPLICATION BIO
Founder: Chef TKW (41 Years Commercial Banquet & Elite Catering Experience)
Brand: TKW Gourmet Food Labs (Prime Scottish Meats, Gourmet Chicken Kits, Artisan Soups & Patisserie)
Products: 
• Plan A Luxury Dinner Party for 6 (£325): 6 complete dining boxes professionally prepared & finished at home
• The Scottish Côte de Boeuf Masterclass (£110 for 2): 1kg dry-aged beef forerib, Maître d’Hôtel butter, peppercorn-whisky jus, duck-fat spuds & turned veg
• Scottish Lamb Showpiece Feasts (£79–£105 for 2): French-trimmed half racks & bacon-wrapped stuffed cannons with rosemary-redcurrant jus & cold butter finish
• The Tunnel-Boned Roast Showstopper (£79.00, Feeds 6–8): Hand-deboned 1.8kg+ free-range chicken in smoked bacon lattice with Cumberland sausage, wild mushroom, asparagus & pistachio farce, Maple-Mustard Glaze & Cider Tarragon Jus
• The Supreme Luxury Bundle (£79.50 Double Box): 2 Pancetta-wrapped bone-in chicken supremes, wild mushroom duxelles, red wine jus, potatoes, veg & 4 cupcakes (vacuum-sealed)
• The Rustic Bistro Kit (£45): Pancetta-wrapped stuffed bone-in thighs & drumsticks (zero food waste)
• 24h Buttermilk Crispy Chicken Fingers (£28.50 Add-On / £48.00 2-Person Feast): 10 Jumbo fingers + seasoned dredge shaker bag & 2 dipping glazes
• Highland Balmoral Chicken Feast (£36.00 Solo / £62.00 Sharing)
• Artisan Chilled Soups (Ayrshire Leek & Potato, Royal Crème de Barry, Midnight Versailles French Onion)
• Bake-at-home artisan sourdough boules & cultured chive butter
• Signature 5-Flavor Patisserie Cupcake Boxes (Molten Chocolate Lava, Salted Caramel, Lemon Meringue, Wild Raspberry, Pecan Coconut)
Packaging & Logistics: 
• Heavyweight Plain Matte Black Mailer Boxes (Zero branding plates needed)
• 100% British Woolcool Sheep Wool Thermal Liners (48h sub-4°C guarantee)
• Dual Hydropac 500g Ice Gel Packs (-18°C frozen)
• Stand-up Cryovac vacuum pouches (leak-proof, airtight)
• Nationwide DHL Next-Day Chilled Cold-Chain Tracked 24.
Compliance:
• FSA Local Authority Food Business Registered
• Level 2 Food Hygiene & Safety for Catering Certified
• 100% Natasha's Law Pre-Packed Allergen Labelling (Bold Allergens).`;
                    copyToClipboard(text, 'yumbles-app-copy');
                  }}
                  className="rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 px-4 py-2.5 text-xs font-mono font-bold text-stone-200 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <Copy className="h-4 w-4 text-amber-400" />
                  <span>{copiedKey === 'yumbles-app-copy' ? 'Copied Application Bio!' : 'Copy Pre-Drafted Yumbles Bio'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: UNIVERSAL CREDIT (BENEFITS PROTECTION SHIELD) */}
        {activeTab === 'uc_benefits' && (
          <div className="space-y-8 animate-fadeIn">
            {/* The Big Reassuring Headline Banner */}
            <div className="rounded-2xl border-2 border-emerald-500/60 bg-gradient-to-br from-emerald-950/40 via-stone-950 to-stone-950 p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-stone-800 pb-6">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                    <ShieldCheck className="h-4 w-4" />
                    <span>UK DWP Self-Employment & Benefits Compliance Guide</span>
                  </div>
                  <h2 className="font-serif text-3xl font-medium text-stone-100">
                    "I'm on Universal Credit: Can I Register a Business Without Affecting My Benefits?"
                  </h2>
                  <p className="text-sm text-stone-200 leading-relaxed font-sans">
                    <strong className="text-emerald-400 font-bold">YES, 100%!</strong> Under official UK Department for Work and Pensions (DWP) regulations, you can register as self-employed without having your Universal Credit terminated or stopped. In fact, DWP has specific rules designed to help you start your business safely.
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/60 bg-emerald-950/60 p-5 text-center shrink-0 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold block">
                    DWP Statutory Protection
                  </span>
                  <div className="text-2xl font-black text-emerald-400 font-mono">
                    12-MONTH GRACE
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300/80 block">
                    Minimum Income Floor (MIF) Suspended
                  </span>
                </div>
              </div>

              {/* 4 Pillars of Universal Credit Protection */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {UNIVERSAL_CREDIT_GUIDE.keyRules.map((rule, idx) => (
                  <div key={idx} className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                        <span>RULE #{idx + 1}</span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-stone-100">{rule.rule}</h4>
                      <p className="text-xs text-stone-300 leading-relaxed font-sans">{rule.explanation}</p>
                    </div>

                    <div className="rounded-lg bg-emerald-950/40 border border-emerald-800/60 p-2.5 text-[11px] font-mono text-emerald-200">
                      <strong>Chef TKW Action:</strong> {rule.actionForTommy}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* INTERACTIVE UC CASHFLOW CALCULATOR */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                    <Scale className="h-4 w-4" />
                    <span>Real-Time DWP Taper Modeller</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-stone-100 mt-1">
                    Universal Credit Take-Home Cash & Protection Simulator
                  </h3>
                  <p className="text-xs text-stone-400 mt-1">
                    See exactly how many boxes you sell, how your wholesale expenses offset your earnings, and the extra net cash in your pocket:
                  </p>
                </div>

                <div className="text-right shrink-0 font-mono">
                  <span className="text-xs text-stone-400 block">DWP Taper Rule:</span>
                  <span className="text-lg font-bold text-emerald-400">55p per £1 Net Profit</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left 6 cols: Slider & Outlays */}
                <div className="lg:col-span-6 space-y-6">
                  {/* Monthly Volume Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-stone-300 font-medium">Monthly Kits Sold (Direct + Yumbles):</span>
                      <span className="font-mono text-base font-bold text-amber-400 bg-stone-950 px-2.5 py-1 rounded border border-stone-800">
                        {ucMonthlyKits} Meal Kits / Month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="75"
                      step="5"
                      value={ucMonthlyKits}
                      onChange={(e) => setUcMonthlyKits(Number(e.target.value))}
                      className="w-full accent-emerald-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                      <span>10 kits/mo (Gentle Start)</span>
                      <span>30 kits/mo (~7/wk)</span>
                      <span>50 kits/mo (Full Drop)</span>
                      <span>75 kits/mo (High Volume)</span>
                    </div>
                  </div>

                  {/* Waterfall Math */}
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2.5 font-mono text-xs">
                    <div className="flex justify-between text-stone-200 font-bold">
                      <span>Total Customer Gross Revenue:</span>
                      <span className="text-white">£{ucGross.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-rose-300 text-[11px]">
                      <span>- 100% Allowable Wholesale Food (£5.02/kit):</span>
                      <span>-£{(ucMonthlyKits * 5.02).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-rose-300 text-[11px]">
                      <span>- Plain Black Boxes, Pouches, Woolcool & Gels (£5.60/kit):</span>
                      <span>-£{(ucMonthlyKits * 5.60).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-rose-300 text-[11px]">
                      <span>- DHL Next-Day Chilled Courier (£5.95/kit):</span>
                      <span>-£{(ucMonthlyKits * 5.95).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-rose-300 text-[11px]">
                      <span>- Platform Merchant Fees (~£0.74/kit):</span>
                      <span>-£{(ucMonthlyKits * 0.74).toFixed(2)}</span>
                    </div>

                    <div className="border-t border-stone-800 pt-2 flex justify-between text-amber-300 font-bold">
                      <span>Total Deductible Trading Expenses:</span>
                      <span>-£{ucExpenses.toFixed(2)}</span>
                    </div>

                    <div className="border-t-2 border-stone-700 pt-2 flex justify-between text-stone-100 font-bold text-sm">
                      <span>Net Taxable Business Profit (Reported to DWP):</span>
                      <span className="text-amber-400">£{ucNetProfit.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between text-stone-400 text-[11px] pt-1">
                      <span>Universal Credit Taper Adjustment (-55% of Net Profit):</span>
                      <span className="text-rose-400">-£{ucTaperReduction.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Right 6 cols: What Chef TKW Actually Takes Home */}
                <div className="lg:col-span-6">
                  <div className="rounded-2xl border-2 border-emerald-500/60 bg-stone-950 p-6 sm:p-8 space-y-6 shadow-2xl">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                        Extra Spendable Cash in Chef TKW's Pocket
                      </span>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="font-mono text-4xl sm:text-5xl font-black text-emerald-400">
                          +£{ucKeptExtraCash.toFixed(2)}
                        </span>
                        <span className="text-stone-400 text-sm font-serif">extra cash / month</span>
                      </div>
                      <span className="text-xs text-stone-300 font-mono mt-1 block">
                        PLUS your standard Universal Credit award continues to pay your rent & core allowance!
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-stone-800 pt-4 font-mono text-xs">
                      <div className="rounded-lg bg-stone-900/80 p-3 border border-stone-800">
                        <span className="text-[9px] text-stone-400 uppercase block">NET ANNUAL EXTRA CASH:</span>
                        <span className="text-xl font-bold text-emerald-400 mt-0.5 block">
                          £{(ucKeptExtraCash * 12).toFixed(0)}
                        </span>
                        <span className="text-[10px] text-stone-500 font-sans">Pure extra discretionary money</span>
                      </div>
                      <div className="rounded-lg bg-stone-900/80 p-3 border border-stone-800">
                        <span className="text-[9px] text-stone-400 uppercase block">DEDUCTIBLE EXPENSES:</span>
                        <span className="text-xl font-bold text-amber-400 mt-0.5 block">
                          £{ucExpenses.toFixed(0)} / mo
                        </span>
                        <span className="text-[10px] text-stone-500 font-sans">100% tax and UC deductible</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/30 p-3.5 text-xs text-emerald-200 leading-relaxed font-serif">
                      "<strong>The Golden DWP Rule:</strong> You are <em>always</em> financially better off working. For every £100 of net soup profit you make, your UC only reduces by £55, meaning you keep £45 of extra money that you wouldn't have had if you stayed inactive."
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ALLOWABLE EXPENSES CHECKLIST & DWP REGISTRATION SCRIPT */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Allowable Expenses */}
              <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-5">
                <div className="border-b border-stone-800 pb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                    DWP Permitted Business Deductions
                  </span>
                  <h3 className="font-serif text-xl font-bold text-stone-100 mt-1">
                    Allowable Business Expenses (Keep These Receipts!)
                  </h3>
                </div>

                <div className="space-y-3 text-xs font-sans">
                  {UNIVERSAL_CREDIT_GUIDE.allowableBusinessExpenses.map((exp, idx) => (
                    <div key={idx} className="rounded-xl border border-stone-800 bg-stone-950 p-3.5 flex items-start gap-3">
                      <div className="rounded-full bg-amber-500/20 text-amber-400 p-1 mt-0.5">
                        <Receipt className="h-3.5 w-3.5 stroke-[2.5]" />
                      </div>
                      <div>
                        <span className="font-mono text-stone-200 font-bold block">{exp.item}</span>
                        <span className="text-[11px] text-stone-400">{exp.whyDeductible}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* DWP Gateway Interview Script */}
              <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-5">
                <div className="border-b border-stone-800 pb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                    Step-by-Step Reporting Guide
                  </span>
                  <h3 className="font-serif text-xl font-bold text-stone-100 mt-1">
                    How to Register with DWP & What to Say
                  </h3>
                </div>

                <div className="space-y-3 text-xs font-sans">
                  {UNIVERSAL_CREDIT_GUIDE.stepsToRegisterWithDWP.map((step, idx) => (
                    <div key={idx} className="rounded-xl border border-stone-800 bg-stone-950 p-3.5 space-y-1">
                      <span className="font-mono text-emerald-400 font-bold block text-[11px]">
                        STEP 0{idx + 1}
                      </span>
                      <p className="text-stone-300">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    const text = `DWP UNIVERSAL CREDIT JOURNAL DECLARATION:
"I wish to report a change in work and earnings: I am starting self-employment as an independent artisan food producer (Gourmet Soup Lab) producing chilled gourmet soup velouté kits and patisserie for nationwide tracked courier delivery. 
I request a Gateway Interview to establish gainful self-employment and activate my 12-Month Start-up Grace Period. 
I have a complete commercial business plan, ingredient costing BOM, 48-hour cold chain packaging specifications, and food hygiene credentials ready to present."`;
                    copyToClipboard(text, 'dwp-script-copy');
                  }}
                  className="w-full rounded-xl border border-stone-700 bg-stone-950 hover:bg-stone-800 p-3 text-xs font-mono font-bold text-stone-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Copy className="h-4 w-4 text-emerald-400" />
                  <span>{copiedKey === 'dwp-script-copy' ? 'Copied DWP Journal Text!' : 'Copy DWP Online Journal Declaration Text'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

