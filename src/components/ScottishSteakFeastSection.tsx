import React, { useState } from 'react';
import { 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  Award, 
  Scale, 
  Wine, 
  Droplets, 
  ArrowRight, 
  AlertTriangle,
  Layers,
  Thermometer,
  Calendar,
  Utensils,
  MapPin,
  ExternalLink,
  Compass,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
  ThumbsUp
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';
import { SCOTTISH_COTE_DE_BOEUF_FEAST, CustomerFinishStep } from '../data/labCatalogData';
import type { CustomerVoteChoice } from '../services/demandVoteService';

interface ScottishSteakFeastSectionProps {
  onPreOrder: (title: string, price: number) => void;
  isChefMode?: boolean;
  wouldBuyCount?: number;
  userVote?: CustomerVoteChoice;
  onVoteWouldBuy?: () => void;
}

export const ScottishSteakFeastSection: React.FC<ScottishSteakFeastSectionProps> = ({
  onPreOrder,
  isChefMode = false,
  wouldBuyCount = 0,
  userVote = null,
  onVoteWouldBuy
}) => {
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const [activeInfoTab, setActiveInfoTab] = useState<'provenance' | 'finish' | 'economics' | 'engineering' | 'logistics' | 'unboxing'>('provenance');
  const [isPreOrderToast, setIsPreOrderToast] = useState<boolean>(false);
  const [showFullDetails, setShowFullDetails] = useState<boolean>(false);

  const feast = SCOTTISH_COTE_DE_BOEUF_FEAST;

  const handleOrder = () => {
    kitchenAudio.playTimerBell();
    onPreOrder(feast.title, feast.priceGbp);
    setIsPreOrderToast(true);
    setTimeout(() => setIsPreOrderToast(false), 3000);
  };

  return (
    <div className="rounded-3xl border border-stone-800 overflow-hidden bg-stone-950 text-stone-100 shadow-2xl">
      {/* Compact 2-Column Zigzag Editorial Spotlight (Copy Left, Unobstructed Image Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Steak Spotlight & Pre-Book Action Left */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 order-2 lg:order-1">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-400">
              <span>Auchnasaul Farm, Oban</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-300">2-Inch Bone-In Forerib</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-400">Feeds 2 · 20 Boxes/Drop</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-50 tracking-tight leading-tight text-balance">
              {feast.title}
            </h2>

            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              {feast.tagline} Accompanied by frozen Maître d&rsquo;Hôtel butter rosette, steam-dried duck-fat Ayrshire potatoes, raw chateau veg, honey-mustard pot glaze, and Highland peppercorn-whisky jus.
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-stone-800/80">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="font-serif text-3xl font-bold text-amber-400 tabular-nums">
                  £{feast.priceGbp.toFixed(2)}
                </div>
                <div className="text-xs text-stone-400">
                  Complete Masterclass Feast for Two (£{feast.singleServePriceGbp.toFixed(2)} / guest)
                </div>
              </div>
              <div className="text-right text-xs text-stone-400">
                12 Mins Pan Sear &amp; Rest
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleOrder}
                className="flex-1 py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Pre-Book Steak Feast (£{feast.priceGbp.toFixed(0)})</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setShowFullDetails((prev) => !prev);
                }}
                className="py-3 px-4 rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-900 hover:bg-stone-800 text-stone-200 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{showFullDetails ? 'Hide Provenance & Guide' : 'Provenance & 6-Step Guide'}</span>
                {showFullDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {onVoteWouldBuy && (
                <button
                  type="button"
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    onVoteWouldBuy();
                  }}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums border ${
                    userVote === 'would_buy'
                      ? 'bg-emerald-500 border-emerald-400 text-stone-950'
                      : 'bg-emerald-600/15 hover:bg-emerald-600/25 border-emerald-500/40 text-emerald-300'
                  }`}
                >
                  <ThumbsUp className="h-4 w-4" />
                  <span>{userVote === 'would_buy' ? `Registered (${wouldBuyCount})` : `I Would Buy · ${wouldBuyCount}`}</span>
                </button>
              )}
            </div>

            {isPreOrderToast && (
              <div className="rounded-xl bg-emerald-950/70 border border-emerald-500/40 p-3 text-xs font-medium text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Added &ldquo;{feast.title}&rdquo; (£{feast.priceGbp.toFixed(2)}) to your Friday pre-order crate.</span>
              </div>
            )}
          </div>
        </div>

        {/* Clean Unobstructed Steak Photography Right */}
        <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-stone-900 order-1 lg:order-2">
          <img
            src={feast.backdropImage}
            alt="2-inch thick Scottish Cote de Boeuf bone-in steak with Maître d'hôtel butter rosette and copper pan of peppercorn-whisky sauce"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/supreme_chicken_vacuum_sealed_1793030952412.jpg';
            }}
          />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-stone-950/80 to-transparent" />
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-stone-950 to-transparent" />
        </div>
      </div>

      {/* Expandable Provenance & 6-Step Finish Drawer */}
      {showFullDetails && (
      <div className="p-6 sm:p-10 space-y-8 bg-stone-950 border-t border-stone-800">

        {/* Navigation Tabs for Deep Dives */}
        <div className="flex flex-wrap gap-2 border-b border-stone-800 pb-4 text-xs">
          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('provenance');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'provenance'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span>🏴󠁧󠁢󠁳󠁣󠁴󠁿 Auchnasaul Farm & Scotch vs Wagyu</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('finish');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'finish'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <ChefHat className="h-4 w-4" />
            <span>Interactive 6-Step Finish Guide</span>
          </button>

          {isChefMode && (
            <>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveInfoTab('economics');
                }}
                className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
                  activeInfoTab === 'economics'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                    : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                <Scale className="h-4 w-4" />
                <span>💰 Trade Cost & £110 Justification</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveInfoTab('engineering');
                }}
                className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
                  activeInfoTab === 'engineering'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                    : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                <Layers className="h-4 w-4" />
                <span>BOH Culinary & Packaging Physics</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveInfoTab('logistics');
                }}
                className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
                  activeInfoTab === 'logistics'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                    : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                <Calendar className="h-4 w-4" />
                <span>Weekly Batch-Drop Timeline</span>
              </button>
            </>
          )}

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('unboxing');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'unboxing'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <Utensils className="h-4 w-4" />
            <span>What's In The Friday Crate</span>
          </button>
        </div>

        {/* TAB 0: 🏴󠁧󠁢󠁳󠁣󠁴󠁿 AUCHNASAUL FARM PROVENANCE & SCOTCH VS WAGYU */}
        {activeInfoTab === 'provenance' && (
          <div className="space-y-6">
            {/* Drimsynsie Estates Origin Story */}
            <div className="rounded-2xl border-2 border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-amber-950/20 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                  <HeartHandshake className="h-4 w-4" />
                  <span>Chef TKW's Culinary Roots · Lochgoilhead Heritage</span>
                </div>
                <span className="rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-0.5 text-xs font-mono font-bold">
                  41 Years Catering Elite
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 leading-snug">
                  “The grass, the rain, the nature—even Wagyu can't touch it.”
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed italic">
                  "{feast.provenance.drimsynsieEstatesStory}"
                </p>
                <div className="pt-2 text-xs font-mono text-amber-400 font-semibold flex items-center gap-2">
                  <span>— Chef TKW, Former Drimsynsie Estates Chef & Founder of The Gourmet Lab</span>
                </div>
              </div>
            </div>

            {/* Why Scotch Beef Beats Wagyu (The Real Truth) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-red-500/30 bg-stone-900/70 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="font-serif text-lg font-bold text-red-400 flex items-center gap-2">
                    <span>❌ The Japanese Wagyu Dilemma</span>
                  </div>
                  <span className="font-mono text-[10px] bg-red-950/80 text-red-300 px-2.5 py-0.5 rounded border border-red-500/30 font-bold uppercase">
                    Fat Fatigue & Nausea
                  </span>
                </div>
                <div className="space-y-2 text-xs text-stone-300 leading-relaxed">
                  <p>
                    <strong>Engineered for 2-Ounce Tasting Portions:</strong> Wagyu has extreme webbing of white fat, but it was bred for miniature 50g cubes on Kaiseki tasting menus.
                  </p>
                  <p>
                    <strong>The 8oz Sickness:</strong> You cannot sit down and eat an 8oz, 12oz, or 16oz Wagyu steak without feeling overwhelmed. By bite four, the intense cloying grease coats the palate and stomach with fat fatigue.
                  </p>
                  <p className="text-stone-400">
                    <strong>Zero Pure Beef Character:</strong> Extreme marbling replaces actual aged muscle depth. You taste warm tallow, but lose the primal, iron-rich essence of real cattle.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-emerald-500/40 bg-stone-900/80 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="font-serif text-lg font-bold text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>✅ The Scotch Beef Supremacy</span>
                  </div>
                  <span className="font-mono text-[10px] bg-emerald-950/80 text-emerald-300 px-2.5 py-0.5 rounded border border-emerald-500/30 font-bold uppercase">
                    Authentic Gastronomy
                  </span>
                </div>
                <div className="space-y-2 text-xs text-stone-300 leading-relaxed">
                  <p>
                    <strong>Slow Mountain Growth:</strong> Reared on the rugged Argyll hills through Atlantic sea rain and wild coastal grasses, developing tight, muscular fibers laced with clean intramuscular fat.
                  </p>
                  <p>
                    <strong>Intense Aged Bovine Soul:</strong> Dry-hung on the bone for 28–35 days to concentrate amino acids. Every single bite delivers clean, mineral-rich beef depth that you can feast on until the bone is clean.
                  </p>
                  <p className="text-stone-400">
                    <strong>Wagyu is marketing theater; Scotch beef is genuine dining satisfaction.</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Traceability: Auchnasaul Farm (Food from Argyll Member) */}
            <div className="rounded-2xl border-2 border-amber-500/40 bg-stone-900/90 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                    <MapPin className="h-4 w-4 text-red-400" />
                    <span>Single-Farm Sourcing & 100% West Highland Traceability</span>
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-stone-100 mt-1">
                    {feast.provenance.farmPartner.name} · Oban, Argyll
                  </h4>
                  <p className="text-xs text-stone-400 mt-0.5">
                    {feast.provenance.farmPartner.region}
                  </p>
                </div>

                <a
                  href={feast.provenance.farmPartner.memberUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-mono font-bold text-xs transition-colors shrink-0 shadow-md cursor-pointer"
                >
                  <span>Verify Food From Argyll Member</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-1">
                  <span className="font-mono text-stone-400 text-[10px] uppercase block">Location</span>
                  <div className="font-bold text-stone-200">{feast.provenance.farmPartner.location}</div>
                  <p className="text-[11px] text-stone-400">Family-run coastal hill farm</p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-1">
                  <span className="font-mono text-stone-400 text-[10px] uppercase block">Heritage Breed</span>
                  <div className="font-bold text-amber-400">{feast.provenance.farmPartner.breed}</div>
                  <p className="text-[11px] text-stone-400">Hardy Highland cattle adapted to hill grazing</p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-1">
                  <span className="font-mono text-stone-400 text-[10px] uppercase block">Diet & Environment</span>
                  <div className="font-bold text-emerald-400">{feast.provenance.farmPartner.feedingRegime}</div>
                  <p className="text-[11px] text-stone-400">100% pasture & sweet mountain grass</p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-1">
                  <span className="font-mono text-stone-400 text-[10px] uppercase block">Traditional Hanging</span>
                  <div className="font-bold text-amber-300">{feast.provenance.farmPartner.agingDays}</div>
                  <p className="text-[11px] text-stone-400">Dry aged on the bone for deep tenderness</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: INTERACTIVE STEP-BY-STEP CUSTOMER FINISH GUIDE */}
        {activeInfoTab === 'finish' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-100 flex items-center gap-2">
                  <span>How You Turn Into An Executive Chef in 12 Minutes</span>
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  Follow Chef TKW's 6-step masterclass protocol: roasting duck-fat spuds, searing Côte de Boeuf, pot-shaking hand-turned veg in honey mustard, and deglazing table-side.
                </p>
              </div>

              {/* Step indicator pills */}
              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                {feast.customerFinishSteps.map((s) => (
                  <button
                    key={s.stepNumber}
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setActiveStepTab(s.stepNumber);
                    }}
                    className={`h-8 w-8 rounded-full font-mono text-xs font-bold transition-all ${
                      activeStepTab === s.stepNumber
                        ? 'bg-amber-500 text-stone-950 ring-2 ring-amber-400'
                        : 'bg-stone-900 text-stone-400 border border-stone-800 hover:text-stone-200'
                    }`}
                  >
                    0{s.stepNumber}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Step Showcase Card */}
            {(() => {
              const currentStep = feast.customerFinishSteps.find((s) => s.stepNumber === activeStepTab) || feast.customerFinishSteps[0];
              return (
                <div className="rounded-2xl border-2 border-amber-500/40 bg-stone-900/80 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-full bg-amber-500 text-stone-950 font-bold font-mono text-sm flex items-center justify-center">
                        {currentStep.stepNumber}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-stone-100">
                        {currentStep.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-amber-400 bg-amber-950/40 px-3 py-1 rounded-full border border-amber-500/30">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{currentStep.timing}</span>
                    </div>
                  </div>

                  <p className="text-sm text-stone-200 leading-relaxed">
                    {currentStep.instruction}
                  </p>

                  <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                      <Award className="h-4 w-4" />
                      <span>Chef TKW’s Kitchen Secret:</span>
                    </div>
                    <p className="text-xs text-stone-300 italic leading-relaxed">
                      "{currentStep.chefSecret}"
                    </p>
                  </div>

                  {/* Navigation within steps */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      disabled={currentStep.stepNumber === 1}
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setActiveStepTab((p) => Math.max(1, p - 1));
                      }}
                      className="px-3 py-1.5 rounded-lg border border-stone-800 text-xs text-stone-400 hover:text-stone-200 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      ← Previous Step
                    </button>

                    <button
                      disabled={currentStep.stepNumber === feast.customerFinishSteps.length}
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setActiveStepTab((p) => Math.min(feast.customerFinishSteps.length, p + 1));
                      }}
                      className="px-4 py-1.5 rounded-lg bg-amber-500 text-stone-950 text-xs font-bold hover:bg-amber-400 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Visual Flow of All 6 Steps */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
              {feast.customerFinishSteps.map((step) => (
                <div
                  key={step.stepNumber}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveStepTab(step.stepNumber);
                  }}
                  className={`rounded-xl p-3 border cursor-pointer transition-all ${
                    activeStepTab === step.stepNumber
                      ? 'border-amber-400 bg-amber-950/30 ring-1 ring-amber-400/50'
                      : 'border-stone-800 bg-stone-900/40 hover:border-stone-700'
                  }`}
                >
                  <div className="font-mono text-[10px] text-amber-400 font-bold mb-1">
                    STEP 0{step.stepNumber}
                  </div>
                  <div className="font-serif text-xs font-bold text-stone-200 line-clamp-1">
                    {step.title}
                  </div>
                  <div className="text-[10px] text-stone-400 font-mono mt-1">
                    {step.timing}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: £110 LUXURY PRICING JUSTIFICATION & BOH ECONOMICS */}
        {isChefMode && activeInfoTab === 'economics' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-400 font-bold">
                <Scale className="h-4 w-4" />
                <span>Commercial Viability · The Chef TKW Valuation</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-100 mt-1">
                Why £110.00 (£95–£115) Is The Exact Sweet Spot
              </h3>
              <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                Competitive with top UK luxury steak boxes while delivering an all-inclusive 3-course restaurant experience that eliminates 90% of prep work.
              </p>
            </div>

            {/* Economics Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-1">
                <span className="text-[11px] font-mono text-stone-400 uppercase">Target Retail Price</span>
                <div className="text-2xl font-bold font-mono text-amber-400">£110.00</div>
                <p className="text-[11px] text-stone-400">£55.00 per person for an elite 2-person feast</p>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-1">
                <span className="text-[11px] font-mono text-stone-400 uppercase">Raw Food & Pack COGS</span>
                <div className="text-2xl font-bold font-mono text-stone-200">{feast.pricingEconomics.cogsEstimate}</div>
                <p className="text-[11px] text-stone-400">Meat cut, butter, jus, turned veg & spuds</p>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-1">
                <span className="text-[11px] font-mono text-stone-400 uppercase">Target Gross Profit</span>
                <div className="text-2xl font-bold font-mono text-emerald-400">{feast.pricingEconomics.grossProfitPct}</div>
                <p className="text-[11px] text-stone-400">Protects chef labor and operational cash flow</p>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-1">
                <span className="text-[11px] font-mono text-stone-400 uppercase">Commission Shield</span>
                <div className="text-2xl font-bold font-mono text-blue-400">15% – 20%</div>
                <p className="text-[11px] text-stone-400">Absorbs Yumbles / NOTHS marketplace fees</p>
              </div>
            </div>

            {/* Detailed Justification Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-amber-500/30 bg-stone-900/80 p-6 space-y-4">
                <h4 className="font-serif text-lg font-bold text-amber-400 flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  <span>The Perceived Value & Prep Elimination</span>
                </h4>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Customers gladly pay £110 when you remove kitchen anxiety. Hand-turning carrots and courgettes into 7-sided chateau barrels is a classic Michelin-caliber skill that 99% of home cooks cannot do.
                </p>
                <ul className="space-y-2 text-xs text-stone-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>1kg Dry-Aged Bone-In Scottish Forerib:</strong> Retails raw at £40–£50 from fine butchers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Duck-Fat Par-Boiled Ayrshire Potatoes:</strong> Steam-dried and basted; ready to roast straight from the pack.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Squeezy Honey-Mustard Glaze + Peppercorn-Whisky Reduction:</strong> Real chef-grade sauces, not powder or synthetic glazes.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/80 p-6 space-y-4">
                <h4 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
                  <Scale className="h-5 w-5 text-amber-400" />
                  <span>The Steakhouse Benchmark Comparison</span>
                </h4>
                <div className="space-y-3 text-xs">
                  <div className="rounded-xl bg-stone-950 p-3.5 border border-red-500/20 space-y-1">
                    <div className="text-red-400 font-bold flex justify-between">
                      <span>Mayfair / Central London Steakhouse (For Two)</span>
                      <span className="font-mono">£210.00 – £260.00</span>
                    </div>
                    <p className="text-[11px] text-stone-400">1kg Côte de Boeuf (£95) + 2 sides (£18) + 2 sauces (£10) + Service (13.5%) + Wine markup.</p>
                  </div>

                  <div className="rounded-xl bg-stone-950 p-3.5 border border-amber-500/30 space-y-1">
                    <div className="text-amber-400 font-bold flex justify-between">
                      <span>The Chef’s Table Masterclass Box Delivered</span>
                      <span className="font-mono">£110.00 Total</span>
                    </div>
                    <p className="text-[11px] text-stone-400">Same dry-aged bone-in forerib, artisan butter, turned veg, duck-fat potatoes, and jus—cooked in your own home in 12 minutes.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chef TKW's Trade Wholesale Cost Breakdown & "65ish" Validation */}
            <div className="rounded-2xl border-2 border-emerald-500/40 bg-stone-900/90 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-400 font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Chef TKW's Trade Buying Price vs Total Production Cost ("About 65ish")</span>
                </div>
                <span className="font-mono text-xs text-stone-200 bg-stone-950 px-3 py-1 rounded-full border border-stone-700">
                  Target Wholesale Rate: ~£28.00–£32.00 / Steak
                </span>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed">
                {feast.provenance.tradePriceEconomics.chefExplanation}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2 text-[11px] font-mono">
                <div className="rounded-xl bg-stone-950 p-3 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">1kg Bone-In Forerib</span>
                  <span className="text-amber-400 font-bold text-sm">~£28.50</span>
                  <span className="text-stone-500 text-[9px] block">Trade Wholesale</span>
                </div>
                <div className="rounded-xl bg-stone-950 p-3 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Turned Veg & Spuds</span>
                  <span className="text-emerald-400 font-bold text-sm">~£7.00</span>
                  <span className="text-stone-500 text-[9px] block">Duck Fat & Honey</span>
                </div>
                <div className="rounded-xl bg-stone-950 p-3 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Butter, Jus & Bread</span>
                  <span className="text-amber-300 font-bold text-sm">~£7.80</span>
                  <span className="text-stone-500 text-[9px] block">Rosette + Reduction</span>
                </div>
                <div className="rounded-xl bg-stone-950 p-3 border border-stone-800">
                  <span className="text-stone-400 block text-[10px]">Woolcool & Courier</span>
                  <span className="text-blue-400 font-bold text-sm">~£14.30</span>
                  <span className="text-stone-500 text-[9px] block">Thermal Fleece + DHL</span>
                </div>
                <div className="rounded-xl bg-emerald-950/40 p-3 border border-emerald-500/40">
                  <span className="text-emerald-300 block text-[10px]">Total Box Cost (COGS)</span>
                  <span className="text-emerald-400 font-bold text-base">£57.60</span>
                  <span className="text-emerald-300 text-[9px] block">Matches Chef TKW's ~£60 Mark</span>
                </div>
              </div>

              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <span className="text-stone-400">At £110.00 Retail Price:</span>
                  <span className="font-bold text-stone-100 ml-2">£52.40 Gross Profit per Box (48% GP)</span>
                </div>
                <div className="text-stone-400">
                  Even after 18% Yumbles commission (£19.80), net profit is <strong className="text-emerald-400 font-mono">£32.60 pure profit</strong> per order!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CULINARY & PACKAGING ENGINEERING */}
        {isChefMode && activeInfoTab === 'engineering' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Côte de Boeuf vs Tomahawk */}
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <Flame className="h-5 w-5" />
                  <h4 className="font-serif text-base text-stone-100">Why Côte de Boeuf Beats The Tomahawk</h4>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {feast.whyBoneInNotTomahawk}
                </p>
                <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-3 text-xs text-stone-300 space-y-1">
                  <div className="text-red-400 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4" />
                    <span>The Tomahawk Transit Trap</span>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    The 12-inch protruding bone is brittle and sharp. In shipping, courier vibration causes bone punctures in vacuum pouches 40% of the time. French-trimmed Côte de Boeuf has zero puncture risks.
                  </p>
                </div>
              </div>

              {/* Ayrshire Steam-Dry & Duck-Fat Technique */}
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <Sparkles className="h-5 w-5" />
                  <h4 className="font-serif text-base text-stone-100">Ayrshire Spuds: Steam-Dry & Duck-Fat</h4>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {feast.logisticalBreakthroughs.ayrshireTechnique}
                </p>
                <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-3 text-xs text-stone-300 space-y-1">
                  <div className="text-amber-400 font-bold flex items-center gap-1.5">
                    <Thermometer className="h-4 w-4" />
                    <span>Anti-Oxidation Shield</span>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    High-smoke-point duck fat coats every starch cell, preventing potatoes from oxidizing or turning gray during the 24-hour courier journey.
                  </p>
                </div>
              </div>

              {/* Courgette Water Warning & Raw Turning */}
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                  <h4 className="font-serif text-base text-stone-100">Courgette Warning: Why We Turn Raw</h4>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {feast.logisticalBreakthroughs.courgetteWarning}
                </p>
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-3 text-xs text-stone-300 space-y-1">
                  <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Pristine 7-Sided Chateau Barrels</span>
                  </div>
                  <p className="text-[11px] text-stone-400">
                    5-minute rolling boil from raw at home delivers firm, crunchy texture with sharp carved ridges that won't turn into watery puree.
                  </p>
                </div>
              </div>
            </div>

            {/* Back of House 6-Step Packing Protocol */}
            <div className="rounded-2xl border border-amber-500/30 bg-stone-900/90 p-6 space-y-4">
              <h4 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-amber-400" />
                <span>Chef TKW’s BOH Assembly & Vacuum Protocol</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {feast.packingAssemblySteps.map((step, idx) => (
                  <div key={idx} className="rounded-xl bg-stone-950 p-3 border border-stone-800 text-xs space-y-1">
                    <span className="font-mono text-amber-400 text-[10px] font-bold">PHASE 0{idx + 1}</span>
                    <p className="text-stone-300 leading-relaxed text-[11px]">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: WEEKLY BATCH DROP LOGISTICS */}
        {isChefMode && activeInfoTab === 'logistics' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-3">
              <h3 className="font-serif text-xl font-bold text-stone-100">
                Weekly Pre-Order & Batch-Ship Logistics Architecture
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Zero meat sitting in chillers. Every single bone-in Côte de Boeuf is cut fresh to order by our Argyllshire trade butcher once orders close on Monday.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {feast.logisticsTimeline.map((item, idx) => (
                <div key={idx} className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 space-y-3 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-stone-200">{item.day}</span>
                    <span className="font-mono text-[10px] font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <h5 className="font-serif text-sm font-bold text-stone-100">{item.stage}</h5>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed">{item.action}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-blue-500/20 bg-blue-950/20 p-4 text-xs text-stone-300 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-blue-400 shrink-0" />
                <div>
                  <div className="font-bold text-stone-100">Guaranteed Sub-Zero Cold-Chain Transit</div>
                  <div className="text-stone-400 text-[11px]">Woolcool 48h recycled sheep's wool insulation + twin 500g high-density gel packs maintain core meat &lt;4°C.</div>
                </div>
              </div>
              <span className="font-mono text-xs text-blue-300 font-bold bg-blue-900/50 px-3 py-1 rounded-full border border-blue-500/30">
                Overnight Tracked
              </span>
            </div>
          </div>
        )}

        {/* TAB 5: WHAT'S IN THE FRIDAY CRATE */}
        {activeInfoTab === 'unboxing' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-3">
              <h3 className="font-serif text-xl font-bold text-stone-100">
                The Complete 2-Person Luxury Crate Contents (£110.00)
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Everything required for an elite gastropub steakhouse experience in your own dining room.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <div className="font-serif text-base font-bold text-amber-400 flex items-center gap-2">
                  <Flame className="h-4 w-4" />
                  <span>The Centrepiece Cut & Reduction Jus</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>1 × 2-Inch Bone-In Côte de Boeuf (850g–1000g):</strong> Submerged 24h in cold-pressed tarragon & peppercorn herb oil, vacuum-sealed with wet herbs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>1 × Frozen Maître d’Hôtel Butter Rosette:</strong> French butter with fresh parsley, lemon zest, and flaky Maldon sea salt.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>1 × 180ml Pouch Concentrated Peppercorn-Whisky Reduction:</strong> Slow-simmered roasted beef bone jus, cracked peppercorns & single malt.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <div className="font-serif text-base font-bold text-amber-400 flex items-center gap-2">
                  <Utensils className="h-4 w-4" />
                  <span>Chef-Engineered Sides, Glazes & Bakery</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-300">
                  {feast.sidesIncluded.map((side, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{side}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2 text-stone-400 italic">
                    <CheckCircle2 className="h-4 w-4 text-stone-600 shrink-0 mt-0.5" />
                    <span>Customer adds at home: 2 tbsp Brandy/Cognac + 2 tbsp Double Cream (Zero alcohol license friction)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

      </div>
      )}
    </div>
  );
};
