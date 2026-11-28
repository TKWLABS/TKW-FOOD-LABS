import React from 'react';
import { Sparkles, ArrowRight, Clock, ShieldAlert, Scale, Network } from 'lucide-react';

interface HeroHeaderProps {
  onSelectTab: (tabId: string) => void;
}

export const HeroHeader: React.FC<HeroHeaderProps> = ({ onSelectTab }) => {
  return (
    <section className="relative border-b border-stone-800 bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 pb-12 pt-8 sm:pb-16 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-7">
            {/* Clean unboxed metadata kicker */}
            <div className="flex items-center gap-2 text-xs text-amber-400/90 font-medium tracking-wide uppercase">
              <span>Culinary Product Strategy</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span>Home Cook Ergonomics</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span>Beyond Text Chat</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-stone-100 text-balance leading-tight">
              What home cooks actually need when recipes are not enough.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
              Chatbots can give you a recipe list, but they can’t coordinate 3 hot dishes to finish at T-0, rescue curdled sauces when seconds count, or scale cake pans without burning the crust. Explore the 6 high-impact software categories waiting to be built for kitchens.
            </p>

            {/* Quick interactive jump buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectTab('conductor')}
                className="inline-flex items-center gap-2 rounded bg-amber-500 px-4 py-2.5 text-xs font-semibold text-stone-950 shadow-sm transition-all hover:bg-amber-400 hover:shadow"
              >
                <Clock className="h-4 w-4" />
                <span>Test Course Conductor</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                onClick={() => onSelectTab('doctor')}
                className="inline-flex items-center gap-2 rounded border border-stone-700 bg-stone-800/80 px-4 py-2.5 text-xs font-semibold text-stone-200 transition-colors hover:bg-stone-700 hover:text-white"
              >
                <ShieldAlert className="h-4 w-4 text-rose-400" />
                <span>Flavor Emergency Doctor</span>
              </button>

              <button
                onClick={() => onSelectTab('scaler')}
                className="inline-flex items-center gap-2 rounded border border-stone-700 bg-stone-800/80 px-4 py-2.5 text-xs font-semibold text-stone-200 transition-colors hover:bg-stone-700 hover:text-white"
              >
                <Scale className="h-4 w-4 text-emerald-400" />
                <span>Baker’s Pan Scaler</span>
              </button>
            </div>

            {/* Clean metric proof / design insight */}
            <div className="mt-8 pt-6 border-t border-stone-800/80 grid grid-cols-3 gap-4 text-xs text-stone-400">
              <div>
                <span className="font-mono text-stone-200 font-semibold block text-sm">T-Minus Sync</span>
                <span>Coordinates oven & stove to hit table hot</span>
              </div>
              <div>
                <span className="font-mono text-stone-200 font-semibold block text-sm">Chemical Triage</span>
                <span>Fixes broken emulsions & oversalted pots</span>
              </div>
              <div>
                <span className="font-mono text-stone-200 font-semibold block text-sm">Baker’s Area Math</span>
                <span>$A = \pi r^2$ vs $w \times l$ exact volume scale</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden border border-stone-800 bg-stone-950 shadow-2xl">
              <div className="aspect-[16/10] w-full bg-stone-900 relative">
                <img
                  src="/images/culinary_mise_table_1791378089588.jpg"
                  alt="Artisanal kitchen mise en place prep counter with fresh herbs, copper cookware, sea salt, and chef knife"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedFallback) {
                      target.dataset.triedFallback = 'true';
                      target.src = '/src/assets/images/culinary_mise_table_1791378089588.jpg';
                    } else {
                      target.style.display = 'none';
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
                
                {/* Overlay card */}
                <div className="absolute bottom-4 left-4 right-4 rounded border border-stone-700/60 bg-stone-900/90 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-amber-400">The Modern Kitchen Problem</span>
                    <span className="font-mono text-stone-400">Beyond Text Prompts</span>
                  </div>
                  <p className="mt-1 text-xs text-stone-300 leading-snug">
                    Real kitchen failure points happen during live heat execution: timing synchronization, physical flavor chemistry, and baking geometry.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
