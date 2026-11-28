import React, { useState } from 'react';
import { 
  CORE_SOUPS, 
  CHICKEN_FEAST_KITS, 
  GLAZE_LAB_FORMULAS, 
  SAVOURY_LOG_PRODUCT, 
  CUPCAKE_TIERS,
  FOUNDER_MANIFESTO,
  CoreSoupItem,
  ChickenFeastKit
} from '../data/labCatalogData';
import { SIGNATURE_CUPCAKES } from './WebsiteShowroom';
import { DredgeFormulator } from './DredgeFormulator';
import { CareHomeJVProposal } from './CareHomeJVProposal';
import { LocalAreaInsights } from './LocalAreaInsights';
import { LuxuryDinnerPartySection } from './LuxuryDinnerPartySection';
import { ScottishSteakFeastSection } from './ScottishSteakFeastSection';
import { ScottishLambFeastSection } from './ScottishLambFeastSection';
import { HighlandLambCollection } from './HighlandLambCollection';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Flame, 
  Sparkles, 
  Package, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  Truck, 
  Thermometer, 
  Scale, 
  Award, 
  ArrowRight,
  Eye,
  Info,
  Droplets,
  Heart,
  FileText,
  Sliders,
  ShieldCheck,
  Building2,
  Compass,
  Crown
} from 'lucide-react';

interface GourmetLabCatalogProps {
  onPreOrderProduct: (title: string, price: number) => void;
}

export const GourmetLabCatalog: React.FC<GourmetLabCatalogProps> = ({
  onPreOrderProduct
}) => {
  const [activeLabTab, setActiveLabTab] = useState<'soups' | 'chicken' | 'party' | 'steak' | 'lamb' | 'dredge' | 'glazes' | 'savoury' | 'cupcakes' | 'demographics' | 'sop' | 'manifesto' | 'proposal'>('chicken');
  const [selectedSoupSize, setSelectedSoupSize] = useState<'solo' | 'sharing'>('solo');
  const [cartFeedback, setCartFeedback] = useState<string | null>(null);

  const handleAddToCart = (title: string, price: number) => {
    kitchenAudio.playTimerBell();
    onPreOrderProduct(title, price);
    setCartFeedback(`Added "${title}" (£${price.toFixed(2)}) to Friday Dispatch Crate!`);
    setTimeout(() => setCartFeedback(null), 2500);
  };

  return (
    <div className="py-8 bg-stone-950 text-stone-100 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Lab Header & Subtitle */}
        <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <span>The Gourmet Lab Menu Ecosystem</span>
                <span className="text-stone-600">·</span>
                <span>London SE28 · Chef TKW</span>
              </div>
              <h1 className="mt-1 font-serif text-2xl sm:text-4xl font-medium text-stone-100">
                Gourmet Soup Kits & Crunch & Glaze Lab
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
                Every dish is engineered by Chef TKW using thermodynamic science: nutrient-locking blast cooling on -18°C steel Gastronorm trays, 24-hour buttermilk marinades, and interactive molecular finishing pipettes.
              </p>
            </div>

            {/* Quick Delivery Tag */}
            <div className="rounded-xl border border-amber-500/30 bg-stone-950 p-4 text-xs font-mono space-y-1 shrink-0">
              <div className="text-amber-400 font-bold flex items-center gap-1.5">
                <Truck className="h-4 w-4" />
                <span>DHL Cryo-Safe Overnight</span>
              </div>
              <div className="text-stone-400 text-[11px]">Flat-Rate: £5.95 · FREE over £50</div>
              <div className="text-emerald-400 text-[10px]">Strict 20 curated boxes / week</div>
            </div>
          </div>

          {/* Master Lab Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-stone-800 pt-5 text-xs">
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('soups');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'soups'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🍲 Core Soup Line</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('chicken');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'chicken'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🍗 Crunch & Glaze Chicken</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('party');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'party'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-amber-500/40 text-amber-300 hover:text-white'
              }`}
            >
              <Crown className="h-3.5 w-3.5 text-amber-400" />
              <span>👑 Plan A: Dinner Party for 6 (£325)</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('steak');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'steak'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-amber-500/40 text-amber-300 hover:text-white'
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>🥩 Scottish Côte de Boeuf Masterclass (£110.00)</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('lamb');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'lamb'
                  ? 'bg-emerald-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-emerald-500/40 text-emerald-300 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>🐑 Highland Lamb Collection (£79–£105)</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('dredge');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'dredge'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🧪 Dredge Formulator & Scaler</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('glazes');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'glazes'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🍯 The Glaze Laboratory</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('savoury');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'savoury'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🥐 1KG Sausage Log</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('cupcakes');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'cupcakes'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🧁 Fruit Cupcake Lab</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('sop');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'sop'
                  ? 'bg-blue-600 text-white shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>🔬 Blast-Cooling SOP</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('manifesto');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'manifesto'
                  ? 'bg-rose-700 text-white shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-stone-300 hover:text-white'
              }`}
            >
              <span>📜 Chef TKW's Manifesto</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('demographics');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'demographics'
                  ? 'bg-emerald-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-emerald-300 hover:text-white'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-emerald-400" />
              <span>📍 Area Demographics</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveLabTab('proposal');
              }}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeLabTab === 'proposal'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'bg-stone-950 border border-stone-800 text-amber-300 hover:text-white'
              }`}
            >
              <span>🏢 Care Home JV Hub</span>
            </button>
          </div>
        </div>

        {/* Cart Toast Notification */}
        {cartFeedback && (
          <div className="rounded-xl bg-emerald-500/20 border border-emerald-500/40 p-4 text-xs font-semibold text-emerald-300 flex items-center gap-2 animate-bounce">
            <CheckCircle2 className="h-4 w-4" />
            <span>{cartFeedback}</span>
          </div>
        )}

        {/* TAB 1: THE CORE SOUP LINE */}
        {activeLabTab === 'soups' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                  The Core 3 Royal Formulas (500ml Nutrient-Locked Pots)
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-100 mt-1">
                  Gentle Simmer Physics · Never Boiled · Croutons & Molecular Pipette Included
                </h2>
              </div>

              {/* Solo vs Sharing Toggle */}
              <div className="flex items-center gap-2 bg-stone-900 border border-stone-800 p-1 rounded-lg text-xs">
                <button
                  onClick={() => setSelectedSoupSize('solo')}
                  className={`px-3 py-1 rounded transition-colors ${
                    selectedSoupSize === 'solo' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400'
                  }`}
                >
                  Solo Box (£35.50)
                </button>
                <button
                  onClick={() => setSelectedSoupSize('sharing')}
                  className={`px-3 py-1 rounded transition-colors ${
                    selectedSoupSize === 'sharing' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400'
                  }`}
                >
                  2-Person Sharing (£62.00 · Free Shipping)
                </button>
              </div>
            </div>

            {/* Soup Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {CORE_SOUPS.map((soup) => {
                const currentPrice = selectedSoupSize === 'solo' ? soup.soloBoxPrice : soup.sharingBoxPrice;
                return (
                  <div
                    key={soup.id}
                    className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 flex flex-col justify-between shadow-xl space-y-4"
                  >
                    <div>
                      {soup.frenchTitle && (
                        <span className="text-[11px] font-serif italic text-amber-300 block">
                          {soup.frenchTitle}
                        </span>
                      )}
                      <h3 className="font-serif text-xl font-bold text-stone-100 mt-0.5">
                        {soup.name}
                      </h3>
                      <div className="text-[11px] text-amber-400 font-mono mt-1">
                        {soup.historySubtitle}
                      </div>

                      <p className="mt-3 text-xs text-stone-300 leading-relaxed">
                        {soup.historyText}
                      </p>

                      {soup.royalTagline && (
                        <div className="mt-2 text-[10px] font-mono text-amber-200/90 uppercase tracking-widest">
                          {soup.royalTagline}
                        </div>
                      )}

                      {/* What's Inside This Soup Box */}
                      <div className="mt-4 rounded-xl border border-stone-800 bg-stone-950 p-3.5 space-y-2 text-[11px]">
                        <strong className="text-amber-400 block font-mono uppercase text-[10px]">
                          Complete Sensory Equipment Inside:
                        </strong>
                        <div className="text-stone-300">• {soup.volumePots}</div>
                        <div className="text-stone-300">• {soup.croutonsTub}</div>
                        <div className="text-stone-300">• {soup.frozenButterRosette}</div>
                        <div className="text-emerald-400">
                          • <strong>Molecular Dropper:</strong> {soup.molecularPipette.name}
                        </div>
                      </div>

                      {/* Ingredients & Allergens */}
                      <div className="mt-4 pt-3 border-t border-stone-800 text-[10px] text-stone-400 space-y-1">
                        <div>
                          <strong>Ingredients:</strong> {soup.ingredientsText}
                        </div>
                        <div className="text-rose-300 font-mono">
                          <strong>Allergens:</strong> {soup.allergensBold.join(', ')}
                        </div>
                        <div className="text-emerald-400">
                          {soup.dietary}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                      <div className="font-mono text-2xl font-bold text-stone-100">
                        £{currentPrice.toFixed(2)}
                      </div>
                      <button
                        onClick={() => handleAddToCart(`${soup.name} (${selectedSoupSize === 'solo' ? 'Solo' : '2-Person Sharing'})`, currentPrice)}
                        className="rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 transition-colors shadow-md cursor-pointer flex items-center gap-1.5"
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>Pre-Book Box</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: CRUNCH & GLAZE CHICKEN KITS */}
        {activeLabTab === 'chicken' && (
          <div className="space-y-8">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                Phase 2 Expansion Module: The Gourmet Crunch & Glaze Lab
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-100 mt-1">
                24-Hour Buttermilk Brine · High-Shatter Dredge · Both Signature Glazes Included
              </h2>
            </div>

            {/* Quick Launcher Banner to Dredge Formulator */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-stone-900 to-amber-950/20 border border-amber-500/30">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500 text-stone-950 text-[10px] font-bold uppercase tracking-wider">
                    Chef Tool
                  </span>
                  <span className="text-xs font-semibold text-stone-200">
                    Real-Time Dredge Formulator & Batch Scaler
                  </span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Formulate custom starch-to-flour shatter ratios, adjust spice matrices, and calculate precise kitchen batch scales for 1 to 100 portions with live GP margins.
                </p>
              </div>
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveLabTab('dredge');
                }}
                className="shrink-0 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-all shadow cursor-pointer flex items-center gap-1.5"
              >
                <span>Open Dredge Formulator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {CHICKEN_FEAST_KITS.map((kit) => (
                <div
                  key={kit.id}
                  className="rounded-2xl border border-stone-800 bg-stone-900/90 overflow-hidden shadow-xl flex flex-col justify-between hover:border-amber-500/40 transition-colors"
                >
                  <div className="aspect-video w-full bg-stone-900 relative">
                    <img
                      src={kit.image}
                      alt={kit.title}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-0.5 text-[10px] font-bold text-stone-950 uppercase">
                      Kit {kit.kitNumber} · {kit.badge}
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-serif text-xl font-bold text-stone-100">
                          {kit.title}
                        </h3>
                        <div className="text-[11px] font-mono text-amber-400 mt-1 font-semibold flex items-center gap-1.5">
                          <Scale className="h-3.5 w-3.5" />
                          <span>{kit.metric}</span>
                        </div>
                      </div>

                      <p className="text-xs text-stone-300 leading-relaxed">
                        {kit.description}
                      </p>

                      {/* 24-Hour Brine Science Breakdown */}
                      {kit.brineLogic && (
                        <div className="rounded-xl border border-blue-900/40 bg-blue-950/20 p-3 text-[11px] space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase font-bold text-blue-400 flex items-center gap-1">
                              <Droplets className="h-3 w-3" />
                              24-Hour Brine Science
                            </span>
                            <span className="font-mono text-[10px] font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40">
                              {kit.brineLogic.moistureLockPct}
                            </span>
                          </div>
                          <div className="text-stone-300">
                            <strong className="text-stone-200">Formula:</strong> {kit.brineLogic.ingredients}
                          </div>
                          <div className="text-stone-400 text-[10px]">
                            <strong className="text-stone-300">Mechanism:</strong> {kit.brineLogic.phMechanism}
                          </div>
                        </div>
                      )}

                      {/* Dredge Profile Breakdown */}
                      {kit.dredgeProfile && (
                        <div className="rounded-xl border border-amber-900/40 bg-amber-950/20 p-3 text-[11px] space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                              <Sparkles className="h-3 w-3" />
                              {kit.dredgeProfile.name}
                            </span>
                            <button
                              onClick={() => {
                                kitchenAudio.playStepComplete();
                                setActiveLabTab('dredge');
                              }}
                              className="text-[10px] text-amber-400 hover:text-amber-300 font-mono underline cursor-pointer"
                            >
                              Adjust in Formulator ↗
                            </button>
                          </div>
                          <div className="grid grid-cols-2 gap-1 text-[10px] font-mono text-stone-300">
                            <div className="bg-stone-900/70 px-2 py-1 rounded">🌾 {kit.dredgeProfile.flourRatio}</div>
                            <div className="bg-stone-900/70 px-2 py-1 rounded">🌽 {kit.dredgeProfile.cornstarchRatio}</div>
                            {kit.dredgeProfile.bakingPowderRatio && (
                              <div className="bg-stone-900/70 px-2 py-1 rounded col-span-2 text-stone-400">💨 {kit.dredgeProfile.bakingPowderRatio}</div>
                            )}
                          </div>
                          <div className="text-stone-400 text-[10px]">
                            <strong className="text-stone-300">Spices:</strong> {kit.dredgeProfile.spiceMatrix}
                          </div>
                          <div className="text-stone-300 text-[10px] italic">
                            “{kit.dredgeProfile.textureNote}”
                          </div>
                        </div>
                      )}

                      {/* Included Glazes & Sides */}
                      <div className="rounded-xl border border-stone-800 bg-stone-950 p-3.5 space-y-2 text-[11px]">
                        <strong className="text-amber-400 block font-mono text-[10px] uppercase">
                          The Glaze Masterclass (Both Tubs in Every Box):
                        </strong>
                        {kit.glazesIncluded.map((g, i) => (
                          <div key={i} className="text-stone-300 flex items-center gap-1.5">
                            <span className="text-amber-400">🍯</span>
                            <span>{g}</span>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-stone-800 text-stone-400">
                          <strong>Sides:</strong> {kit.sidesIncluded.join(' · ')}
                        </div>
                      </div>

                      {/* Cooking Method */}
                      <div className="text-[11px] text-stone-400 bg-stone-900/50 p-3 rounded-lg border border-stone-800">
                        <strong className="text-stone-200 block mb-1">Desktop Air-Fryer / Pan:</strong>
                        {kit.cookingInstruction.airFry}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                      <div>
                        <div className="font-mono text-2xl font-bold text-stone-100">
                          £{kit.soloPrice.toFixed(2)}
                        </div>
                        <div className="text-[10px] text-stone-400 font-mono">
                          {kit.id === 'tunnel-boned-roast-showstopper'
                            ? 'Whole 1.8kg+ Bird · Feeds 6–8 (Free DHL)'
                            : kit.id === 'original-crispy-chicken-fingers' || kit.id === 'buttermilk-brined-chicken-fingers'
                            ? `Add-On (£45 Min. Basket) · 2-Person Feast: £${kit.sharingPrice.toFixed(2)} (Free DHL)`
                            : kit.id === 'boneless-chicken-fillet' || kit.id === 'ultimate-crunch-dark-meat'
                            ? `Serves 2 · 4-Person Sharing: £${kit.sharingPrice.toFixed(2)} (Free DHL)`
                            : `Solo · 2-Person Sharing: £${kit.sharingPrice.toFixed(2)} (Free DHL)`}
                        </div>
                      </div>

                      <button
                        onClick={() => handleAddToCart(kit.title, kit.soloPrice)}
                        className="rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 transition-colors shadow-md cursor-pointer flex items-center gap-1.5"
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>Pre-Book Kit</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: PLAN A - THE LUXURY DINNER PARTY FOR 6 (£325) */}
        {activeLabTab === 'party' && (
          <LuxuryDinnerPartySection onPreOrder={handleAddToCart} />
        )}

        {/* TAB: THE SCOTTISH CÔTE DE BOEUF MASTERCLASS (£110.00) */}
        {activeLabTab === 'steak' && (
          <ScottishSteakFeastSection isChefMode={true} onPreOrder={handleAddToCart} />
        )}

        {/* TAB: HIGHLAND LAMB COLLECTION (£79.00 - £105.00) */}
        {activeLabTab === 'lamb' && (
          <HighlandLambCollection onPreOrder={handleAddToCart} />
        )}

        {/* TAB: DREDGE FORMULATOR & SCALER */}
        {activeLabTab === 'dredge' && (
          <DredgeFormulator />
        )}

        {/* TAB 3: THE GLAZE LABORATORY */}
        {activeLabTab === 'glazes' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                The Glaze Laboratory: Viscosity & Flavour Optimisation
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-100 mt-1">
                Where Classical Gastropub Alchemy Meets Scientific Precision
              </h2>
              <p className="mt-1 text-xs text-stone-400">
                We don’t force you to compromise at checkout. Every single Chicken Feast Kit arrives complete with BOTH signature, small-batch glaze creations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GLAZE_LAB_FORMULAS.map((glaze) => (
                <div
                  key={glaze.batchNumber}
                  className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <span className="font-mono text-xs text-amber-400 font-bold uppercase">
                      Lab Batch #{glaze.batchNumber}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono">Zero E-Numbers</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-stone-100">
                    {glaze.name}
                  </h3>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    {glaze.profile}
                  </p>

                  <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2 text-xs">
                    <div>
                      <strong className="text-amber-400 text-[11px] font-mono block">The Physical Chemistry:</strong>
                      <span className="text-stone-300 text-[11px] leading-relaxed">{glaze.science}</span>
                    </div>

                    <div className="pt-2 border-t border-stone-800/80">
                      <strong className="text-emerald-400 text-[11px] font-mono block">The Aromatics & Citrus Lock:</strong>
                      <span className="text-stone-300 text-[11px] leading-relaxed">{glaze.aromatics}</span>
                    </div>

                    <div className="pt-2 border-t border-stone-800/80">
                      <strong className="text-stone-200 text-[11px] font-mono block">Chef's Technique:</strong>
                      <span className="text-stone-400 text-[11px] leading-relaxed">{glaze.chefFinish}</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-stone-400">
                    <strong>Ingredients:</strong> {glaze.ingredients.join(', ')}
                  </div>
                </div>
              ))}
            </div>

            {/* The Master Combination Hack Quote */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 text-xs text-stone-200 leading-relaxed font-serif italic">
              “Food is about contrast. When you slice your 250g brined chicken breast into medallions, drizzle the Hot Honey over the hot meat so it melts into the muscle fibers, then use the Garlic-Lime glaze as a high-velocity dip for the crispy crunch crust. It is a textbook restaurant-grade finish right at your keyboard.” — Chef TKW (SE28)
            </div>
          </div>
        )}

        {/* TAB 4: THE SAVOURY LAB (1KG LOG) */}
        {activeLabTab === 'savoury' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                The Savoury Labs Sausage Roll
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-100 mt-1">
                The Foraged Forest & Smoke 1KG Artisan Log
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-amber-400 font-bold">
                    {SAVOURY_LOG_PRODUCT.portions}
                  </span>
                  <span className="font-mono text-2xl font-bold text-stone-100">
                    £{SAVOURY_LOG_PRODUCT.price.toFixed(2)}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-100">
                  {SAVOURY_LOG_PRODUCT.title}
                </h3>

                <p className="text-xs text-stone-300 leading-relaxed">
                  {SAVOURY_LOG_PRODUCT.description}
                </p>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2 text-xs">
                  <strong className="text-amber-400 block font-mono text-[11px]">The Chef Lab Filling:</strong>
                  <p className="text-stone-300 text-[11px] leading-relaxed">{SAVOURY_LOG_PRODUCT.chefFilling}</p>

                  <div className="pt-2 border-t border-stone-800/80">
                    <strong className="text-emerald-400 block font-mono text-[11px]">The Pre-Cut Keyboard Convenience:</strong>
                    <p className="text-stone-300 text-[11px] leading-relaxed">{SAVOURY_LOG_PRODUCT.pastry}</p>
                  </div>

                  <div className="pt-2 border-t border-stone-800/80">
                    <strong className="text-stone-200 block font-mono text-[11px]">Desktop Air-Fryer Swirl:</strong>
                    <p className="text-stone-400 text-[11px] leading-relaxed">{SAVOURY_LOG_PRODUCT.airFryerMagic}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleAddToCart(SAVOURY_LOG_PRODUCT.title, SAVOURY_LOG_PRODUCT.price)}
                  className="rounded-xl bg-amber-500 hover:bg-amber-400 px-6 py-3 text-xs font-bold text-stone-950 transition-colors shadow-md cursor-pointer flex items-center gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Pre-Book 1KG Pre-Cut Log (£{SAVOURY_LOG_PRODUCT.price.toFixed(2)})</span>
                </button>
              </div>

              {/* Add-ons & Loyalty Upgrade */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl border border-stone-800 bg-stone-950 p-5 space-y-3 shadow-lg text-xs">
                  <span className="font-mono text-amber-400 uppercase text-[10px] font-bold block">
                    Upgrade Your Grazing
                  </span>
                  <h4 className="font-serif text-base font-bold text-stone-100">
                    "Share the Wealth" Mini-Roll Tub (+£9.50)
                  </h4>
                  <p className="text-stone-400 text-[11px] leading-relaxed">
                    Tub of 6x bite-sized, hand-scored mini artisan sausage rolls featuring our identical smoked pork and aromatic garden herbs filling.
                  </p>
                  <button
                    onClick={() => handleAddToCart('Mini-Roll Tub (6x)', 9.50)}
                    className="w-full rounded-lg bg-stone-800 hover:bg-stone-700 py-2 text-xs font-semibold text-stone-200 transition-colors cursor-pointer"
                  >
                    + Add to Friday Crate (£9.50)
                  </button>
                </div>

                <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-xs text-amber-200 space-y-2">
                  <span className="font-mono uppercase font-bold text-[10px] block text-amber-400">
                    The "Stock the Fridge" Loyalty Deal
                  </span>
                  <div className="font-semibold text-stone-100">Buy any 3 Feast Boxes &rarr; 4th Box FREE!</div>
                  <p className="text-[11px] text-amber-200/90 leading-relaxed">
                    Automatically packed into your shipment and clears the £50 threshold for Free Overnight DHL delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: THE CUPCAKE LAB */}
        {activeLabTab === 'cupcakes' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                The Sweet Synthesis: Luxury Fruit-Filled Cupcakes
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-100 mt-1">
                Hand-Baked by Chef TKW · Real Fruit Compote Core · Silky Frosting Dome
              </h2>
              <p className="mt-1 text-xs text-stone-400">
                Delivered fresh alongside your frozen soup order. No cheap frostings, no artificial fillers—pure pastry physics.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CUPCAKE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-2xl border border-stone-800 bg-stone-900/90 p-5 flex flex-col justify-between shadow-xl space-y-3"
                >
                  <div>
                    <div className="text-[11px] font-mono text-amber-400 uppercase font-semibold">
                      Box of {tier.packSize}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-100 mt-0.5">
                      {tier.name}
                    </h3>
                    <div className="font-mono text-2xl font-bold text-emerald-400 mt-2">
                      £{tier.price.toFixed(2)}
                    </div>
                    <p className="text-stone-400 text-[11px] mt-1 leading-snug">
                      {tier.target}
                    </p>
                    {tier.freeShippingTrigger && (
                      <span className="inline-block mt-2 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/30">
                        FREE DHL OVERNIGHT
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAddToCart(tier.name, tier.price)}
                    className="w-full rounded-xl bg-amber-500 hover:bg-amber-400 py-2.5 text-xs font-bold text-stone-950 transition-colors shadow-md cursor-pointer"
                  >
                    Add {tier.packSize}-Pack (£{tier.price.toFixed(2)})
                  </button>
                </div>
              ))}
            </div>

            {/* The 5 Signature Flavor Profiles Showcase with Real Photos */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                    The 5 Signature Patisserie Creations
                  </span>
                  <h3 className="font-serif text-lg font-bold text-stone-100 mt-0.5">
                    Real Compotes, Molten Ganache & Artisan Meringue
                  </h3>
                </div>
                <span className="text-xs font-mono text-stone-400 bg-stone-900 border border-stone-800 px-2.5 py-1 rounded">
                  Included in 4 & 6-Packs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
                {SIGNATURE_CUPCAKES.map((c, idx) => (
                  <div key={c.id} className="rounded-xl border border-stone-800/80 bg-stone-900/60 overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-square w-full overflow-hidden bg-stone-950">
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.triedFallback) {
                              target.dataset.triedFallback = 'true';
                              target.src = '/src/assets' + c.image;
                            }
                          }}
                        />
                        <span className={`absolute top-2 left-2 rounded px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase tracking-wider ${c.badgeColor}`}>
                          {c.badge}
                        </span>
                      </div>
                      <div className="p-3 space-y-1.5">
                        <h4 className="font-serif text-sm font-bold text-stone-100 leading-snug">
                          {c.name}
                        </h4>
                        <p className="text-[10px] text-stone-300 leading-relaxed font-sans line-clamp-3">
                          {c.tagline}
                        </p>
                      </div>
                    </div>
                    <div className="p-3 pt-0 text-[9px] font-mono text-stone-400 border-t border-stone-800/60 mt-1">
                      <div><strong className="text-amber-400">Core:</strong> {c.core}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: BLAST-COOLING SOP & CRYO-LOGISTICS */}
        {activeLabTab === 'sop' && (
          <div className="space-y-6">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                Food Safety, EHO Inspection Standards & Nutrient Locking
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-100 mt-1">
                The Thermodynamic Rapid-Cooling SOP (&lt;5°C in 90 Mins)
              </h2>
            </div>

            <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <span className="text-amber-400 font-mono text-xs font-bold block">01. PRE-FROZEN GASTRONORM TRAYS</span>
                  <p className="text-stone-300 text-[11px] leading-relaxed">
                    Twin 5L stainless steel Gastronorm pans are pre-frozen to -18°C. Immediately post-cook, hot soup is split into these chilled pans.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <span className="text-blue-400 font-mono text-xs font-bold block">02. 90-MINUTE CORE DROP</span>
                  <p className="text-stone-300 text-[11px] leading-relaxed">
                    Rapid thermal transfer drops core temperatures from 85°C to under 5°C in under 90 minutes, complying fully with UK Food Safety Regulations.
                  </p>
                </div>

                <div className="rounded-xl border border-stone-800 bg-stone-950 p-4 space-y-2">
                  <span className="text-emerald-400 font-mono text-xs font-bold block">03. ZERO PRESERVATIVES REQUIRED</span>
                  <p className="text-stone-300 text-[11px] leading-relaxed">
                    Halting the heat curve instantly prevents vitamin breakdown and vegetable oxidation without adding artificial E-numbers or stabilizers.
                  </p>
                </div>
              </div>

              {/* Cryo-Box Courier Guarantee */}
              <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-5 text-xs text-stone-200 space-y-2">
                <strong className="text-blue-400 font-mono uppercase text-xs block">
                  Logistics & Cryo-Safe Delivery Guarantee:
                </strong>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  Every order is packed inside specialized thermal-insulated Cryo-Boxes loaded with high-density frozen gel packs. Dispatched via DHL Next-Day Tracked Courier under 5°C. Safe to refrigerate upon arrival for 3 days or keep in home freezer.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: FOUNDER MANIFESTO */}
        {activeLabTab === 'manifesto' && (
          <div className="rounded-2xl border border-stone-800 bg-stone-900/95 p-6 sm:p-10 shadow-2xl space-y-6">
            <div className="border-b border-stone-800 pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-semibold">
                {FOUNDER_MANIFESTO.subheadline}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 mt-1">
                {FOUNDER_MANIFESTO.headline}
              </h2>
              <div className="text-sm font-mono text-amber-400 mt-1">
                "{FOUNDER_MANIFESTO.quote}"
              </div>
            </div>

            <div className="text-xs sm:text-sm text-stone-200 leading-relaxed font-serif whitespace-pre-line space-y-4 max-w-4xl">
              {FOUNDER_MANIFESTO.bodyText}
            </div>

            <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-mono text-stone-400">
              <span>Chef TKW (41 Years Catering Elite)</span>
              <span className="text-amber-400 font-bold">This is the way. 🧬</span>
            </div>
          </div>
        )}

        {/* TAB 8: LOCAL AREA INSIGHTS & PRICING VALIDATION */}
        {activeLabTab === 'demographics' && (
          <LocalAreaInsights
            onOpenCatalog={() => setActiveLabTab('chicken')}
            onSelectAreaForProposal={(area) => setActiveLabTab('proposal')}
          />
        )}

        {/* TAB 9: CARE HOME JOINT VENTURE PROPOSAL */}
        {activeLabTab === 'proposal' && (
          <CareHomeJVProposal onOpenCatalog={() => setActiveLabTab('chicken')} />
        )}

      </div>
    </div>
  );
};
