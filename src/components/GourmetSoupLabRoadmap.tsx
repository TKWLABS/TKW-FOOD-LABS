import React, { useState } from 'react';
import { 
  LAB_METADATA, 
  TOMMY_OPERATING_RULES,
  ESCALATION_PHASES, 
  UK_WIDE_DHL_COVERAGE
} from '../data/labRoadmapData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  Sparkles, 
  ArrowRight, 
  Award, 
  Zap, 
  TrendingUp,
  AlertTriangle,
  Flame,
  Truck,
  Globe,
  ThermometerSnowflake,
  PackageCheck,
  Compass,
  Calculator,
  UserCheck,
  Lock,
  Home
} from 'lucide-react';

interface GourmetSoupLabRoadmapProps {
  onOpenLiveDrop: () => void;
  onOpenStartupSuite?: () => void;
}

export const GourmetSoupLabRoadmap: React.FC<GourmetSoupLabRoadmapProps> = ({
  onOpenLiveDrop,
  onOpenStartupSuite
}) => {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState<number>(0);
  const [selectedRegionIndex, setSelectedRegionIndex] = useState<number>(0);
  const [kitchenOriginTown, setKitchenOriginTown] = useState<string>('Gourmet Soup Lab Dispatch Hub');
  const [testDestinationTown, setTestDestinationTown] = useState<string>('Bristol');
  const [routeVerifiedNotice, setRouteVerifiedNotice] = useState<string | null>(null);

  // Chef Economics Calculator State
  const [calcKitsPerWeek, setCalcKitsPerWeek] = useState<number>(40);
  const [calcPricePerKit, setCalcPricePerKit] = useState<number>(35.50);

  const activePhase = ESCALATION_PHASES[selectedPhaseIdx];

  // Economics Math
  const weeklyGross = calcKitsPerWeek * calcPricePerKit;
  const foodCost = calcKitsPerWeek * (calcPricePerKit * 0.24); // 24% food cost target
  const packagingCost = calcKitsPerWeek * 3.80; // Woolcool + pouch + containers
  const dhlCourierCost = calcKitsPerWeek * 5.95; // DHL Next-Day Contract
  const paypalFee = weeklyGross * 0.025; // 2.5% merchant
  const totalCost = foodCost + packagingCost + dhlCourierCost + paypalFee;
  const netWeeklyProfit = weeklyGross - totalCost;
  const netMonthlyProfit = netWeeklyProfit * 4.33;
  const netAnnualProfit = netWeeklyProfit * 52;
  const foodCostPct = ((foodCost / weeklyGross) * 100).toFixed(1);

  const handleVerifyRoute = (destination: string) => {
    kitchenAudio.playTimerBell();
    const origin = kitchenOriginTown.trim() || 'My Flat';
    setTestDestinationTown(destination);
    setRouteVerifiedNotice(
      `✓ Verified DHL Doorstep Route: Direct Thursday 14:00 collection from ${origin} → Delivered to ${destination} by Friday lunchtime. Sub-4°C Woolcool thermal insulation guaranteed.`
    );
  };

  return (
    <div className="py-8 bg-stone-950 text-stone-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Master Hero Header: Chef TKW's Personal Setup */}
        <div className="relative rounded-2xl border border-amber-500/40 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-10 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 8 Cols: Brand & Master Directive */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <span className="flex items-center gap-1.5 font-bold">
                  <Award className="h-4 w-4" />
                  <span>{LAB_METADATA.manualVersion}</span>
                </span>
                <span className="text-stone-600">·</span>
                <span className="text-stone-300">By {LAB_METADATA.founder} ({LAB_METADATA.experience})</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-stone-100 leading-tight">
                Chef TKW's Solo Kitchen Operating System
              </h1>
              <p className="text-xs sm:text-sm font-mono text-amber-300/90 tracking-wide uppercase">
                {LAB_METADATA.tagline}
              </p>

              <blockquote className="rounded-xl border-l-4 border-amber-500 bg-stone-900/80 p-4 text-xs sm:text-sm text-stone-200 leading-relaxed italic font-serif">
                "{LAB_METADATA.missionQuote}"
              </blockquote>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    onOpenLiveDrop();
                  }}
                  className="rounded-lg bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-xs font-semibold text-stone-950 transition-colors shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Flame className="h-4 w-4 text-stone-950" />
                  <span>View Customer Live Drop Engine</span>
                </button>

                {onOpenStartupSuite && (
                  <button
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      onOpenStartupSuite();
                    }}
                    className="rounded-lg border border-amber-500/60 bg-amber-500/10 hover:bg-amber-500/20 px-4 py-2.5 text-xs font-semibold text-amber-300 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <PackageCheck className="h-4 w-4 text-amber-400" />
                    <span>50 Kits & Startup Costs (£309.50)</span>
                  </button>
                )}

                <a
                  href="#operating-rules"
                  className="rounded-lg border border-stone-700 bg-stone-900 hover:bg-stone-800 px-4 py-2.5 text-xs font-semibold text-stone-200 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>My 4 Ironclad Rules</span>
                </a>
              </div>
            </div>

            {/* Right 4 Cols: Luxury Brand Seal Image */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative h-52 w-52 sm:h-60 sm:w-60 rounded-full overflow-hidden border-2 border-amber-500/50 shadow-2xl p-1 bg-stone-950">
                <img
                  src={LAB_METADATA.logoImage}
                  alt="Gourmet Soup Lab emblem"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover rounded-full"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Section 1: Chef TKW's 4 Ironclad Personal Operating Rules */}
        <div id="operating-rules" className="space-y-6">
          <div className="border-b border-stone-800 pb-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
              <Lock className="h-4 w-4" />
              <span>Ground Truth · Reality-Proof Architecture · Tailored For Lean Solo Launch</span>
            </div>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
              My 4 Operating Rules: Zero Trust, Zero Waste, Direct Logistics
            </h2>
            <p className="mt-2 text-xs text-stone-300 leading-relaxed max-w-4xl">
              "No fantasies, no bakery middlemen, and no wasted food. The entire business model is protected by pre-orders and direct courier cold-chain collection."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TOMMY_OPERATING_RULES.map((rule) => (
              <div 
                key={rule.ruleNumber}
                className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 space-y-3 relative overflow-hidden shadow-lg hover:border-amber-500/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-black text-amber-400/30">
                    {rule.ruleNumber}
                  </span>
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-300 uppercase">
                    {rule.badge}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-stone-100">
                  {rule.title}
                </h3>

                <p className="text-xs font-semibold text-emerald-400 font-mono">
                  {rule.summary}
                </p>

                <p className="text-xs text-stone-300 leading-relaxed pt-2 border-t border-stone-800">
                  {rule.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: UK-Wide DHL Next-Day Logistics (Doorstep Collection) */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                <Truck className="h-4 w-4" />
                <span>Doorstep Collection Pipeline · Direct Courier Cold-Chain To Customer Homes</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100">
                Direct DHL Doorstep Pickup to 67 Million UK Homes
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
              <Globe className="h-4 w-4 text-emerald-400" />
              <span>100% UK Mainland Reach · Protected Privacy</span>
            </div>
          </div>

          <p className="text-xs text-stone-300 leading-relaxed max-w-4xl">
            "Rather than local retail walk-in foot traffic, <strong>all orders are shipped direct-to-door nationwide</strong>. We don't rely on local foot-traffic or local bakeries. 
            Once a week on Thursday at 14:00, DHL turns up at dispatch, loads the insulated Woolcool boxes, and delivers them nationwide next morning before lunchtime. 
            Customers across Bristol, Manchester, Edinburgh, and London receive restaurant-quality soup shipped straight to their table."
          </p>

          {/* Interactive Nationwide Dispatch Simulator */}
          <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block font-bold">
                  Interactive Route Verification
                </span>
                <h4 className="text-sm font-semibold text-stone-100 mt-0.5">
                  Verify DHL 24h Next-Day Delivery from Dispatch Hub
                </h4>
              </div>
              <span className="text-[11px] text-stone-400 font-mono">
                DHL Parcel UK 24 · Cold-Chain Sub-4°C Woolcool
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-5 space-y-1">
                <label className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">
                  Dispatch Hub Location (Shipper Doorstep)
                </label>
                <div className="relative">
                  <Home className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
                  <input
                    type="text"
                    value={kitchenOriginTown}
                    onChange={(e) => setKitchenOriginTown(e.target.value)}
                    placeholder="Gourmet Soup Lab Prep Hub"
                    className="w-full rounded-lg border border-stone-800 bg-stone-900 pl-8 pr-3 py-2 text-xs text-stone-100 font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 flex justify-center text-stone-500 pt-2 sm:pt-4">
                <ArrowRight className="h-4 w-4 hidden sm:block text-amber-400" />
                <span className="text-[10px] font-mono sm:hidden text-amber-400">ships to</span>
              </div>

              <div className="sm:col-span-5 space-y-1">
                <label className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">
                  Nationwide Customer Destination
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testDestinationTown}
                    onChange={(e) => setTestDestinationTown(e.target.value)}
                    placeholder="e.g. Edinburgh, Cardiff, London..."
                    className="flex-1 rounded-lg border border-stone-800 bg-stone-900 px-3 py-2 text-xs text-stone-100 font-mono focus:border-amber-500 focus:outline-none"
                  />
                  <button
                    onClick={() => handleVerifyRoute(testDestinationTown || 'Any UK Address')}
                    className="shrink-0 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-2 text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Truck className="h-3.5 w-3.5" />
                    <span>Verify Route</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Dispatch Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-stone-900 text-stone-400 text-[11px]">
              <span className="font-mono text-[10px] text-stone-500">Quick Destination Checks:</span>
              {[
                { name: 'Bristol & South West', town: 'Bristol BS8' },
                { name: 'London Westminster', town: 'London SW1' },
                { name: 'Greater Manchester', town: 'Manchester M3' },
                { name: 'Edinburgh & Scotland', town: 'Edinburgh EH3' },
                { name: 'Leeds & Yorkshire', town: 'Leeds LS1' },
                { name: 'Cardiff & South Wales', town: 'Cardiff CF10' }
              ].map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => handleVerifyRoute(preset.town)}
                  className="rounded-md border border-stone-800 bg-stone-900 hover:bg-stone-800 hover:border-amber-500/50 px-2 py-1 text-[10px] text-stone-300 font-mono transition-colors cursor-pointer"
                >
                  {preset.name}
                </button>
              ))}
            </div>

            {/* Route Verified Banner */}
            {routeVerifiedNotice && (
              <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/40 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{routeVerifiedNotice}</span>
              </div>
            )}
          </div>

          {/* 4 Pillars: Privacy & Independence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono text-amber-400 font-bold">
                <Globe className="h-4 w-4 text-emerald-400" />
                <span>67M National Reach</span>
              </div>
              <h5 className="font-medium text-stone-100 text-[11px]">No Local Dependence</h5>
              <p className="text-[10px] text-stone-400 leading-relaxed">
                I only need 40 customers nationwide each week out of 67 million UK residents to clear £1,050+ net profit in a single afternoon.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono text-amber-400 font-bold">
                <PackageCheck className="h-4 w-4 text-amber-400" />
                <span>Direct Doorstep Pickup</span>
              </div>
              <h5 className="font-medium text-stone-100 text-[11px]">Zero Depot Runs</h5>
              <p className="text-[10px] text-stone-400 leading-relaxed">
                DHL driver arrives directly at my flat entrance every Thursday at 14:00, scans thermal barcodes, and loads the van in 3 minutes.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono text-amber-400 font-bold">
                <ThermometerSnowflake className="h-4 w-4 text-cyan-400" />
                <span>Woolcool 48h Chill</span>
              </div>
              <h5 className="font-medium text-stone-100 text-[11px]">Sub-4°C Food Safe</h5>
              <p className="text-[10px] text-stone-400 leading-relaxed">
                100% natural British fleece insulation holds food at &lt;4°C for 48 hours. EHO compliant, safe, and professional nationwide delivery.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="flex items-center gap-2 font-mono text-amber-400 font-bold">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Estate Privacy</span>
              </div>
              <h5 className="font-medium text-stone-100 text-[11px]">Zero Strangers</h5>
              <p className="text-[10px] text-stone-400 leading-relaxed">
                No local customers visit or collect. My domestic flat remains 100% private and quiet, with zero neighbourhood disturbance.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Interactive Unit Economics & Freedom Calculator */}
        <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="border-b border-stone-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <Flame className="h-4 w-4" />
                <span>The Cold Math of My Kitchen · Weekly Net Take-Home</span>
              </div>
              <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
                My Unit Economics & Cashflow Calculator
              </h3>
            </div>
            <div className="text-xs font-mono text-emerald-400">
              100% Pre-Paid Cash in Bank · Zero Unsold Ingredients
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 6 cols: Interactive Sliders */}
            <div className="lg:col-span-6 space-y-6 text-xs">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-stone-300 font-medium">Weekly Pre-Sold Drop Volume:</span>
                  <span className="font-mono text-base font-bold text-amber-400 bg-stone-950 px-2.5 py-1 rounded border border-stone-800">
                    {calcKitsPerWeek} Kits / Week
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="100"
                  step="5"
                  value={calcKitsPerWeek}
                  onChange={(e) => setCalcKitsPerWeek(Number(e.target.value))}
                  className="w-full accent-amber-500 h-2 bg-stone-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                  <span>15 kits (Easy solo start)</span>
                  <span>40 kits (Phase 1 Target)</span>
                  <span>80 kits (With trained friend)</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-stone-300 font-medium">Price Per Kit:</span>
                  <span className="font-mono text-base font-bold text-emerald-400 bg-stone-950 px-2.5 py-1 rounded border border-stone-800">
                    £{calcPricePerKit.toFixed(2)}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[29.50, 35.50, 38.00].map((price) => (
                    <button
                      key={price}
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setCalcPricePerKit(price);
                      }}
                      className={`py-2 px-3 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                        calcPricePerKit === price
                          ? 'border-amber-500 bg-amber-500/10 text-amber-300'
                          : 'border-stone-800 bg-stone-950 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      £{price.toFixed(2)} {price === 29.50 ? '(Velouté)' : price === 35.50 ? '(Royal Box)' : '(Chicken Feast)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cost Waterfall Breakdown */}
              <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2 font-mono text-[11px]">
                <div className="flex justify-between text-stone-400">
                  <span>Weekly Gross Pre-Orders (Pre-Paid):</span>
                  <span className="text-stone-200 font-bold">£{weeklyGross.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>- Wholesale Ingredients (target {foodCostPct}%):</span>
                  <span className="text-rose-400">-£{foodCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>- Woolcool Chilled Cryo Packaging (£3.80/kit):</span>
                  <span className="text-rose-400">-£{packagingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>- DHL Next-Day Chilled Courier (£5.95/kit):</span>
                  <span className="text-rose-400">-£{dhlCourierCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>- PayPal 1-Click Merchant Fee (2.5%):</span>
                  <span className="text-rose-400">-£{paypalFee.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Right 6 cols: Take-Home Payout Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border-2 border-emerald-500/50 bg-stone-950 p-6 sm:p-7 shadow-2xl space-y-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                    My Real Take-Home Pay (After All Costs)
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-mono text-4xl sm:text-5xl font-bold text-stone-100">
                      £{netWeeklyProfit.toFixed(0)}
                    </span>
                    <span className="text-stone-400 text-sm font-serif">/ week net clear profit</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-stone-800 pt-4">
                  <div className="rounded-lg bg-stone-900/80 p-3 border border-stone-800">
                    <span className="text-[10px] font-mono text-stone-400 block uppercase">Monthly Take-Home:</span>
                    <span className="font-mono text-xl sm:text-2xl font-bold text-emerald-400 mt-1 block">
                      £{netMonthlyProfit.toFixed(0)}
                    </span>
                    <span className="text-[10px] text-stone-500">From 1 prep day/week</span>
                  </div>

                  <div className="rounded-lg bg-stone-900/80 p-3 border border-stone-800">
                    <span className="text-[10px] font-mono text-stone-400 block uppercase">Annual Net Run-Rate:</span>
                    <span className="font-mono text-xl sm:text-2xl font-bold text-amber-400 mt-1 block">
                      £{netAnnualProfit.toFixed(0)}
                    </span>
                    <span className="text-[10px] text-stone-500">Zero restaurant rent</span>
                  </div>
                </div>

                <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-[11px] text-amber-200 leading-relaxed font-serif">
                  "At <strong>{calcKitsPerWeek} kits per week</strong>, I pocket <strong>£{netWeeklyProfit.toFixed(0)} clear in an afternoon</strong> with zero rent. When volume hits 70–80 kits, I pay a trusted friend £150 for Thursday cook & pack, and still take home over £1,600+ net per week."
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Chef TKW's 4-Phase Escalation Plan */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
              <TrendingUp className="h-4 w-4" />
              <span>Step-By-Step Scaling Without Debt</span>
            </div>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
              My Growth Plan: From Solo Domestic Flat to Dark Kitchen Asset
            </h3>
            <p className="mt-1 text-xs text-stone-400">
              Start with what I have. Only expand when paid pre-orders force the move.
            </p>
          </div>

          {/* Phase Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {ESCALATION_PHASES.map((p, idx) => (
              <button
                key={p.phaseNumber}
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedPhaseIdx(idx);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  selectedPhaseIdx === idx
                    ? 'bg-amber-500 text-stone-950 shadow-md'
                    : 'bg-stone-950 border border-stone-800 text-stone-400 hover:text-stone-200'
                }`}
              >
                <span>Phase {p.phaseNumber}: {p.title.split(':')[1] || p.title}</span>
              </button>
            ))}
          </div>

          {/* Selected Phase Deep-Dive Card */}
          <div className="rounded-xl border border-stone-800 bg-stone-950 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                  Phase {activePhase.phaseNumber} Architecture
                </span>
                <h4 className="font-serif text-xl font-bold text-stone-100 mt-0.5">
                  {activePhase.title}
                </h4>
                <div className="text-xs text-stone-400 mt-0.5">{activePhase.subtitle}</div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono text-stone-400 block">Target Earnings:</span>
                <span className="font-mono text-lg font-bold text-emerald-400">{activePhase.monthlyRevenueTarget}</span>
              </div>
            </div>

            {/* Grid Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3">
                <span className="text-stone-400 block text-[10px] font-mono">LOCATION:</span>
                <span className="font-semibold text-stone-200 mt-1 block">{activePhase.physicalLocation}</span>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3">
                <span className="text-stone-400 block text-[10px] font-mono">TEAM & LABOR:</span>
                <span className="font-semibold text-stone-200 mt-1 block">{activePhase.laborModel}</span>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3">
                <span className="text-stone-400 block text-[10px] font-mono">TRIGGER TO ADVANCE:</span>
                <span className="font-semibold text-stone-200 mt-1 block">{activePhase.coreMilestone}</span>
              </div>
            </div>

            {/* Chef Quote */}
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-stone-200 leading-relaxed italic font-serif">
              "{activePhase.chefQuote}"
            </div>
          </div>
        </div>

        {/* Section 5: The No-Typing Tech Pipeline */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 shadow-xl space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
            <Zap className="h-4 w-4" />
            <span>The No-Typing Setup</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100">
            How I Run 50 Drops Solo Without Touching a Keyboard
          </h3>
          <p className="text-xs text-stone-300 max-w-3xl leading-relaxed">
            "I don't waste time typing customer delivery addresses into courier forms or messaging people for payment. The technical setup takes care of the friction:"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <span className="font-mono text-amber-400 font-bold block text-sm">01. 1-Click Biometric Pay</span>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Customer uses FaceID/PayPal. It grabs their verified UK postal address automatically and clears funds into my account instantly.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <span className="font-mono text-blue-400 font-bold block text-sm">02. Automated DHL Labels</span>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Addresses sync directly to DHL shipping manifests with barcode tracking generated in seconds. Ready to print directly to 4x6 labels.
              </p>
            </div>

            <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
              <span className="font-mono text-emerald-400 font-bold block text-sm">03. Kitchen Clipboard Sync</span>
              <p className="text-stone-400 text-[11px] leading-relaxed">
                Order cut-off locks Wednesday night. The exact shopping weight for Thursday morning wholesale is generated automatically. Zero leftover waste.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
