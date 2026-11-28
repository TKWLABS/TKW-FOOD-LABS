import React from 'react';
import { 
  ChefHat, 
  Smartphone, 
  ClipboardList, 
  Wrench, 
  Award, 
  UtensilsCrossed, 
  Package, 
  Sparkles, 
  Globe, 
  Eye, 
  ShoppingBag,
  ExternalLink,
  Building2,
  Compass,
  Download,
  Copy,
  Info
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';
import { downloadDevVaultHtml, copyDevVaultHtml } from '../utils/devVaultExport';

type AppView = 'roadmap' | 'menu' | 'steps' | 'foh' | 'boh' | 'freeze' | 'tools' | 'startup' | 'preorder' | 'website' | 'about' | 'proposal' | 'demographics';

interface ChefNavProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  soldCount: number;
  totalCap: number;
  cashInBank: number;
  isChefMode: boolean;
  onToggleChefMode: () => void;
}

export const ChefNav: React.FC<ChefNavProps> = ({
  activeView,
  onSelectView,
  soldCount,
  totalCap,
  cashInBank,
  isChefMode,
  onToggleChefMode
}) => {
  const [copiedDevHtml, setCopiedDevHtml] = React.useState(false);

  const handleCopyDevHtml = async () => {
    try {
      await copyDevVaultHtml();
      kitchenAudio.playTimerBell();
      setCopiedDevHtml(true);
      setTimeout(() => setCopiedDevHtml(false), 2500);
    } catch {
      // Fallback: trigger download
      void downloadDevVaultHtml();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-800 bg-stone-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand: TKW Gourmet Food Labs */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onSelectView('website');
            }}
            className="group flex items-center gap-2.5 text-stone-100 transition-opacity hover:opacity-90"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full overflow-hidden border-2 border-amber-500/60 bg-stone-950 shrink-0 shadow-md">
              <img
                src="/images/tkw_gourmet_food_labs_logo.png"
                alt="TKW Gourmet Food Labs seal"
                className="h-full w-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.triedFallback) {
                    target.dataset.triedFallback = 'true';
                    target.src = '/images/tkw_gourmet_food_labs_logo_1793716820423.jpg';
                  } else {
                    target.style.display = 'none';
                  }
                }}
              />
            </div>
            <div>
              <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-amber-300 block leading-tight">
                TKW GOURMET FOOD LABS
              </span>
              <span className={`text-[11px] text-stone-300 block ${isChefMode ? 'font-mono text-[10px]' : 'font-sans'}`}>
                {isChefMode ? 'Chef TKW · Master Operating System' : 'Chef TKW · Prime Meats, Chicken, Artisan Soups & Patisserie'}
              </span>
            </div>
          </a>
        </div>

        {/* Navigation Toolbar */}
        {!isChefMode ? (
          /* PUBLIC CUSTOMER NAVBAR: Clean, Customer-Ready Only */
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center rounded-xl border border-stone-800 bg-stone-950 p-1 text-xs font-sans">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('website');
                }}
                className={`rounded-lg px-4 py-2 font-medium transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  activeView === 'website'
                    ? 'bg-amber-500 text-stone-950 font-semibold shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <Globe className="h-4 w-4" />
                <span>Showroom</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('about');
                }}
                className={`rounded-lg px-4 py-2 font-medium transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  activeView === 'about'
                    ? 'bg-amber-500 text-stone-950 font-semibold shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <Info className="h-4 w-4" />
                <span>About</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('preorder');
                }}
                className={`rounded-lg px-4 py-2 font-medium transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  activeView === 'preorder'
                    ? 'bg-amber-500 text-stone-950 font-semibold shadow-sm'
                    : 'text-amber-400 hover:text-amber-200'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>25-Order Validation Poll</span>
              </button>
            </div>
          </div>
        ) : (
          /* CHEF OPERATING NAVBAR: All Internal Management Tabs */
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <div className="flex items-center rounded-lg border border-stone-800 bg-stone-950 p-1 text-xs">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('website');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeView === 'website'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-amber-300 hover:text-amber-100 font-semibold'
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Website</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('about');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeView === 'about'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-stone-300 hover:text-stone-100'
                }`}
              >
                <Info className="h-3.5 w-3.5" />
                <span>About</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('preorder');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeView === 'preorder'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-amber-400 hover:text-amber-200 font-semibold'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Pre-Order</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('boh');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'boh'
                    ? 'bg-emerald-600 text-white font-bold shadow-sm'
                    : 'text-stone-300 hover:text-stone-100'
                }`}
              >
                <ClipboardList className="h-3.5 w-3.5" />
                <span>Kitchen Clipboard</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('steps');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'steps'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span>Steps 1–20</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('startup');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'startup'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-amber-400 hover:text-amber-200'
                }`}
              >
                <Package className="h-3.5 w-3.5" />
                <span>Startup Costs</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('foh');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'foh'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Chilled Drop</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('proposal');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'proposal'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-amber-300 hover:text-white font-semibold'
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span>JV Proposal</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('demographics');
                }}
                className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeView === 'demographics'
                    ? 'bg-emerald-500 text-stone-950 font-bold shadow-sm'
                    : 'text-emerald-300 hover:text-white font-semibold'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Demographics</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('menu');
                }}
                className={`hidden lg:flex rounded px-3 py-1.5 font-medium transition-colors cursor-pointer items-center gap-1.5 ${
                  activeView === 'menu'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <span>Recipes</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('freeze');
                }}
                className={`hidden xl:flex rounded px-3 py-1.5 font-medium transition-colors cursor-pointer items-center gap-1.5 ${
                  activeView === 'freeze'
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <span>Fresh vs Frozen</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView('roadmap');
                }}
                className={`hidden lg:flex rounded px-3 py-1.5 font-medium transition-colors cursor-pointer items-center gap-1.5 ${
                  activeView === 'roadmap'
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                <span>150-Page Blueprint</span>
              </button>
            </div>

            {/* Download Standalone Developer HTML Vault (Blob bypasses cookie-check redirect) */}
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playTimerBell();
                void downloadDevVaultHtml();
              }}
              className="rounded-xl border border-amber-500/40 bg-amber-950/50 hover:bg-amber-900/60 text-amber-300 text-xs font-mono px-3 py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              title="Download real tkw-developer-vault.html cleanly via Blob"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save Dev HTML</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopyDevHtml()}
              className="rounded-xl border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-mono px-3 py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              title="Copy full HTML source to paste directly into another chat"
            >
              <Copy className="h-3.5 w-3.5 text-amber-400" />
              <span>{copiedDevHtml ? 'Copied HTML!' : 'Copy HTML'}</span>
            </button>

            {/* Exit Chef Mode Button */}
            <button
              onClick={() => {
                kitchenAudio.playTimerBell();
                onToggleChefMode();
              }}
              className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 text-xs font-mono px-3 py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              title="Switch back to clean customer website"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Customer View</span>
            </button>
          </div>
        )}

        {/* Live Pass Numbers (Shown in Chef Mode) */}
        {isChefMode && (
          <div className="hidden xl:flex items-center gap-3 text-xs font-mono">
            <div className="rounded border border-stone-800 bg-stone-950 px-3 py-1.5 text-stone-300">
              <span className="text-amber-400 font-bold">{soldCount}/{totalCap}</span> kits
            </div>

            <div className="rounded border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-400 font-bold">
              £{cashInBank.toFixed(2)}
            </div>
          </div>
        )}

      </div>

      {/* Mobile nav bar row */}
      <div className="flex md:hidden border-t border-stone-800 bg-stone-950 px-4 py-2 text-xs justify-center gap-2 overflow-x-auto">
        {!isChefMode ? (
          <>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('website');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap font-bold ${
                activeView === 'website' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300'
              }`}
            >
              Showroom
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('about');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap font-bold ${
                activeView === 'about' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300'
              }`}
            >
              About
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('preorder');
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap font-bold ${
                activeView === 'preorder' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-amber-400'
              }`}
            >
              25-Order Poll
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('website');
              }}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap font-bold ${
                activeView === 'website' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-amber-300'
              }`}
            >
              Website
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('about');
              }}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap font-bold ${
                activeView === 'about' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-300'
              }`}
            >
              About
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('preorder');
              }}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap font-bold ${
                activeView === 'preorder' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-amber-400'
              }`}
            >
              Pre-Order
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('proposal');
              }}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap font-bold ${
                activeView === 'proposal' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-amber-300'
              }`}
            >
              JV Proposal
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('boh');
              }}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap font-bold ${
                activeView === 'boh' ? 'bg-emerald-600 text-white font-bold' : 'text-stone-300'
              }`}
            >
              Clipboard
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('steps');
              }}
              className={`px-2 py-1 rounded transition-colors whitespace-nowrap ${
                activeView === 'steps' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400'
              }`}
            >
              Steps 1–20
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('startup');
              }}
              className={`px-2 py-1 rounded transition-colors whitespace-nowrap font-bold ${
                activeView === 'startup' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-amber-400'
              }`}
            >
              Startup
            </button>
            <button
              type="button"
              onClick={() => {
                kitchenAudio.playTimerBell();
                void downloadDevVaultHtml();
              }}
              className="px-2 py-1 rounded transition-colors whitespace-nowrap bg-amber-950 text-amber-300 border border-amber-500/40 cursor-pointer"
            >
              💾 Save HTML
            </button>
            <button
              type="button"
              onClick={() => void handleCopyDevHtml()}
              className="px-2 py-1 rounded transition-colors whitespace-nowrap bg-stone-900 text-stone-200 border border-stone-700 cursor-pointer"
            >
              {copiedDevHtml ? '✓ Copied' : '📋 Copy HTML'}
            </button>
            <button
              onClick={() => {
                kitchenAudio.playTimerBell();
                onToggleChefMode();
              }}
              className="px-2 py-1 rounded transition-colors whitespace-nowrap bg-emerald-950 text-emerald-300 border border-emerald-500/40"
            >
              👁️ Exit
            </button>
          </>
        )}
      </div>
    </header>
  );
};
