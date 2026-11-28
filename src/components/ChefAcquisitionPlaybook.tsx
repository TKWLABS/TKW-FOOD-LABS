import React, { useState } from 'react';
import { 
  Target, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  ArrowRight, 
  Flame, 
  Smartphone, 
  Video, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle,
  Calculator,
  Compass,
  Lightbulb,
  Store,
  Building2,
  ShoppingBag,
  XCircle,
  Zap,
  Briefcase,
  Scale,
  Award,
  Truck,
  Globe
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

export const ChefAcquisitionPlaybook: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'truth' | 'channels' | 'hooks' | 'scripts' | 'calculator' | 'objections'>('truth');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive ROI Calculator State
  const [kitPrice, setKitPrice] = useState<number>(29.50);
  const [batchSize, setBatchSize] = useState<number>(50);
  const [cogsPerKit, setCogsPerKit] = useState<number>(8.50); // Ingredients £4.50 + packaging/DHL £4.00
  const [dropsPerMonth, setDropsPerMonth] = useState<number>(4);

  const grossPerDrop = kitPrice * batchSize;
  const netProfitPerDrop = (kitPrice - cogsPerKit) * batchSize;
  const dropsToBreakeven = (1495 / netProfitPerDrop);
  const monthlyNetProfit = netProfitPerDrop * dropsPerMonth;
  const annualNetProfit = monthlyNetProfit * 12;

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    kitchenAudio.playStepComplete();
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Hero Header */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1 text-xs font-mono text-amber-300">
              <Target className="h-3.5 w-3.5 text-amber-400" />
              <span>Commercial Strategy & Monetisation Reality Check</span>
            </div>
            
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-stone-100 tracking-tight">
              Why Chef Forums Fail & Where the Real Money Is Made
            </h1>
            
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              You are 100% right: <strong className="text-rose-400">If you try to sell a £1,495 package to tired line cooks on Facebook groups or Reddit, they will laugh, tell you to piss off, and say they can do it themselves.</strong> 
              Chefs have massive egos and default to cynical kitchen banter. Here is the unvarnished truth on why forums fail, and the 
              <strong> 3 proven routes where customers and partners gladly hand over cash without arguing</strong>.
            </p>
          </div>

          <div className="shrink-0 rounded-xl bg-stone-900/90 border border-stone-800 p-5 text-center min-w-[220px]">
            <div className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">The Pre-Paid Formula</div>
            <div className="text-3xl font-mono font-extrabold text-amber-400 mt-1">
              £1,475
            </div>
            <div className="text-xs text-stone-300 font-medium mt-1">
              Per 50-Kit Drop
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-2">
              (Cash collected before buying 1 leek)
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-8 flex flex-wrap gap-2 border-t border-stone-800/80 pt-6">
          <button
            onClick={() => setActiveTab('truth')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'truth'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-stone-100'
            }`}
          >
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>🔥 The Brutal Truth: Why Forums Fail & 3 Better Routes</span>
          </button>

          <button
            onClick={() => setActiveTab('channels')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'channels'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-stone-100'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>1. High-Intent Channels (Farm Shops, Portals, JVs)</span>
          </button>

          <button
            onClick={() => setActiveTab('hooks')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'hooks'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-stone-100'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>2. Video Hooks & Content Angles</span>
          </button>

          <button
            onClick={() => setActiveTab('scripts')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'scripts'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-stone-100'
            }`}
          >
            <Copy className="h-3.5 w-3.5" />
            <span>3. Copy-Paste Outreach Scripts</span>
          </button>

          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'calculator'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-stone-100'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>4. Interactive Payback Calculator</span>
          </button>

          <button
            onClick={() => setActiveTab('objections')}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'objections'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-stone-100'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>5. Overcoming "I'll Do It Myself"</span>
          </button>
        </div>
      </div>

      {/* TAB 0: THE BRUTAL TRUTH (FORUMS VS 3 REAL ROUTES) */}
      {activeTab === 'truth' && (
        <div className="space-y-8">
          
          {/* Section 1: The Forum Post-Mortem */}
          <div className="rounded-xl border border-rose-500/40 bg-stone-950 p-6 space-y-5">
            <div className="flex items-center gap-2 text-rose-400 font-mono text-sm font-bold">
              <XCircle className="h-5 w-5 shrink-0" />
              <span>THE CHEF FORUM PARADOX: WHY THEY LAUGH & SAY "PISS OFF, I'LL DO IT MYSELF"</span>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Every experienced chef knows this dynamic. When you post a business opportunity or system in a UK chef Facebook group or subreddit:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-lg bg-stone-900/90 p-4 border border-rose-500/20 space-y-2">
                <span className="text-rose-400 font-bold font-mono text-xs block">1. The "Chef Ego" Trap</span>
                <p className="text-stone-300 text-[11px] leading-relaxed">
                  <em>"I’m a chef! I’ve made leek & potato soup for 20 years. Why on earth would I pay anyone £1,500? I can boil spuds, buy some plastic tubs, and put it on Instagram myself tomorrow."</em>
                </p>
                <p className="text-stone-400 text-[10px]">
                  They equate the <strong>business</strong> with the <strong>soup recipe</strong>. They think cooking is 90% of the game.
                </p>
              </div>

              <div className="rounded-lg bg-stone-900/90 p-4 border border-rose-500/20 space-y-2">
                <span className="text-rose-400 font-bold font-mono text-xs block">2. Kitchen Locker-Room Culture</span>
                <p className="text-stone-300 text-[11px] leading-relaxed">
                  Chefs on forums are usually browsing at midnight after a grueling 14-hour split shift. They are exhausted, sore, underpaid, and deeply cynical.
                </p>
                <p className="text-stone-400 text-[10px]">
                  Their immediate defense mechanism is dark humor, mockery, and hostility towards anyone pitching an "opportunity".
                </p>
              </div>

              <div className="rounded-lg bg-stone-900/90 p-4 border border-rose-500/20 space-y-2">
                <span className="text-rose-400 font-bold font-mono text-xs block">3. The Dunning-Kruger of Food Startups</span>
                <p className="text-stone-300 text-[11px] leading-relaxed">
                  They don't know what they don't know: Woolcool thermal insulation physics, DHL courier API manifests, Natasha's Law QUID percentages, drop timers, or Stripe/PayPal drop engines.
                </p>
                <p className="text-stone-400 text-[10px]">
                  They won't admit this in a public comment thread. Trying to argue with them is a total waste of Chef TKW's time.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs text-amber-200 flex items-center gap-3">
              <Lightbulb className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <strong>The Strategic Verdict:</strong> Stop trying to convince cynical line cooks on Facebook groups to part with £1,495. Never fight angry chefs in a comments section. Instead, redirect that exact operational engine toward the <strong>3 audiences that actually have money, respect the craft, and say YES immediately</strong>.
              </div>
            </div>
          </div>

          {/* Section 2: The 3 Real Commercial Routes */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold block">
                The Alternative That Actually Works
              </span>
              <h2 className="font-serif text-2xl font-bold text-stone-100">
                The 3 Proven Routes Where Real Cash Flows (Without Begging Chefs)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Route 1: B2C Customers */}
              <div className="rounded-xl border-2 border-emerald-500/50 bg-gradient-to-b from-stone-900 to-stone-950 p-6 flex flex-col justify-between space-y-5 shadow-xl relative overflow-hidden">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-0.5 text-xs font-mono font-bold">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      ROUTE 1 · THE REAL MONEY
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 font-bold">£1,475 / Drop</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-100">
                    Sell the Soup Directly to British Food Lovers (B2C)
                  </h3>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    Why waste energy trying to sell a £1,495 system to a broke line cook when you can <strong className="text-emerald-300">sell the finished soup to paying British households</strong>?
                  </p>

                  <div className="bg-stone-900 rounded-lg p-3 text-[11px] space-y-2 border border-stone-800 text-stone-300">
                    <div className="flex justify-between border-b border-stone-800 pb-1">
                      <span>Customer Order Price:</span>
                      <strong className="text-stone-100">£29.50 per kit</strong>
                    </div>
                    <div className="flex justify-between border-b border-stone-800 pb-1">
                      <span>Batch Cap per Drop:</span>
                      <strong className="text-amber-400">50 kits</strong>
                    </div>
                    <div className="flex justify-between border-b border-stone-800 pb-1">
                      <span>Gross Pre-Paid Cash:</span>
                      <strong className="text-emerald-400 font-mono font-bold">£1,475 in bank</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>COGS (Ingredients + DHL):</span>
                      <span className="text-stone-400">~£425</span>
                    </div>
                    <div className="pt-1 flex justify-between text-xs font-bold text-emerald-400 border-t border-stone-800 font-mono">
                      <span>Your Net Margin:</span>
                      <span>£1,050+ PER DROP</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-400 leading-relaxed">
                    <strong>How it works:</strong> UK customers adore luxury meal kits (look at Pasta Evangelists, Dishoom, Gousto). Chef TKW preps 50 kits (or pays an assistant £80 for 4h). Orders are collected upfront on the live portal. Zero restaurant rent, zero cynical comments. Just delighted paying foodies!
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-800">
                  <span className="text-[10px] font-mono text-stone-400 block mb-1">Status in This Applet:</span>
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Customer Portal, Drop Timers & PayPal Built In!</span>
                  </div>
                </div>
              </div>

              {/* Route 2: Pub / Cafe Dark-Day JV */}
              <div className="rounded-xl border border-amber-500/40 bg-stone-950 p-6 flex flex-col justify-between space-y-5 hover:border-amber-500/60 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-0.5 text-xs font-mono font-bold">
                      <Building2 className="h-3.5 w-3.5" />
                      ROUTE 2 · ZERO-RESISTANCE JV
                    </span>
                    <span className="text-[11px] font-mono text-amber-400 font-bold">50/50 Profit Split</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-100">
                    The Pub / Cafe 50/50 Dark-Day Partnership
                  </h3>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    Don't ask a chef or landlord for £1,495 upfront. Walk into a local pub or cafe closed on Mondays and Tuesdays:
                  </p>

                  <div className="bg-stone-900 rounded-lg p-3 text-[11px] space-y-2 border border-stone-800 text-stone-300">
                    <div className="text-amber-300 italic">
                      "You have an empty commercial kitchen sitting idle on Mondays costing you standing charges. You don't pay me a penny. I bring £1,475 in pre-paid orders. We prep for 4 hours. We pack into DHL boxes. We split the net profit 50/50 (£550+ each for a Monday morning)."
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-400 leading-relaxed">
                    <strong>Why they NEVER say "piss off":</strong> Zero financial risk for them. You bring money and orders into their empty kitchen. Once they see £1,100 profit in cash over 2 weeks, they either keep doing the 50/50 split forever (passive income for you) or ask to buy the whole setup outright for £1,495!
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-800">
                  <span className="text-[10px] font-mono text-stone-400 block mb-1">Win-Win Leverage:</span>
                  <div className="text-xs text-amber-300 font-semibold flex items-center gap-1.5">
                    <Zap className="h-4 w-4" />
                    <span>Instant EHO 5-Star Kitchen with Walk-In Chillers</span>
                  </div>
                </div>
              </div>

              {/* Route 3: Business-For-Sale Portals & Farm Shops */}
              <div className="rounded-xl border border-blue-500/40 bg-stone-950 p-6 flex flex-col justify-between space-y-5 hover:border-blue-500/60 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 px-3 py-0.5 text-xs font-mono font-bold">
                      <Briefcase className="h-3.5 w-3.5" />
                      ROUTE 3 · BUYERS WITH CAPITAL
                    </span>
                    <span className="text-[11px] font-mono text-blue-400 font-bold">£1,495 Upfront</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-stone-100">
                    Sell on Business-For-Sale Portals & To Farm Shops
                  </h3>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    Stop pitching broke line cooks on Reddit. Put the turnkey package where <strong>buyers are actively browsing with thousands of pounds in hand</strong>:
                  </p>

                  <ul className="text-[11px] text-stone-400 space-y-1.5 list-disc pl-4">
                    <li><strong className="text-stone-200">Daltons Business & BusinessesForSale.com:</strong> People browsing the "Turnkey E-commerce Food" category expect to pay £2,000–£10,000. £1,495 looks like an absolute steal!</li>
                    <li><strong className="text-stone-200">Farm Shops & Artisan Butchers:</strong> They have surplus local beef, game, and veg. They want an e-commerce mail-order brand without paying a web design agency £8,000.</li>
                    <li><strong className="text-stone-200">Retiring Head Chefs / Caterers:</strong> Looking for a low-stress daytime home/unit business instead of a 70-hour restaurant lease.</li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-stone-800">
                  <span className="text-[10px] font-mono text-stone-400 block mb-1">Positioning Shift:</span>
                  <div className="text-xs text-blue-300 font-semibold flex items-center gap-1.5">
                    <Award className="h-4 w-4" />
                    <span>Sell "E-commerce & Cold-Chain Logistics", Not "Soup Recipes"</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Section 3: Comparison Matrix */}
          <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-5 space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
              <Scale className="h-5 w-5 text-amber-400" />
              <span>Direct Comparison: The Forum Dead-End vs The 3 Real Routes</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-800 text-[11px] font-mono text-stone-400 uppercase">
                    <th className="py-2.5 px-3">Channel / Strategy</th>
                    <th className="py-2.5 px-3">Audience Mindset</th>
                    <th className="py-2.5 px-3">Chef Resistance</th>
                    <th className="py-2.5 px-3">Average Conversion</th>
                    <th className="py-2.5 px-3 text-right">Potential Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800/60 text-stone-300">
                  <tr className="bg-rose-950/20 text-rose-300">
                    <td className="py-3 px-3 font-semibold">❌ Chef Facebook / Reddit Forums</td>
                    <td className="py-3 px-3">Exhausted, cynical, broke, dark humor</td>
                    <td className="py-3 px-3 text-rose-400 font-bold">100% ("Piss off, I'll do it myself")</td>
                    <td className="py-3 px-3">0.1% (Extreme friction)</td>
                    <td className="py-3 px-3 text-right font-mono font-bold">£0 (Waste of time)</td>
                  </tr>
                  <tr className="bg-emerald-950/20 text-emerald-200">
                    <td className="py-3 px-3 font-semibold">✅ Route 1: Direct B2C Soup Drops</td>
                    <td className="py-3 px-3">Eager UK foodies who love artisan dining</td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">Zero (They are paying patrons)</td>
                    <td className="py-3 px-3">15%–25% from local/VIP circles</td>
                    <td className="py-3 px-3 text-right font-mono font-bold">£1,475 gross / £1,050 net per drop</td>
                  </tr>
                  <tr className="bg-amber-950/20 text-amber-200">
                    <td className="py-3 px-3 font-semibold">✅ Route 2: Pub 50/50 Dark-Day JV</td>
                    <td className="py-3 px-3">Landlords looking to cover energy bills</td>
                    <td className="py-3 px-3 text-amber-400 font-bold">Zero (No upfront cost asked)</td>
                    <td className="py-3 px-3">35%–50% of empty kitchens contacted</td>
                    <td className="py-3 px-3 text-right font-mono font-bold">£550–£700 profit split every Monday</td>
                  </tr>
                  <tr className="bg-blue-950/20 text-blue-200">
                    <td className="py-3 px-3 font-semibold">✅ Route 3: Business-For-Sale Portals</td>
                    <td className="py-3 px-3">Buyers actively looking for turnkey investments</td>
                    <td className="py-3 px-3 text-blue-400 font-bold">Low (They seek ready-to-run systems)</td>
                    <td className="py-3 px-3">High-intent pre-qualified inquiries</td>
                    <td className="py-3 px-3 text-right font-mono font-bold">£1,495 one-off clean sale</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 1: HIGH-INTENT CHANNELS */}
      {activeTab === 'channels' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
              Where to Find Real Buyers (Who Have Money and Want the Rig)
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              Do not waste time pitching broke line cooks on Reddit. These 5 targeted channels reach individuals and businesses with capital ready to deploy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Channel 1 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 text-[11px] font-mono">
                    <Store className="h-3 w-3" />
                    Channel #1 · Business Portals
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">High Intent</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-100">
                  Daltons Business & BusinessesForSale.com
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  The #1 websites in the UK where people actively search to buy turnkey businesses. List under: <em>"Food & Drink / Home-Based & E-Commerce / Turnkey Micro-Brands"</em>.
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4">
                  <li>Buyers already have £1,500 to £10,000 cash in hand.</li>
                  <li>They are looking for ready-to-trade setups with SOPs and courier links.</li>
                  <li>£1,495 is considered extraordinarily cheap compared to £25k franchises.</li>
                </ul>
              </div>
              <div className="rounded-lg bg-stone-900 p-3 text-[11px] text-amber-300/90 border border-amber-500/20">
                💡 <strong>The Listing Angle:</strong> <em>"Turnkey E-Commerce Gourmet Food Drop Rig. Pre-orders collect cash upfront before prep. Validated DHL 48h cold chain, SOPs, Natasha's Law compliance, and recipe scaler included. £1,495 one-off ownership."</em>
              </div>
            </div>

            {/* Channel 2 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 text-[11px] font-mono">
                    <Building2 className="h-3 w-3" />
                    Channel #2 · Pub Landlords
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 font-bold">50/50 Revenue Share</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-100">
                  Local Pubs & Cafes Closed Mon/Tue
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Walk into independent gastropubs in your town on Sunday evening or call Monday morning:
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4">
                  <li>Pub kitchens cost £500–£1,000/week in standing rent & power even when closed.</li>
                  <li>They love having certified chefs use the stoves on dark days to split profit.</li>
                  <li>Zero upfront payment needed: pure profit share (£550+ each for a Monday drop).</li>
                </ul>
              </div>
              <div className="rounded-lg bg-stone-900 p-3 text-[11px] text-amber-300/90 border border-amber-500/20">
                💡 <strong>The Hook:</strong> <em>"I run a pre-ordered nationwide soup drop. I bring £1,475 of pre-paid orders to your kitchen on Monday morning. We prep, pack, and split the profit. You don't pay a penny."</em>
              </div>
            </div>

            {/* Channel 3 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 text-[11px] font-mono">
                    <Store className="h-3 w-3" />
                    Channel #3 · Farm Shops & Delis
                  </span>
                  <span className="text-[10px] font-mono text-purple-400 font-bold">Commercial B2B</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-100">
                  Regional Farm Shops & Estate Butchers
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Farm shops and estate butchers often have huge gluts of root veg, leeks, beef shin, and poultry bones:
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4">
                  <li>They want to sell value-added mail-order soup kits nationwide to foodies.</li>
                  <li>They have zero e-commerce, Woolcool cold-chain, or courier integrations.</li>
                  <li>They readily buy the £1,495 rig or hire you as their production partner.</li>
                </ul>
              </div>
              <div className="rounded-lg bg-stone-900 p-3 text-[11px] text-amber-300/90 border border-amber-500/20">
                💡 <strong>The Pitch:</strong> Turn their seasonal surplus into £1,475 weekend mail-order drops across mainland UK.
              </div>
            </div>

            {/* Channel 4 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-0.5 text-[11px] font-mono">
                    <ShoppingBag className="h-3 w-3" />
                    Channel #4 · Direct Consumers
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">Immediate Cash</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-100">
                  Local Foodie WhatsApp & Instagram
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Run the customer drop directly. Share the live drop portal with 30–50 friends, former restaurant regulars, and local food groups:
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4">
                  <li>50 kits capped at £29.50 sells out fast when scarcity is real.</li>
                  <li>Customers pay via 1-Click PayPal / Card before you step foot in the kitchen.</li>
                  <li>Delight them with Michelin-tier Ayrshire Leek & Potato and artisanal bread.</li>
                </ul>
              </div>
              <div className="rounded-lg bg-stone-900 p-3 text-[11px] text-amber-300/90 border border-amber-500/20">
                💡 <strong>The Result:</strong> £1,475 in your bank by Friday. £1,050 net clear in an afternoon.
              </div>
            </div>

            {/* Channel 5 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-0.5 text-[11px] font-mono">
                    <Award className="h-3 w-3" />
                    Channel #5 · Retiring Chefs
                  </span>
                  <span className="text-[10px] font-mono text-stone-300 font-bold">Career Switch</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-100">
                  Retiring Head Chefs & Private Caterers
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Target chefs aged 45–60 on LinkedIn or through personal networks who have physical fatigue:
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4">
                  <li>Bad knees, bad back, done with weekend split shifts and drunken customers.</li>
                  <li>They have savings and want to operate an independent food e-commerce brand.</li>
                  <li>They appreciate buying a ready-made turn-key rig rather than learning web dev.</li>
                </ul>
              </div>
              <div className="rounded-lg bg-stone-900 p-3 text-[11px] text-amber-300/90 border border-amber-500/20">
                💡 <strong>The Angle:</strong> <em>"Keep your chef knives sharp, but trade 70-hour restaurant madness for 6 hours of pre-ordered Monday batch cooking."</em>
              </div>
            </div>

            {/* Channel 6 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-500/10 text-stone-400 border border-stone-500/20 px-2.5 py-0.5 text-[11px] font-mono">
                    <Globe className="h-3 w-3" />
                    Channel #6 · Gumtree UK
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">Zero Cost</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-100">
                  Gumtree Business & Equipment Sales
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Post in <em>"Business Opportunities / Food & Catering"</em> across major cities (Glasgow, Manchester, Birmingham, London):
                </p>
                <ul className="text-xs text-stone-400 space-y-1.5 list-disc pl-4">
                  <li>Low ad cost, thousands of local business seekers browsing weekly.</li>
                  <li>Offers a low entry barrier for hospitality workers wanting self-employment.</li>
                </ul>
              </div>
              <div className="rounded-lg bg-stone-900 p-3 text-[11px] text-amber-300/90 border border-amber-500/20">
                💡 <strong>Headline:</strong> <em>"Turnkey E-Commerce Gourmet Food Brand — Pre-Order Engine, SOPs & DHL Cold Chain. £1,495."</em>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: VIRAL VIDEO HOOKS & ANGLES */}
      {activeTab === 'hooks' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
              Content That Attracts Buyers Without Sounding Like a Guru
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              Do not flash sports cars or claim fake earnings. Show real kitchen equipment, thermal Woolcool packaging, and the stark financial reality of the restaurant industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Hook 1 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-400 font-semibold uppercase">Hook #1: The Kitchen Contrast</span>
                <button
                  onClick={() => handleCopy('hook1', `POV: It's 11:30 PM on Saturday. You just plated 65 covers, your knees are on fire, you have to do deep-clean, and you made £140 before tax.

Meanwhile, this is a batch of 50 luxury Ayrshire Leek & Potato soup kits. 
Every single box was pre-paid online on Monday (£1,475 total). 
Prepped in 4 hours on dark days using existing kitchen downtime.
Packed in Woolcool with DHL next-day delivery nationwide.
Zero rent. Zero covers. £1,050 net clear in the bank.

Which game are you playing?`)}
                  className="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'hook1' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === 'hook1' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap">
{`POV: It's 11:30 PM on Saturday. You just plated 65 covers, your knees are on fire, you have to do deep-clean, and you made £140 before tax.

Meanwhile, this is a batch of 50 luxury Ayrshire Leek & Potato soup kits. 
Every single box was pre-paid online on Monday (£1,475 total). 
Prepped in 4 hours on dark days using existing kitchen downtime.
Packed in Woolcool with DHL next-day delivery nationwide.
Zero rent. Zero covers. £1,050 net clear in the bank.

Which game are you playing?`}
              </div>
              <p className="text-[11px] text-stone-400">
                🎥 <strong>Video Visual:</strong> Pan across a busy restaurant ticket rail or a sweating grill line, then cut to 50 neatly lined Woolcool boxes ready for DHL courier collection.
              </p>
            </div>

            {/* Hook 2 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-400 font-semibold uppercase">Hook #2: The Woolcool Thermal Test</span>
                <button
                  onClick={() => handleCopy('hook2', `How do you ship fresh Scottish seafood soup 450 miles in July without refrigeration?

Watch this probe thermometer: 
It was packed in a Woolcool natural fleece liner with 2 food-grade gel ice packs 42 hours ago in Glasgow. 
Sent via DHL to Southampton.
Opening the pouch right now on camera... 
Reading: 3.2°C. Legal chilled compliance is under 8°C.

You don't need a £60,000 refrigerated van fleet to sell food nationwide. You just need proper cold-chain engineering.`)}
                  className="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'hook2' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === 'hook2' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap">
{`How do you ship fresh Scottish seafood soup 450 miles in July without refrigeration?

Watch this probe thermometer: 
It was packed in a Woolcool natural fleece liner with 2 food-grade gel ice packs 42 hours ago in Glasgow. 
Sent via DHL to Southampton.
Opening the pouch right now on camera... 
Reading: 3.2°C. Legal chilled compliance is under 8°C.

You don't need a £60,000 refrigerated van fleet to sell food nationwide. You just need proper cold-chain engineering.`}
              </div>
              <p className="text-[11px] text-stone-400">
                🎥 <strong>Video Visual:</strong> Close-up unboxing of a Woolcool box, plunging an instant-read digital probe thermometer into the pouch to show sub-4°C on camera.
              </p>
            </div>

            {/* Hook 3 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-400 font-semibold uppercase">Hook #3: The Food Waste Secret</span>
                <button
                  onClick={() => handleCopy('hook3', `Most restaurants throw away 20% to 30% of their prep every single week because they have to guess how many people walk through the door.

In a pre-order drop model: 
- Customers order by Thursday 5 PM.
- Batch cap is locked at 50 kits.
- We buy exactly 12.5kg of Ayrshire leeks and 10kg of Maris Piper potatoes on Friday.
- We cook on Saturday morning.
- Food waste is literally ZERO GRAMS.

Pre-orders don't just protect cash flow — they kill food waste forever.`)}
                  className="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'hook3' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === 'hook3' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap">
{`Most restaurants throw away 20% to 30% of their prep every single week because they have to guess how many people walk through the door.

In a pre-order drop model: 
- Customers order by Thursday 5 PM.
- Batch cap is locked at 50 kits.
- We buy exactly 12.5kg of Ayrshire leeks and 10kg of Maris Piper potatoes on Friday.
- We cook on Saturday morning.
- Food waste is literally ZERO GRAMS.

Pre-orders don't just protect cash flow — they kill food waste forever.`}
              </div>
              <p className="text-[11px] text-stone-400">
                🎥 <strong>Video Visual:</strong> Weighing prep ingredients on kitchen scales matching the exact batch scaler numbers from the clipboard.
              </p>
            </div>

            {/* Hook 4 */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-400 font-semibold uppercase">Hook #4: The Landlord Trap</span>
                <button
                  onClick={() => handleCopy('hook4', `Why does opening a tiny 25-seat bistro require £60,000 upfront debt and a 10-year personal guarantee to a landlord?

Because the hospitality model is 50 years out of date.

The modern way: 
1. Build a pre-order drop catalog online.
2. Rent a commercial pub kitchen on their closed dark days for £50.
3. Sell 50 luxury soup boxes to foodies nationwide via DHL.
4. Keep 70% gross margins with zero personal guarantees.

Stop feeding landlords your hard-earned sweat.`)}
                  className="px-2 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'hook4' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === 'hook4' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap">
{`Why does opening a tiny 25-seat bistro require £60,000 upfront debt and a 10-year personal guarantee to a landlord?

Because the hospitality model is 50 years out of date.

The modern way: 
1. Build a pre-order drop catalog online.
2. Rent a commercial pub kitchen on their closed dark days for £50.
3. Sell 50 luxury soup boxes to foodies nationwide via DHL.
4. Keep 70% gross margins with zero personal guarantees.

Stop feeding landlords your hard-earned sweat.`}
              </div>
              <p className="text-[11px] text-stone-400">
                🎥 <strong>Video Visual:</strong> A direct piece-to-camera by a chef in whites speaking plainly and calmly, like a veteran mentor.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* TAB 3: COPY-PASTE OUTREACH SCRIPTS */}
      {activeTab === 'scripts' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
              High-Converting Outreach Templates (Zero Fluff, 100% Respect)
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              Select the audience you are contacting. Each script is tailored to their specific commercial pain point.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Script 1: Pub Landlord 50/50 Dark-Day JV */}
            <div className="rounded-xl border border-amber-500/40 bg-stone-950 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-400 font-semibold uppercase">
                    Script 1: Pub Landlord 50/50 Dark-Day Pitch (Zero Upfront Cost)
                  </span>
                  <button
                    onClick={() => handleCopy('script1', `Hi [Landlord/Owner Name], 

I know your kitchen is usually dark on Mondays and Tuesdays. With energy bills and rates as high as they are, having equipment sit cold during closed hours costs money every week.

I’m an experienced chef with 40 years behind commercial stoves. I run nationwide pre-ordered gourmet food drops online. 

I’m looking for an independent pub partner to run Monday morning production batches. 

Here is how the numbers work:
- I bring £1,475 in pre-paid customer orders through our online drop store before we start prep.
- We do 4 hours of batch prep on Monday morning using your boiling kettles and prep benches.
- The kits are packed into Woolcool thermal boxes and collected by DHL Express by 2 PM.
- We split the net profit 50/50 — that’s roughly £550+ clean cash for your pub on a day you’d normally take zero.

You don’t invest a single penny upfront. We provide all packaging, ingredients, customer acquisition, and courier contracts.

Could I pop in for 10 minutes on Sunday afternoon to show you the setup?

Best regards,
Chef TKW`)}
                    className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'script1' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === 'script1' ? 'Copied!' : 'Copy Script'}</span>
                  </button>
                </div>

                <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap max-h-72 overflow-y-auto">
{`Hi [Landlord/Owner Name], 

I know your kitchen is usually dark on Mondays and Tuesdays. With energy bills and rates as high as they are, having equipment sit cold during closed hours costs money every week.

I’m an experienced chef with 40 years behind commercial stoves. I run nationwide pre-ordered gourmet food drops online. 

I’m looking for an independent pub partner to run Monday morning production batches. 

Here is how the numbers work:
- I bring £1,475 in pre-paid customer orders through our online drop store before we start prep.
- We do 4 hours of batch prep on Monday morning using your boiling kettles and prep benches.
- The kits are packed into Woolcool thermal boxes and collected by DHL Express by 2 PM.
- We split the net profit 50/50 — that’s roughly £550+ clean cash for your pub on a day you’d normally take zero.

You don’t invest a single penny upfront. We provide all packaging, ingredients, customer acquisition, and courier contracts.

Could I pop in for 10 minutes on Sunday afternoon to show you the setup?

Best regards,
Chef TKW`}
                </div>
              </div>
              <p className="text-[11px] text-stone-400 pt-2 border-t border-stone-900">
                ✅ <strong>Why it works:</strong> Solves their idle capacity problem. Zero financial risk for them. You bring money and orders into their building.
              </p>
            </div>

            {/* Script 2: Daltons Business / BusinessesForSale Listing Ad */}
            <div className="rounded-xl border border-blue-500/40 bg-stone-950 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-blue-400 font-semibold uppercase">
                    Script 2: Turnkey Business-For-Sale Listing Ad Copy
                  </span>
                  <button
                    onClick={() => handleCopy('script2', `TITLE: Turnkey E-Commerce Gourmet Food Brand & Nationwide Drop Rig (Complete System)

PRICE: £1,495 (One-Off Ownership · Zero Recurring Royalties)

SUMMARY:
A complete commercial turnkey business rig for operating nationwide chilled food drops. Customers pre-order and pay upfront before ingredient purchase, eliminating cash-flow strain and food waste.

WHAT IS INCLUDED IN THE COMPLETE TURNKEY RIG:
- Complete Pre-Order E-Commerce Web Store (with countdown drop timers, quantity caps, and 1-click PayPal/card checkout)
- Validated DHL Express Next-Day Parcel Integration (automated tracking & courier manifests)
- 48-Hour Cold-Chain Thermal System (certified Woolcool natural fleece liners & gel refrigerant formulas)
- Natasha's Law Compliance Pack (14-allergen matrices, QUID ingredient declaration labels, and lot tracking)
- Production Kitchen Clipboard & Recipe Scaler (Ayrshire Leek & Potato spec sheets tested at 71% net margin)
- Complete 150-Page Step-by-Step Commercial Operations Manual

FINANCIAL POTENTIAL:
- 50 Kits per batch drop @ £29.50 = £1,475 gross revenue per drop
- Typical COGS (ingredients + Woolcool + DHL) = ~£8.50 per kit
- Net clear profit per drop: ~£1,050
- Run 2 to 4 drops per month = £2,100 to £4,200 monthly net income

Can be operated from a registered prep kitchen, dark kitchen, or pub downtime. 
No franchise fees. No ongoing royalties. Full transfer upon purchase.`)}
                    className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'script2' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === 'script2' ? 'Copied!' : 'Copy Ad'}</span>
                  </button>
                </div>

                <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap max-h-72 overflow-y-auto">
{`TITLE: Turnkey E-Commerce Gourmet Food Brand & Nationwide Drop Rig (Complete System)

PRICE: £1,495 (One-Off Ownership · Zero Recurring Royalties)

SUMMARY:
A complete commercial turnkey business rig for operating nationwide chilled food drops. Customers pre-order and pay upfront before ingredient purchase, eliminating cash-flow strain and food waste.

WHAT IS INCLUDED IN THE COMPLETE TURNKEY RIG:
- Complete Pre-Order E-Commerce Web Store (with countdown drop timers, quantity caps, and 1-click PayPal/card checkout)
- Validated DHL Express Next-Day Parcel Integration (automated tracking & courier manifests)
- 48-Hour Cold-Chain Thermal System (certified Woolcool natural fleece liners & gel refrigerant formulas)
- Natasha's Law Compliance Pack (14-allergen matrices, QUID ingredient declaration labels, and lot tracking)
- Production Kitchen Clipboard & Recipe Scaler (Ayrshire Leek & Potato spec sheets tested at 71% net margin)
- Complete 150-Page Step-by-Step Commercial Operations Manual

FINANCIAL POTENTIAL:
- 50 Kits per batch drop @ £29.50 = £1,475 gross revenue per drop
- Typical COGS (ingredients + Woolcool + DHL) = ~£8.50 per kit
- Net clear profit per drop: ~£1,050
- Run 2 to 4 drops per month = £2,100 to £4,200 monthly net income

Can be operated from a registered prep kitchen, dark kitchen, or pub downtime. 
No franchise fees. No ongoing royalties. Full transfer upon purchase.`}
                </div>
              </div>
              <p className="text-[11px] text-stone-400 pt-2 border-t border-stone-900">
                ✅ <strong>Why it works:</strong> Serious buyers on Daltons Business expect to spend £2,000–£10,000. £1,495 for a complete e-commerce rig with DHL integration is an instant impulse buy!
              </p>
            </div>

            {/* Script 3: Direct-to-Customer Drop VIP WhatsApp */}
            <div className="rounded-xl border border-emerald-500/40 bg-stone-950 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 font-semibold uppercase">
                    Script 3: Direct-to-Consumer Drop VIP Launch (50 Kits in 48h)
                  </span>
                  <button
                    onClick={() => handleCopy('script3', `Chefs & Food Lovers! 🍲

This Saturday, we are doing an exclusive small-batch drop of our signature Scottish Autumn dining kit:

✨ Ayrshire Leek & Potato Soup with White Truffle Cultured Butter
🍞 Freshly baked warm artisan sourdough boule
🧈 Smoked sea salt whipped butter
🧄 Crispy shallot & chive botanical garnish

Batch is strictly capped at 50 kits to maintain restaurant-quality standards.
Price: £29.50 (Feeds 2–3 generously).

Shipped nationwide via DHL in 48h chilled Woolcool packaging to your front door on Friday morning, or local collection available Saturday.

Pre-orders close as soon as all 50 slots are taken:
👉 [Insert Drop Link / Website URL]

Reserve your slot before the batch sells out!`)}
                    className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'script3' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === 'script3' ? 'Copied!' : 'Copy Launch'}</span>
                  </button>
                </div>

                <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap max-h-72 overflow-y-auto">
{`Chefs & Food Lovers! 🍲

This Saturday, we are doing an exclusive small-batch drop of our signature Scottish Autumn dining kit:

✨ Ayrshire Leek & Potato Soup with White Truffle Cultured Butter
🍞 Freshly baked warm artisan sourdough boule
🧈 Smoked sea salt whipped butter
🧄 Crispy shallot & chive botanical garnish

Batch is strictly capped at 50 kits to maintain restaurant-quality standards.
Price: £29.50 (Feeds 2–3 generously).

Shipped nationwide via DHL in 48h chilled Woolcool packaging to your front door on Friday morning, or local collection available Saturday.

Pre-orders close as soon as all 50 slots are taken:
👉 [Insert Drop Link / Website URL]

Reserve your slot before the batch sells out!`}
                </div>
              </div>
              <p className="text-[11px] text-stone-400 pt-2 border-t border-stone-900">
                ✅ <strong>Why it works:</strong> Scarcity (50 kits cap), mouthwatering culinary copy, and transparent nationwide chilled shipping. British customers snap these up!
              </p>
            </div>

            {/* Script 4: Farm Shop & Local Butcher Outreach */}
            <div className="rounded-xl border border-purple-500/40 bg-stone-950 p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-purple-400 font-semibold uppercase">
                    Script 4: Farm Shop & Estate Butcher Expansion
                  </span>
                  <button
                    onClick={() => handleCopy('script4', `Hi [Farm Shop Manager / Butcher Name],

Love the quality of your local produce at [Shop Name]. 

Quick question: have you ever looked into selling your own branded chilled gourmet soup and broth meal kits nationwide via mail order?

I’m a 40-year veteran chef and we built a complete turnkey cold-chain e-commerce engine:
- Pre-order online drop portal (customers pay upfront so you have zero waste)
- Validated Woolcool 48h chilled packaging + automated DHL Next Day tracking
- Full Natasha's Law compliance and ingredient labeling
- Allows you to take your seasonal root veg gluts or beef/game bones and turn them into £29.50 luxury meal kits shipped to homes across the UK.

We can either set up your farm shop with the complete turnkey £1,495 rig, or partner on a white-label drop where we handle the production.

Would you be open to seeing a sample kit and the numbers?

Kind regards,
Chef TKW`)}
                    className="px-2.5 py-1 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'script4' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === 'script4' ? 'Copied!' : 'Copy Script'}</span>
                  </button>
                </div>

                <div className="bg-stone-900 border border-stone-800 rounded-lg p-3.5 font-mono text-xs text-stone-300 leading-relaxed space-y-2 whitespace-pre-wrap max-h-72 overflow-y-auto">
{`Hi [Farm Shop Manager / Butcher Name],

Love the quality of your local produce at [Shop Name]. 

Quick question: have you ever looked into selling your own branded chilled gourmet soup and broth meal kits nationwide via mail order?

I’m a 40-year veteran chef and we built a complete turnkey cold-chain e-commerce engine:
- Pre-order online drop portal (customers pay upfront so you have zero waste)
- Validated Woolcool 48h chilled packaging + automated DHL Next Day tracking
- Full Natasha's Law compliance and ingredient labeling
- Allows you to take your seasonal root veg gluts or beef/game bones and turn them into £29.50 luxury meal kits shipped to homes across the UK.

We can either set up your farm shop with the complete turnkey £1,495 rig, or partner on a white-label drop where we handle the production.

Would you be open to seeing a sample kit and the numbers?

Kind regards,
Chef TKW`}
                </div>
              </div>
              <p className="text-[11px] text-stone-400 pt-2 border-t border-stone-900">
                ✅ <strong>Why it works:</strong> Directly monetizes surplus farm produce with zero web development headache for the farm shop owners.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* TAB 4: INTERACTIVE PAYBACK & ROI CALCULATOR */}
      {activeTab === 'calculator' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
              Interactive £1,495 Payback & Drop Profit Calculator
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              Use this tool during sales conversations or live calls to demonstrate why £1,495 is the cheapest business investment in hospitality history.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Input Controls */}
            <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-stone-950 p-6 space-y-6">
              <h3 className="font-serif text-lg font-bold text-stone-100 border-b border-stone-800 pb-2">
                Production & Pricing Inputs
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-stone-300 mb-1">
                    <span>Kit Retail Price:</span>
                    <strong className="text-amber-400 font-mono">£{kitPrice.toFixed(2)}</strong>
                  </div>
                  <input
                    type="range"
                    min="22"
                    max="45"
                    step="0.5"
                    value={kitPrice}
                    onChange={(e) => setKitPrice(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                    <span>£22.00 (Standard)</span>
                    <span>£29.50 (Recommended)</span>
                    <span>£45.00 (Truffle/Luxury)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-stone-300 mb-1">
                    <span>Drop Batch Capacity (Kits per drop):</span>
                    <strong className="text-amber-400 font-mono">{batchSize} kits</strong>
                  </div>
                  <input
                    type="range"
                    min="25"
                    max="100"
                    step="5"
                    value={batchSize}
                    onChange={(e) => setBatchSize(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                    <span>25 kits (Starter batch)</span>
                    <span>50 kits (Sweet spot)</span>
                    <span>100 kits (Commercial kitchen)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-stone-300 mb-1">
                    <span>Estimated COGS per Kit (Ingredients + Woolcool + DHL):</span>
                    <strong className="text-stone-300 font-mono">£{cogsPerKit.toFixed(2)}</strong>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="14"
                    step="0.5"
                    value={cogsPerKit}
                    onChange={(e) => setCogsPerKit(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="text-[10px] text-stone-500">
                    Includes soup ingredients (~£3.50), sourdough boule (~£1.20), Woolcool pouch & gel packs (~£1.80), DHL next-day parcel (~£2.00 avg).
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-stone-300 mb-1">
                    <span>Drops Produced Per Month:</span>
                    <strong className="text-amber-400 font-mono">{dropsPerMonth} drops/mo ({dropsPerMonth * batchSize} total kits)</strong>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    step="1"
                    value={dropsPerMonth}
                    onChange={(e) => setDropsPerMonth(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-stone-500 font-mono">
                    <span>1 (Casual drop)</span>
                    <span>4 (1 drop per week)</span>
                    <span>8 (2 drops per week)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Display */}
            <div className="lg:col-span-7 rounded-xl border-2 border-amber-500/40 bg-stone-950 p-6 flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-0.5 text-xs font-mono text-emerald-400 mb-3">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>The Breakeven Reality</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-100">
                  Total Breakeven Time: <span className="text-amber-400 font-mono">{dropsToBreakeven <= 1 ? '1 Single Drop' : `${dropsToBreakeven.toFixed(1)} Drops`}</span>
                </h3>
                <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                  To recover the entire <strong>£1,495 turnkey investment</strong>, you need to sell only{' '}
                  <strong className="text-amber-300 font-mono">{Math.ceil(1495 / (kitPrice - cogsPerKit))} total kits</strong>. 
                  Every single pound made afterwards is 100% retained profit with zero royalties or franchise fees.
                </p>
              </div>

              {/* Stat Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-lg bg-stone-900 p-3 border border-stone-800">
                  <div className="text-[10px] font-mono text-stone-400 uppercase">Gross Per Drop</div>
                  <div className="text-lg font-mono font-bold text-stone-100 mt-1">£{grossPerDrop.toLocaleString('en-GB', { minimumFractionDigits: 0 })}</div>
                </div>

                <div className="rounded-lg bg-stone-900 p-3 border border-stone-800">
                  <div className="text-[10px] font-mono text-stone-400 uppercase">Net Clear / Drop</div>
                  <div className="text-lg font-mono font-bold text-emerald-400 mt-1">£{netProfitPerDrop.toLocaleString('en-GB', { minimumFractionDigits: 0 })}</div>
                </div>

                <div className="rounded-lg bg-stone-900 p-3 border border-stone-800">
                  <div className="text-[10px] font-mono text-stone-400 uppercase">Monthly Net Profit</div>
                  <div className="text-lg font-mono font-bold text-amber-400 mt-1">£{monthlyNetProfit.toLocaleString('en-GB', { minimumFractionDigits: 0 })}</div>
                </div>

                <div className="rounded-lg bg-stone-900 p-3 border border-stone-800">
                  <div className="text-[10px] font-mono text-stone-400 uppercase">Annual Net Profit</div>
                  <div className="text-lg font-mono font-bold text-emerald-300 mt-1">£{annualNetProfit.toLocaleString('en-GB', { minimumFractionDigits: 0 })}</div>
                </div>
              </div>

              {/* Comparison Box */}
              <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-4 space-y-2 text-xs">
                <div className="text-stone-300 font-semibold flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>The Alternative: Opening a Traditional 30-Cover Bistro</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-400 text-[11px] pt-1">
                  <div>
                    <span className="text-rose-400 font-bold block">❌ Traditional Restaurant:</span>
                    • £40,000–£80,000 fit-out debt<br />
                    • £2,500/mo commercial rent & rates<br />
                    • 14-hour days, 6 days a week<br />
                    • Breakeven: 18 to 36 months
                  </div>
                  <div>
                    <span className="text-emerald-400 font-bold block">✅ Gourmet Soup Lab Turnkey:</span>
                    • £1,495 one-off total investment<br />
                    • Zero lease debt (pub dark days / prep kitchen / home SFBB unit)<br />
                    • 4–6 hours of batch prep per drop<br />
                    • Breakeven: <strong className="text-amber-300">Under 14 days (2 drops)</strong>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* TAB 5: OVERCOMING OBJECTIONS */}
      {activeTab === 'objections' && (
        <div className="space-y-6">
          <div className="border-b border-stone-800 pb-3">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-100">
              How to Handle the Toughest Objections (Especially "I'll Do It Myself")
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              When a buyer or chef challenges you, here is the exact calm, respectful response that stops arguments and closes deals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Objection 1: "I'll do it myself" */}
            <div className="rounded-xl border-2 border-amber-500/40 bg-stone-950 p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold">
                <Flame className="h-4 w-4" />
                <span>Objection 1: "I'm a chef. Why would I pay £1,495? I'll just do it myself."</span>
              </div>
              <div className="rounded-lg bg-stone-900 p-3.5 border border-stone-800 text-xs text-stone-200 leading-relaxed space-y-2">
                <strong className="text-amber-400 block font-mono text-[11px]">The Honest Answer:</strong>
                <p>
                  <em>"Of course you know how to make great soup, Chef. Nobody is questioning your culinary chops. But this isn't a recipe book. </em>
                </p>
                <p>
                  <em>You're not paying £1,495 for soup recipes. You're paying for: 1) The custom e-commerce drop engine with order caps and instant PayPal/Card pre-authorisation; 2) The Woolcool thermal packaging engineering and frozen gel calculations tested to survive 48 hours in DHL transit under 4°C; 3) The automated DHL shipping API and courier contract setup; 4) Natasha's Law compliance packs and HACCP lot tracing ready for the EHO.</em>
                </p>
                <p>
                  <em>Could you build all that yourself? Sure, if you want to spend 9 months, pay £5,000+ to web developers and packaging consultants, and test 40 courier parcels with spoiled food. Or you can buy the turnkey rig today for £1,495 and be pre-selling your first drop by Friday."</em>
                </p>
              </div>
            </div>

            {/* Objection 2: "I don't have £1,495 right now" */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-bold">
                <AlertCircle className="h-4 w-4" />
                <span>Objection 2: "I don't have £1,495 lying around right now."</span>
              </div>
              <div className="rounded-lg bg-stone-900 p-3.5 border border-stone-800 text-xs text-stone-200 leading-relaxed space-y-2">
                <strong className="text-amber-400 block font-mono text-[11px]">The Script / Answer:</strong>
                <p>
                  <em>"I completely understand. But consider this: you announce your first 50-kit drop to your network, friends, and local food groups. At £29.50, you collect £1,475 in pre-paid customer orders by Friday before you buy the ingredients. Put the £1,495 setup on a card, clear it with your pre-sold customer money before the statement even lands. Your customers literally fund your setup before you cook."</em>
                </p>
              </div>
            </div>

            {/* Objection 3: "Where do I cook 50L legally?" */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-bold">
                <AlertCircle className="h-4 w-4" />
                <span>Objection 3: "Where do I actually cook 50 litres legally with EHO approval?"</span>
              </div>
              <div className="rounded-lg bg-stone-900 p-3.5 border border-stone-800 text-xs text-stone-200 leading-relaxed space-y-2">
                <strong className="text-amber-400 block font-mono text-[11px]">The Script / Answer:</strong>
                <p>
                  <em>"We don't tell you to cook 50L in an unapproved flat without a chiller. We give you 3 legal commercial routes: 1) Dark-day micro-lease: rent a local pub or bistro kitchen on Monday/Tuesday when closed for £40–£50/day. 2) Kitchen downtime: prep during off-peak hours in your existing workplace with owner permission. 3) Registered unit under Safer Food Better Business (SFBB) with pre-filled HACCP logs and batch sheets provided in the £1,495 pack."</em>
                </p>
              </div>
            </div>

            {/* Objection 4: "Won't soup spoil in DHL transit?" */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-bold">
                <AlertCircle className="h-4 w-4" />
                <span>Objection 4: "Won't fresh soup spoil or leak during DHL transit?"</span>
              </div>
              <div className="rounded-lg bg-stone-900 p-3.5 border border-stone-800 text-xs text-stone-200 leading-relaxed space-y-2">
                <strong className="text-amber-400 block font-mono text-[11px]">The Script / Answer:</strong>
                <p>
                  <em>"We use certified Woolcool 100% natural British fleece liners with food-grade gel ice packs, validated for 48 hours under +4°C regardless of outside summer temperatures. The soup is vacuum-sealed in heavy-duty 90-micron pouches that withstand 100kg pressure tests. Every shipment has automated DHL Next Day tracking directly linked into your kitchen clipboard."</em>
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Summary Action Banner */}
      <div className="rounded-xl border border-amber-500/30 bg-stone-950 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-serif text-sm font-bold text-stone-100">
              Chef TKW's Proven Next Move:
            </h4>
            <p className="text-xs text-stone-400">
              Skip arguing with line cooks on forums. Either run your own 50-kit drop directly on the Customer Portal (Route 1), pitch a quiet pub on a 50/50 Monday split (Route 2), or list the rig on Daltons Business (Route 3).
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
