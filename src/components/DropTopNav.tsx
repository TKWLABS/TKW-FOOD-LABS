import React from 'react';
import { Soup, Truck, ShoppingBag, FileSpreadsheet, GitBranch, ShieldCheck } from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface DropTopNavProps {
  activeTab: 'catalog' | 'production' | 'dhl' | 'architecture';
  onSelectTab: (tab: 'catalog' | 'production' | 'dhl' | 'architecture') => void;
  remainingKits: number;
  totalKits: number;
  onOpenQuickCheckout: () => void;
}

export const DropTopNav: React.FC<DropTopNavProps> = ({
  activeTab,
  onSelectTab,
  remainingKits,
  totalKits,
  onOpenQuickCheckout
}) => {
  const navLinks = [
    { id: 'catalog', label: "This Week's Drop" },
    { id: 'production', label: 'Zero-Waste Batch Sheet' },
    { id: 'dhl', label: 'DHL Next-Day & Tracking' },
    { id: 'architecture', label: 'Drop Automation Flow' },
  ] as const;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-800 bg-stone-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Zone 1: Wordmark */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('catalog');
            }}
            className="group flex items-center gap-2.5 text-stone-100 transition-opacity hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400">
              <Soup className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-medium tracking-tight text-stone-100 block leading-tight">
                The Soup & Hearth Drop
              </span>
              <span className="text-[10px] text-stone-400 block font-mono">
                UK-Wide Pre-Order Meal Kits · Zero Food Waste
              </span>
            </div>
          </a>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectTab(link.id);
                }}
                className={`whitespace-nowrap transition-colors py-1 cursor-pointer border-b-2 ${
                  isActive
                    ? 'border-amber-500 text-stone-100 font-semibold'
                    : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Live Scarcity Counter & PayPal 1-Click Trigger */}
        <div className="flex items-center gap-3">
          {/* Scarcity Counter Badge */}
          <div className="hidden sm:flex items-center gap-2 rounded-lg border border-stone-800 bg-stone-950 px-3 py-1.5 text-xs">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-stone-300">
              Only <strong className="font-mono text-amber-400">{remainingKits}</strong> of {totalKits} kits left
            </span>
          </div>

          <button
            onClick={() => {
              kitchenAudio.playActionNotice();
              onOpenQuickCheckout();
            }}
            className="flex items-center gap-2 rounded-lg bg-[#0070ba] hover:bg-[#005ea6] px-3.5 py-2 text-xs font-semibold text-white transition-colors shadow-sm cursor-pointer whitespace-nowrap"
          >
            <span>1-Click PayPal Pre-Book</span>
          </button>
        </div>

      </div>

      {/* Mobile nav bar row */}
      <div className="flex md:hidden overflow-x-auto border-t border-stone-800 bg-stone-950 px-4 py-2 gap-2 text-xs">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              kitchenAudio.playStepComplete();
              onSelectTab(link.id);
            }}
            className={`whitespace-nowrap rounded px-2.5 py-1 transition-colors ${
              activeTab === link.id
                ? 'bg-amber-500 text-stone-950 font-medium'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </header>
  );
};
