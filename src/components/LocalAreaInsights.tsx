import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  TrendingUp, 
  Search, 
  Scale, 
  DollarSign, 
  Percent, 
  ShoppingBag, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  ArrowUpRight, 
  Compass, 
  ShieldCheck, 
  Flame, 
  Clock, 
  Store,
  RefreshCw
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';
import { 
  PRE_GROUNDED_AREAS, 
  AreaMarketInsight, 
  queryLiveAreaMarketInsights 
} from '../services/demographicsService';

interface LocalAreaInsightsProps {
  onSelectAreaForProposal?: (areaName: string) => void;
  onOpenCatalog?: () => void;
}

export const LocalAreaInsights: React.FC<LocalAreaInsightsProps> = ({
  onSelectAreaForProposal,
  onOpenCatalog
}) => {
  const [selectedKey, setSelectedKey] = useState<string>('chelsea');
  const [activeInsight, setActiveInsight] = useState<AreaMarketInsight>(PRE_GROUNDED_AREAS.chelsea);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSelectPreset = (key: string) => {
    kitchenAudio.playStepComplete();
    setSelectedKey(key);
    setActiveInsight(PRE_GROUNDED_AREAS[key]);
    setSearchError(null);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    kitchenAudio.playStepComplete();
    setIsSearching(true);
    setSearchError(null);

    // Check if user typed an existing preset
    const lower = searchQuery.toLowerCase().trim();
    if (lower.includes('chelsea')) {
      handleSelectPreset('chelsea');
      setIsSearching(false);
      return;
    }
    if (lower.includes('chislehurst')) {
      handleSelectPreset('chislehurst');
      setIsSearching(false);
      return;
    }
    if (lower.includes('blackheath')) {
      handleSelectPreset('blackheath');
      setIsSearching(false);
      return;
    }
    if (lower.includes('thamesmead')) {
      handleSelectPreset('thamesmead');
      setIsSearching(false);
      return;
    }

    try {
      const result = await queryLiveAreaMarketInsights(searchQuery.trim());
      if (result) {
        kitchenAudio.playTimerBell();
        setSelectedKey('custom');
        setActiveInsight(result);
      } else {
        setSearchError(`Unable to complete live search for "${searchQuery}". Displaying closest comparable affluent market.`);
        handleSelectPreset('chislehurst');
      }
    } catch (err) {
      console.error(err);
      setSearchError('Live search request failed. Switched to verified pre-grounded benchmark.');
      handleSelectPreset('chislehurst');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="py-8 bg-stone-950 text-stone-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Master Header */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <Compass className="h-4 w-4" />
                <span>Executive Market Intelligence Engine</span>
                <span className="text-stone-600">·</span>
                <span>Real-Time ONS & Dining Grounding</span>
              </div>
              <h1 className="mt-1 font-serif text-2xl sm:text-4xl font-medium text-stone-100">
                Target Demographics & Pricing Validation Lab
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
                Validate your £24.50–£65.00 menu pricing and demand against real household incomes, average Deliveroo order values, and foodie demographics across London's wealthiest postcodes.
              </p>
            </div>

            {/* Quick Status Pill */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-4 text-xs font-mono space-y-1 shrink-0">
              <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Affluent Corridors</span>
              </div>
              <div className="text-stone-300 text-[11px]">Direct 15–20 Min Delivery from Thamesmead</div>
              <div className="text-amber-300 text-[10px]">Bypasses high-street butcher gatekeepers</div>
            </div>
          </div>

          {/* Quick Preset Selector Buttons */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-stone-800 pt-5 text-xs">
            <button
              onClick={() => handleSelectPreset('chelsea')}
              className={`px-4 py-2.5 rounded-xl font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                selectedKey === 'chelsea'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <Building2 className="h-4 w-4 text-amber-400" />
              <span>Chelsea (SW3) · £118k Income</span>
            </button>

            <button
              onClick={() => handleSelectPreset('chislehurst')}
              className={`px-4 py-2.5 rounded-xl font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                selectedKey === 'chislehurst'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span>Chislehurst (BR7) · Affluent Family</span>
            </button>

            <button
              onClick={() => handleSelectPreset('blackheath')}
              className={`px-4 py-2.5 rounded-xl font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                selectedKey === 'blackheath'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <Flame className="h-4 w-4 text-rose-400" />
              <span>Blackheath (SE3) · 15 Min Delivery</span>
            </button>

            <button
              onClick={() => handleSelectPreset('thamesmead')}
              className={`px-4 py-2.5 rounded-xl font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                selectedKey === 'thamesmead'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-400 hover:text-stone-200'
              }`}
            >
              <Scale className="h-4 w-4 text-sky-400" />
              <span>Thamesmead (SE28) · Pilot Flavour Lab</span>
            </button>
          </div>

          {/* Interactive Search Bar for Any Custom UK Area */}
          <form onSubmit={handleSearchSubmit} className="mt-5 flex items-center gap-2 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any London area (e.g., Dulwich, Canary Wharf, Greenwich, Richmond)..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500/60 transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-bold text-xs uppercase tracking-wider font-mono flex items-center gap-1.5 cursor-pointer shrink-0 transition-transform active:scale-95"
            >
              {isSearching ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  <span>Grounding...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Analyze</span>
                </>
              )}
            </button>
          </form>

          {searchError && (
            <div className="mt-3 text-xs text-amber-300 font-mono flex items-center gap-1.5">
              <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
              <span>{searchError}</span>
            </div>
          )}
        </div>

        {/* Selected Area Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column (7 cols): Demographics & Market Trends */}
          <div className="lg:col-span-7 space-y-6">

            {/* Target Area Overview Card */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 space-y-5 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold bg-amber-950 px-2 py-0.5 rounded border border-amber-800/40">
                      {activeInsight.category.toUpperCase().replace('_', ' ')}
                    </span>
                    <span className="text-xs font-mono text-stone-400">Postcode: {activeInsight.postcode}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-1">
                    {activeInsight.areaName}
                  </h2>
                </div>

                <div className="text-right self-start sm:self-auto">
                  <div className="text-[10px] font-mono text-stone-400">Grounding Status</div>
                  <div className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {activeInsight.lastUpdated}
                  </div>
                </div>
              </div>

              {/* 3 Key High-Level Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-stone-400 block">Median Income</span>
                  <div className="text-sm sm:text-base font-bold text-emerald-400 font-mono">
                    {activeInsight.medianHouseholdIncome}
                  </div>
                  <span className="text-[10px] text-stone-500 block">ONS Regional Data</span>
                </div>

                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-stone-400 block">AB Social Grade</span>
                  <div className="text-sm sm:text-base font-bold text-amber-300 font-mono">
                    {activeInsight.abSocialGradePct}
                  </div>
                  <span className="text-[10px] text-stone-500 block">Professional/Exec</span>
                </div>

                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-stone-400 block">Deliveroo AOV</span>
                  <div className="text-sm sm:text-base font-bold text-sky-400 font-mono">
                    {activeInsight.deliverooAov}
                  </div>
                  <span className="text-[10px] text-stone-500 block">Avg Dinner Basket</span>
                </div>
              </div>

              {/* Key Demographic Metrics Breakdown */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                  Demographic Profile & Food Spending Habits:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeInsight.keyDemographics.map((metric, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-stone-950 border border-stone-800/80 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-stone-300 font-semibold">{metric.label}</span>
                        <span className="font-mono text-emerald-400 font-bold">{metric.value}</span>
                      </div>
                      <p className="text-[11px] text-stone-400 leading-snug">
                        {metric.context}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Dynamics & Consumer Behavior */}
              <div className="space-y-3 pt-2 border-t border-stone-800">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-300 font-bold block">
                  Local Foodie Market Dynamics & Delivery Trends:
                </span>
                <ul className="space-y-2 text-xs text-stone-300">
                  {activeInsight.marketDynamics.map((dynamic, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-stone-950/60 p-2.5 rounded-lg border border-stone-800/60">
                      <span className="text-amber-400 font-bold font-mono">0{idx + 1}.</span>
                      <span className="leading-relaxed">{dynamic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grounding Source Attribution */}
              <div className="pt-3 border-t border-stone-800/80 flex flex-wrap items-center gap-2 text-[10px] font-mono text-stone-500">
                <span>Grounding References:</span>
                {activeInsight.groundingSources.map((src, idx) => (
                  <span key={idx} className="bg-stone-950 px-2 py-0.5 rounded border border-stone-800 text-stone-400">
                    {src.title}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (5 cols): The Chef's Pricing Calculator & Verdict */}
          <div className="lg:col-span-5 space-y-6">

            {/* The Chef's Pricing Matrix for This Postcode */}
            <div className="rounded-2xl border-2 border-amber-500/40 bg-stone-900/90 p-6 space-y-5 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <span className="font-mono text-xs font-bold uppercase text-amber-400 flex items-center gap-2">
                  <Scale className="h-4 w-4" />
                  Recommended Menu Pricing for {activeInsight.postcode}
                </span>
                <span className="text-[10px] font-mono bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-800/40 font-bold">
                  OPTIMAL
                </span>
              </div>

              <div className="space-y-3">
                
                {/* Product 1: 10-Piece Chicken Fingers */}
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-200">
                      10-Piece Buttermilk Crispy Fingers Kit
                    </span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">
                      {activeInsight.recommendedPricePoint.singleSoloKit}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    Includes 2 signature glazes (Hot Honey Mustard & Sweet Chilli Lime) + dredge bag + seasoned wedges.
                  </p>
                </div>

                {/* Product 2: 2-Course Weekend Drop */}
                <div className="p-3 rounded-xl bg-stone-950 border border-emerald-900/50 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-300">
                      2-Course "Weekend Drop" Bundle
                    </span>
                    <span className="font-mono text-amber-400 font-bold text-sm">
                      {activeInsight.recommendedPricePoint.twoCourseBundle}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-300">
                    Ayrshire Leek & Potato Velouté starter (with croutons & smoked butter) + 10-Piece Crispy Fingers / Stuffed Ballotines main.
                  </p>
                </div>

                {/* Product 3: 4-Person Dinner Drop */}
                <div className="p-3 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-200">
                      Family / Corporate Dinner Drop (4-Pax)
                    </span>
                    <span className="font-mono text-stone-300 font-bold text-sm">
                      {activeInsight.recommendedPricePoint.dinnerDropFamily}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    Full luxury cold-pack crate with complete dinner rolls, glazes, 1.5L velouté decanter, and dessert cupcakes.
                  </p>
                </div>

              </div>

              {/* Chef TKW's Strategic Verdict Card */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/40 via-stone-900 to-stone-950 border border-amber-600/50 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-mono text-xs font-bold uppercase">
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  Chef TKW's Executive Verdict for This Area:
                </div>
                <p className="text-xs text-stone-200 leading-relaxed italic">
                  "{activeInsight.chefPricingVerdict}"
                </p>
              </div>

              {/* Action Button: Jump to Recipes or Proposal */}
              <div className="pt-2 flex flex-col gap-2">
                {onOpenCatalog && (
                  <button
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      onOpenCatalog();
                    }}
                    className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-2 cursor-pointer shadow-md transition-transform active:scale-95"
                  >
                    <span>View Recipe Line & Pricing in Catalog</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                )}
              </div>

            </div>

            {/* Why This Proves Your Nextdoor Poll Worked */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-5 space-y-3 shadow-xl">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                The Demographic Contrast Proves the Thesis:
              </span>
              <p className="text-xs text-stone-300 leading-relaxed">
                In <strong>Chelsea and Chislehurst</strong>, the average household income sits at <strong>£72k to £118k+</strong>, with dinner delivery orders routinely exceeding £45.
              </p>
              <p className="text-xs text-stone-300 leading-relaxed">
                When you tested the £30–£35 soup in <strong>Central Thamesmead</strong>, you were asking for £30 from households with a £38k baseline. <strong>The 14 NOs were purely budget constraints, and the 4 YESes proved elite product appeal.</strong>
              </p>
              <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-[11px] font-mono text-emerald-300">
                ✨ Shipping 15 minutes away to SE3, BR7, and SW3 via Yumbles & DHL unlocks the customers who spend £65 without hesitating.
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
