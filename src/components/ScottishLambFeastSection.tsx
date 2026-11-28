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
  Droplets, 
  ArrowRight, 
  AlertTriangle,
  Layers,
  Utensils,
  MapPin,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
  ThumbsUp
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';
import { SCOTTISH_LAMB_FEAST_DATA, ScottishLambCutOption } from '../data/labCatalogData';
import type { CustomerVoteChoice } from '../services/demandVoteService';

interface ScottishLambFeastSectionProps {
  onPreOrder: (title: string, price: number) => void;
  wouldBuyCount?: number;
  userVote?: CustomerVoteChoice;
  onVoteWouldBuy?: () => void;
}

export const ScottishLambFeastSection: React.FC<ScottishLambFeastSectionProps> = ({
  onPreOrder,
  wouldBuyCount = 0,
  userVote = null,
  onVoteWouldBuy
}) => {
  const feast = SCOTTISH_LAMB_FEAST_DATA;
  const [selectedCutId, setSelectedCutId] = useState<string>('herb-crusted-half-rack');
  const [activeInfoTab, setActiveInfoTab] = useState<'finish' | 'philosophy' | 'sides' | 'unboxing'>('finish');
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const [isPreOrderToast, setIsPreOrderToast] = useState<boolean>(false);
  const [showFullDetails, setShowFullDetails] = useState<boolean>(false);

  const selectedCut = feast.options.find(opt => opt.id === selectedCutId) || feast.options[0];

  const handleOrder = () => {
    kitchenAudio.playTimerBell();
    onPreOrder(`${feast.title} (${selectedCut.name})`, selectedCut.priceGbp);
    setIsPreOrderToast(true);
    setTimeout(() => setIsPreOrderToast(false), 3000);
  };

  const selectCut = (id: string) => {
    kitchenAudio.playStepComplete();
    setSelectedCutId(id);
    setActiveStepTab(1);
  };

  return (
    <div className="rounded-3xl border border-stone-800 overflow-hidden bg-stone-950 text-stone-100 shadow-2xl">
      {/* Compact 2-Column Editorial Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Clean Unobstructed Lamb Photography Left */}
        <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-stone-900">
          <img
            src={feast.backdropImage}
            alt="Scottish Lamb Showpiece: Herb-Crusted Half Rack and Bacon-Wrapped Stuffed Cannon with Duck-Fat Spuds and Turned Veg"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/supreme_chicken_vacuum_sealed_1793030952412.jpg';
            }}
          />
          <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-stone-950/80 to-transparent" />
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-stone-950 to-transparent" />
        </div>

        {/* Curated Lamb Selector & CTA Right */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-400">
              <span>Scottish Highlands &amp; Argyll</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-300">Herb Rack &amp; Stuffed Bacon Cannon</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-400">{selectedCut.serves}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-50 tracking-tight leading-tight text-balance">
              {feast.title}
            </h2>

            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              {selectedCut.cutDescription} Finished with duck-fat Ayrshire spuds, chateau veg, honey-mustard glaze, rosemary &amp; redcurrant jus, and cold butter swirl.
            </p>
          </div>

          {/* Clean Cut Option Selector */}
          <div className="space-y-4 pt-2 border-t border-stone-800/80">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {feast.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => selectCut(option.id)}
                  className={`rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer border ${
                    selectedCutId === option.id
                      ? 'border-emerald-400 bg-emerald-950/40 text-stone-50'
                      : 'border-stone-800 bg-stone-900/60 text-stone-300 hover:border-stone-700'
                  }`}
                >
                  <div className="text-xs font-semibold truncate">{option.name}</div>
                  <div className="font-serif text-base font-bold text-emerald-400 tabular-nums mt-0.5">
                    £{option.priceGbp.toFixed(2)}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleOrder}
                className="flex-1 py-3 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Pre-Book {selectedCut.name} (£{selectedCut.priceGbp.toFixed(0)})</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setShowFullDetails((prev) => !prev);
                }}
                className="py-3 px-4 rounded-xl border border-stone-700 hover:border-emerald-400/60 bg-stone-900 hover:bg-stone-800 text-stone-200 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{showFullDetails ? 'Hide Cut Guide' : 'Cooking Guide & Unboxing'}</span>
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
                <span>Added &ldquo;{selectedCut.name}&rdquo; (£{selectedCut.priceGbp.toFixed(2)}) to your Friday pre-order crate.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Full Guide & Unboxing Tabs */}
      {showFullDetails && (
      <div className="p-6 sm:p-10 space-y-8 bg-stone-950 border-t border-stone-800">

        {/* Navigation Tabs for Deep Dives */}
        <div className="flex flex-wrap gap-2 border-b border-stone-800 pb-4 text-xs">
          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('finish');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'finish'
                ? 'bg-emerald-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <ChefHat className="h-4 w-4" />
            <span>Interactive Cooking Guide: {selectedCut.name}</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('philosophy');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'philosophy'
                ? 'bg-emerald-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <HeartHandshake className="h-4 w-4" />
            <span>🥩 The Bone-In vs Cannon Philosophy</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('sides');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'sides'
                ? 'bg-emerald-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>🥔 Signature Sides & Squeezy Glaze</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveInfoTab('unboxing');
            }}
            className={`px-4 py-2 rounded-xl font-semibold cursor-pointer transition-colors flex items-center gap-2 ${
              activeInfoTab === 'unboxing'
                ? 'bg-emerald-500 text-stone-950 font-bold shadow-md'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
            }`}
          >
            <Utensils className="h-4 w-4" />
            <span>What's In The Friday Crate</span>
          </button>
        </div>

        {/* TAB 1: INTERACTIVE STEP-BY-STEP FINISH GUIDE */}
        {activeInfoTab === 'finish' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-xl font-serif font-bold text-stone-100 flex items-center gap-2">
                  <span>How You Finish: {selectedCut.name}</span>
                </h4>
                <p className="text-xs text-stone-400 mt-1">
                  {selectedCut.chefTechnique}
                </p>
              </div>

              {/* Step indicator pills */}
              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                {selectedCut.homeSteps.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setActiveStepTab(idx + 1);
                    }}
                    className={`h-8 w-8 rounded-full font-mono text-xs font-bold transition-all ${
                      activeStepTab === idx + 1
                        ? 'bg-emerald-500 text-stone-950 ring-2 ring-emerald-400'
                        : 'bg-stone-900 text-stone-400 border border-stone-800 hover:text-stone-200'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Step Showcase Card */}
            {(() => {
              const currentInstruction = selectedCut.homeSteps[activeStepTab - 1] || selectedCut.homeSteps[0];
              return (
                <div className="rounded-2xl border-2 border-emerald-500/40 bg-stone-900/80 p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="h-8 w-8 rounded-full bg-emerald-500 text-stone-950 font-bold font-mono text-sm flex items-center justify-center">
                        {activeStepTab}
                      </span>
                      <h5 className="font-serif text-lg font-bold text-stone-100">
                        Step 0{activeStepTab} of 0{selectedCut.homeSteps.length}
                      </h5>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-500/30">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{activeStepTab === 1 ? 'Start Spuds (25m)' : activeStepTab === 2 ? 'Pan Sear (4m)' : activeStepTab === 3 ? 'Roast / Crust (14m)' : 'Finish & Carve'}</span>
                    </div>
                  </div>

                  <p className="text-base text-stone-200 leading-relaxed font-sans">
                    {currentInstruction}
                  </p>

                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
                      <Award className="h-4 w-4" />
                      <span>Chef TKW’s Lamb Protocol:</span>
                    </div>
                    <p className="text-xs text-stone-300 italic leading-relaxed">
                      "{selectedCut.crustOrWrap}"
                    </p>
                  </div>

                  {/* Navigation within steps */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      disabled={activeStepTab === 1}
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setActiveStepTab((p) => Math.max(1, p - 1));
                      }}
                      className="px-3 py-1.5 rounded-lg border border-stone-800 text-xs text-stone-400 hover:text-stone-200 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      ← Previous Step
                    </button>

                    <button
                      disabled={activeStepTab === selectedCut.homeSteps.length}
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setActiveStepTab((p) => Math.min(selectedCut.homeSteps.length, p + 1));
                      }}
                      className="px-4 py-1.5 rounded-lg bg-emerald-500 text-stone-950 text-xs font-bold hover:bg-emerald-400 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Visual Step Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
              {selectedCut.homeSteps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveStepTab(idx + 1);
                  }}
                  className={`rounded-xl p-3 border cursor-pointer transition-all ${
                    activeStepTab === idx + 1
                      ? 'border-emerald-400 bg-emerald-950/30 ring-1 ring-emerald-400/50'
                      : 'border-stone-800 bg-stone-900/40 hover:border-stone-700'
                  }`}
                >
                  <div className="font-mono text-[10px] text-emerald-400 font-bold mb-1">
                    PHASE 0{idx + 1}
                  </div>
                  <div className="font-serif text-xs font-bold text-stone-200 line-clamp-2">
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: THE BONE-IN VS BONELESS CANNON PHILOSOPHY */}
        {activeInfoTab === 'philosophy' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-emerald-400 font-bold">
                <ChefHat className="h-4 w-4" />
                <span>Chef TKW’s Solution to the Lamb Dilemma</span>
              </div>
              <h4 className="font-serif text-2xl font-bold text-stone-100 mt-1">
                Why We Offer Both French-Trimmed Racks AND Bacon-Wrapped Cannons
              </h4>
              <p className="text-xs text-stone-300 mt-1 leading-relaxed">
                {feast.whyTwoCutsPhilosophy}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Rack Side */}
              <div className="rounded-2xl border-2 border-amber-500/30 bg-stone-900/80 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-serif text-lg font-bold text-amber-400">
                    🦴 The French-Trimmed Half Rack
                  </h5>
                  <span className="font-mono text-[10px] bg-amber-950/80 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 font-bold">
                    For Bone-In Purists
                  </span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Classic French bistro elegance. The bones conduct heat into the heart of the eye, keeping the meat incredibly juicy. Chewing the caramelised meat between the ribs is one of gastronomy's greatest pleasures.
                </p>
                <div className="rounded-xl bg-stone-950 p-3.5 border border-amber-500/20 text-xs text-stone-300 space-y-1">
                  <span className="font-mono text-amber-400 font-bold block text-[11px]">The Herb Crush Method:</span>
                  <p className="text-[11px] text-stone-400">
                    You sear the lamb naked on the fat cap first. Only once the crust is caramelized do you paint on Dijon and press the herb crumb firmly. This ensures the crumbs stay crispy and never burn in the pan.
                  </p>
                </div>
              </div>

              {/* Cannon Side */}
              <div className="rounded-2xl border-2 border-emerald-500/30 bg-stone-900/80 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h5 className="font-serif text-lg font-bold text-emerald-400">
                    ✨ The Bacon-Wrapped Stuffed Cannon
                  </h5>
                  <span className="font-mono text-[10px] bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
                    100% Boneless Zero-Waste
                  </span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Many guests love the flavor of lamb but hate cutting around bone handles or navigating gristle. The cannon is the pure prime loin eye—butterflied, stuffed with savory farce, and wrapped in streaky bacon.
                </p>
                <div className="rounded-xl bg-stone-950 p-3.5 border border-emerald-500/20 text-xs text-stone-300 space-y-1">
                  <span className="font-mono text-emerald-400 font-bold block text-[11px]">The Streaky Bacon Jacket:</span>
                  <p className="text-[11px] text-stone-400">
                    Lean lamb loin can dry out easily if overcooked. The tightly wrapped streaky bacon self-bastes the meat in smoky rendered pork fat during the oven roast, keeping the core blushing pink and ultra-tender.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SIGNATURE SIDES & SQUEEZY GLAZE */}
        {activeInfoTab === 'sides' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-3">
              <h4 className="font-serif text-xl font-bold text-stone-100">
                The Signature 3-Course Side Accompaniments
              </h4>
              <p className="text-xs text-stone-400 mt-1">
                Every lamb feast arrives with Chef TKW's full spread of chef-prepped sides so your guests experience Michelin-grade dining with zero chopping.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold block">01 · Duck-Fat Ayrshire Spuds</span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Par-boiled and rigorously steam-dried to evaporate all surface water, then basted in high-temp duck fat with rosemary sea salt. Ready to roast straight onto the baking tray for 25 minutes of shatter-crisp edges.
                </p>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold block">02 · Raw Chateau Turned Veg</span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Heritage carrots and courgettes hand-turned into 7-sided chateau barrels. Shipped 100% raw so courgette cells never rupture or bleed moisture into the vacuum pouch. A 5-minute boil at home delivers pristine crunch.
                </p>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <span className="text-xs font-mono uppercase text-amber-300 font-bold block">03 · Squeezy Honey-Mustard Glaze</span>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Standalone 80ml chef pouch. Drain hot boiled veg, return to dry pot off-heat, squirt the glaze, and execute a vigorous chef pot-shake. Residual heat instantly emulsifies the mustard and honey into a mirror-like golden sheen.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: WHAT'S IN THE CRATE */}
        {activeInfoTab === 'unboxing' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-3">
              <h4 className="font-serif text-xl font-bold text-stone-100">
                Inside Your Chilled Friday Lamb Crate (£{selectedCut.priceGbp.toFixed(2)})
              </h4>
              <p className="text-xs text-stone-400 mt-1">
                Arrives packed in 48-hour thermal Woolcool fleece with dual Sub-Zero gel packs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <div className="font-serif text-base font-bold text-emerald-400 flex items-center gap-2">
                  <Flame className="h-4 w-4" />
                  <span>The Prime Lamb Selection</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>{selectedCut.name}:</strong> {selectedCut.prepDetails}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>1 × 180ml Pouch Concentrated Rosemary & Redcurrant Rich Reduction Jus:</strong> Simmered with Scottish heather aromatics, tart redcurrant & woody rosemary. Deglaze searing pan with red wine, then whisk in 2 cold butter quenelles off heat for a mirror gloss finish.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 space-y-3">
                <div className="font-serif text-base font-bold text-emerald-400 flex items-center gap-2">
                  <Utensils className="h-4 w-4" />
                  <span>Chef-Engineered Sides & Bakery</span>
                </div>
                <ul className="space-y-2 text-xs text-stone-300">
                  {feast.sharedSides.map((side, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{side}</span>
                    </li>
                  ))}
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
