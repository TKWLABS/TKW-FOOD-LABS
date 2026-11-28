import React from 'react';
import { ChefHat, MessageSquare, ShieldCheck, Layers, GitBranch, ArrowRight } from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface CateringTopNavProps {
  activeView: 'buyer' | 'chef' | 'capacity' | 'hygiene' | 'architecture';
  onSelectView: (view: 'buyer' | 'chef' | 'capacity' | 'hygiene' | 'architecture') => void;
  pendingChefAlertsCount: number;
}

interface NavItem {
  id: 'buyer' | 'chef' | 'capacity' | 'hygiene' | 'architecture';
  label: string;
  badge?: number;
}

export const CateringTopNav: React.FC<CateringTopNavProps> = ({
  activeView,
  onSelectView,
  pendingChefAlertsCount
}) => {
  const navItems: NavItem[] = [
    { id: 'buyer', label: 'Buyer Order Bot' },
    { id: 'chef', label: 'Chef WhatsApp Line', badge: pendingChefAlertsCount },
    { id: 'capacity', label: 'Capacity Tracker' },
    { id: 'hygiene', label: 'Hygiene & Council Legal' },
    { id: 'architecture', label: 'Make / WhatsApp Blueprint' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-800 bg-stone-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Zone 1: Single text element wordmark */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onSelectView('buyer');
            }}
            className="group flex items-center gap-2.5 text-stone-100 transition-opacity hover:opacity-90"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400">
              <ChefHat className="h-5 w-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-medium tracking-tight text-stone-100 block leading-tight">
                Batch & Hearth
              </span>
              <span className="text-[10px] text-stone-400 block font-mono">
                Micro-Catering Marketplace
              </span>
            </div>
          </a>
        </div>

        {/* Zone 2: 4-6 nav links, single-line */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSelectView(item.id);
                }}
                className={`relative whitespace-nowrap transition-colors py-1 cursor-pointer border-b-2 flex items-center gap-1.5 ${
                  isActive
                    ? 'border-amber-500 text-stone-100 font-semibold'
                    : 'border-transparent text-stone-400 hover:text-stone-200'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action persona switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-stone-800 bg-stone-950 p-1 text-xs">
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('buyer');
              }}
              className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                activeView === 'buyer'
                  ? 'bg-amber-500 text-stone-950 font-semibold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Public Buyer
            </button>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onSelectView('chef');
              }}
              className={`rounded px-3 py-1.5 font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeView === 'chef'
                  ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <span>Chef Line</span>
              {pendingChefAlertsCount > 0 && (
                <span className="h-2 w-2 rounded-full bg-rose-400 animate-pulse" />
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Mobile nav bar row */}
      <div className="flex md:hidden overflow-x-auto border-t border-stone-800 bg-stone-950 px-4 py-2 gap-2 text-xs">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              kitchenAudio.playStepComplete();
              onSelectView(item.id);
            }}
            className={`whitespace-nowrap rounded px-2.5 py-1 transition-colors flex items-center gap-1 ${
              activeView === item.id
                ? 'bg-amber-500 text-stone-950 font-medium'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <span>{item.label}</span>
            {item.badge && item.badge > 0 ? (
              <span className="rounded-full bg-rose-500 px-1 text-[9px] text-white">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </header>
  );
};
