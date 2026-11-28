import React, { useState } from 'react';
import {
  Sparkles,
  Utensils,
  ChevronRight,
  Thermometer,
  Check,
  ThumbsUp,
  ThumbsDown,
  ShieldCheck,
  Award,
  Truck,
  ArrowRight
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface AboutViewProps {
  onNavigateToShowroom: (sectionId?: string) => void;
  onOpenPreOrder: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigateToShowroom,
  onOpenPreOrder
}) => {
  const [supremeVote, setSupremeVote] = useState<'yes' | 'no' | null>(null);
  const [supremeYesCount, setSupremeYesCount] = useState<number>(26);

  const handleVoteYes = () => {
    kitchenAudio.playStepComplete();
    if (supremeVote !== 'yes') {
      setSupremeYesCount((c) => c + 1);
      setSupremeVote('yes');
    }
  };

  const handleVoteNo = () => {
    kitchenAudio.playTimerBell();
    if (supremeVote === 'yes') {
      setSupremeYesCount((c) => Math.max(0, c - 1));
    }
    setSupremeVote('no');
  };

  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen">
      {/* Main Brand Story & Craftsmanship Section */}
      <section className="relative overflow-hidden border-b border-stone-800 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-300 uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>TKW Gourmet Food Labs</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-300">Prime Meats, Chicken, Artisan Soups &amp; Patisserie</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-stone-100 leading-[1.1] text-balance">
              TKW Gourmet Food Labs. <br />
              <span className="text-amber-400 italic">Chef TKW Prime Meats &amp; Fine Dining.</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-3xl font-sans">
              Founded by <strong>Chef TKW (41 Years Commercial Catering Elite)</strong>. From our flagship{' '}
              <strong>£325 Luxury Dinner Party for 6</strong>, 24-hour marinated{' '}
              <strong>Scottish Côte de Boeuf (£110)</strong>, and{' '}
              <strong>French-Trimmed Lamb Racks &amp; Bacon-Wrapped Cannons (£79–£105)</strong> finished with our
              concentrated Rosemary &amp; Redcurrant rich jus and cold butter swirl, to our{' '}
              <strong>£79.50 Supreme Chicken Double Box</strong>,{' '}
              <strong>£79 Tunnel-Boned Roast Showstopper</strong>, slow-simmered French artisan soups, and
              handcrafted patisserie—every dish is meticulously chef-prepped, vacuum-sealed for pristine kitchen
              hygiene, packed in 48-hour Woolcool fleece and shipped nationwide across the UK.
            </p>

            {/* Quick Capability Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('scottish-steak-feast');
                }}
                className="text-left rounded-xl border border-stone-800 hover:border-amber-500/40 bg-stone-900/60 p-3.5 text-stone-300 transition-colors cursor-pointer"
              >
                <span className="text-amber-400 font-bold block text-sm">Prime Steaks &amp; Lamb</span>
                <span className="text-[11px] text-stone-400">Côte de Boeuf &amp; Rack</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('luxury-dinner-party');
                }}
                className="text-left rounded-xl border border-stone-800 hover:border-emerald-500/40 bg-stone-900/60 p-3.5 text-stone-300 transition-colors cursor-pointer"
              >
                <span className="text-emerald-400 font-bold block text-sm">Dinner Party for 6</span>
                <span className="text-[11px] text-stone-400">Plan A (£325 Luxury)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('chicken-collection');
                }}
                className="text-left rounded-xl border border-stone-800 hover:border-rose-500/40 bg-stone-900/60 p-3.5 text-stone-300 transition-colors cursor-pointer"
              >
                <span className="text-rose-400 font-bold block text-sm">Gourmet Chicken</span>
                <span className="text-[11px] text-stone-400">Showstopper &amp; Supreme</span>
              </button>
              <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-3.5 text-stone-300">
                <span className="text-blue-400 font-bold block text-sm">Woolcool 48h</span>
                <span className="text-[11px] text-stone-400">Sub-4°C Cold-Chain</span>
              </div>
            </div>

            {/* Direct Showroom Course Jump Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playTimerBell();
                  onNavigateToShowroom('luxury-dinner-party');
                }}
                className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 font-mono font-bold px-5 py-3 text-xs sm:text-sm transition-all shadow-lg hover:shadow-amber-500/25 flex items-center gap-2 cursor-pointer border border-amber-300 whitespace-nowrap"
              >
                <span>Plan A: Luxury Dinner Party (£325)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('scottish-steak-feast');
                }}
                className="rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-900 hover:bg-stone-800 text-amber-300 font-mono font-medium px-4 py-3 text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Steak (£110) &amp; Lamb (£79)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('chicken-collection');
                }}
                className="rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-900 hover:bg-stone-800 text-stone-200 font-mono font-medium px-4 py-3 text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Utensils className="h-4 w-4" />
                <span>Chicken Feasts</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('soup-collection');
                }}
                className="rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-900 hover:bg-stone-800 text-stone-200 font-mono font-medium px-4 py-3 text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Velvet Soups</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom('cupcake-showroom-strip');
                }}
                className="rounded-xl border border-stone-700 hover:border-rose-400/60 bg-stone-900 hover:bg-stone-800 text-rose-300 font-mono font-medium px-4 py-3 text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Cupcakes</span>
                <ChevronRight className="h-4 w-4 text-rose-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle warm ambient glow */}
        <div className="absolute right-0 top-1/4 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Featured Dish Spotlight — The Supreme Luxury Bundle (£79.50 Double Box) */}
      <section className="py-16 border-b border-stone-800 bg-stone-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-950 to-stone-950 p-6 sm:p-10 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Image Col */}
              <div className="lg:col-span-7 relative group rounded-2xl overflow-hidden shadow-2xl border border-stone-800">
                <img
                  src="/images/supreme_chicken_vacuum_sealed_1793030952412.jpg"
                  alt="The Supreme Luxury Bundle (£79.50 Double Box) - Bone-In Vacuum-Sealed"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedFallback) {
                      target.dataset.triedFallback = 'true';
                      target.src = '/src/assets/images/supreme_chicken_vacuum_sealed_1793030952412.jpg';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-mono text-amber-300 bg-black/75 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-amber-500/30">
                  <Thermometer className="h-3.5 w-3.5 text-cyan-300" />
                  <span>£79.50 Double Box · Blast-Frozen (-18°C) · Zero Shipping Risk</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-200">
                  <span className="bg-black/75 backdrop-blur-sm px-3 py-1 rounded">
                    4 Luxury Filled Cupcakes Included Inside
                  </span>
                  <span className="bg-black/75 backdrop-blur-sm px-3 py-1 rounded text-cyan-300 font-bold">
                    Thaw Overnight &amp; Roast (24 Mins)
                  </span>
                </div>
              </div>

              {/* Text Specs Col */}
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-400">
                    <span>Chef TKW Signature Chicken Bundle</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span className="text-cyan-300">Blast-Frozen (-18°C)</span>
                    <span aria-hidden="true" className="text-stone-600">·</span>
                    <span className="text-amber-300">£79.50 Double Box</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 leading-tight text-balance">
                    The Supreme Luxury Bundle (£79.50)
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
                    Two premium, <strong>bone-in, skin-on chicken supremes</strong>, brined for 12 hours to lock in
                    natural moisture, stuffed with wild mushroom duxelles, wrapped in pancetta, vacuum-sealed and
                    immediately <strong>blast-frozen to -18°C</strong> to guarantee 100% kitchen food safety and
                    completely eliminate shipping risk. Paired with hand-turned veg, glazed new potatoes, rich red wine
                    reduction, and 4 luxury filled cupcakes.
                  </p>
                </div>

                {/* Inside the Box Breakdown */}
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2.5">
                  <span className="text-[11px] font-mono uppercase text-amber-400 font-bold block">
                    What Comes In The £79.50 Double Box Unboxing:
                  </span>
                  <ul className="space-y-1.5 text-xs text-stone-300">
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>2 × 320g Bone-in Skin-on Pancetta-Wrapped Chicken Supremes</strong> (Wild mushroom
                        duxelles, vacuum-sealed &amp; blast-frozen at -18°C for zero transit risk)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>1 × 180ml Glass Pot</strong> of Rich Red Wine &amp; Rosemary Reduction Jus
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>1 × 500g Vacuum Pouch</strong> Glazed Baby New Potatoes &amp; Hand-Turned Heritage
                        Carrots
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>1 × Separate Presentation Box of 4 Luxury Filled Cupcakes</strong> (Lava Ganache,
                        Salted Caramel, Lemon, Raspberry)
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Showroom Interactive Vote */}
                <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-stone-300 font-bold">Would You Order The Supreme Bundle?</span>
                    <span className="text-amber-400 font-mono text-[11px] tabular-nums">
                      {supremeYesCount} YES Pledges
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleVoteYes}
                      className={`rounded-xl py-2.5 px-3 font-mono font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        supremeVote === 'yes'
                          ? 'bg-emerald-500 text-stone-950 font-bold ring-2 ring-emerald-300 shadow-md'
                          : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      <span>{supremeVote === 'yes' ? 'YES (Voted!)' : 'YES, I Would!'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleVoteNo}
                      className={`rounded-xl py-2.5 px-3 font-mono text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        supremeVote === 'no'
                          ? 'bg-stone-800 text-stone-200 ring-2 ring-stone-600'
                          : 'bg-stone-900 hover:bg-stone-800 text-stone-400 border border-stone-700'
                      }`}
                    >
                      <ThumbsDown className="h-3.5 w-3.5" />
                      <span>Pass / No</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Standards & Provenance */}
      <section className="py-14 bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6 space-y-2">
              <Award className="h-5 w-5 text-amber-400" />
              <h3 className="font-serif text-xl text-stone-100 font-semibold">41 Years Commercial Elite</h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Forged across Scottish highland estates including Drimsynsie in Lochgoilhead, Argyll—bringing
                classical French reduction work and honest single-farm British butchery straight to home ovens.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6 space-y-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <h3 className="font-serif text-xl text-stone-100 font-semibold">Vacuum-Sealed &amp; Blast-Frozen</h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Every poultry feast is brined, cryovac sealed, and immediately blast-frozen to -18°C, locking in
                natural moisture and delivering spotless kitchen hygiene across UK doorstep delivery.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6 space-y-2">
              <Truck className="h-5 w-5 text-blue-400" />
              <h3 className="font-serif text-xl text-stone-100 font-semibold">48-Hour Woolcool Cold-Chain</h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Hand-packed in sustainable British sheep&apos;s wool thermal insulation with high-capacity ice gel
                packs so every steak, lamb rack, soup pouch, and patisserie box arrives crisp below 4°C.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-800 bg-stone-900/40 p-6">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-stone-100">Ready to browse the full menu?</h3>
              <p className="text-xs sm:text-sm text-stone-400">
                Explore the visual Showroom or place a pre-order pledge in our small-batch validation poll.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onNavigateToShowroom();
                }}
                className="rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-mono font-bold px-5 py-2.5 text-xs sm:text-sm transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Open Showroom</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onOpenPreOrder();
                }}
                className="rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-950 text-amber-300 font-mono font-medium px-5 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                25-Order Validation Poll
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
