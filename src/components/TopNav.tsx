import React, { useState } from 'react';
import { Volume2, VolumeX, ChefHat, Play } from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface TopNavProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  onOpenCookMode: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ activeTab, onSelectTab, onOpenCookMode }) => {
  const [soundOn, setSoundOn] = useState(true);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    kitchenAudio.setSoundEnabled(next);
    if (next) {
      kitchenAudio.playStepComplete();
    }
  };

  const navLinks = [
    { id: 'concepts', label: 'What to Build Next' },
    { id: 'conductor', label: 'Course Conductor' },
    { id: 'doctor', label: 'Flavor Rescue' },
    { id: 'scaler', label: 'Baking Pan Scaler' },
    { id: 'matrix', label: 'Flavor Matrix' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-800 bg-stone-900/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand title wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('concepts');
          }}
          className="group flex items-center gap-2.5 text-stone-100 transition-opacity hover:opacity-90"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded border border-amber-500/30 bg-amber-500/10 text-amber-400">
            <ChefHat className="h-4 w-4" />
          </div>
          <span className="font-serif text-xl font-medium tracking-tight text-stone-100">
            Mise en Place
          </span>
        </a>

        {/* Zone 2: Nav links, 1-2 word labels, single-line */}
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

        {/* Zone 3: Primary actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSound}
            title={soundOn ? 'Kitchen audio alerts enabled' : 'Kitchen audio muted'}
            aria-label={soundOn ? 'Mute audio' : 'Unmute audio'}
            className="flex h-9 w-9 items-center justify-center rounded border border-stone-700 bg-stone-800/80 text-stone-300 hover:bg-stone-700 hover:text-stone-100 transition-colors"
          >
            {soundOn ? <Volume2 className="h-4 w-4 text-amber-400" /> : <VolumeX className="h-4 w-4 text-stone-500" />}
          </button>

          <button
            onClick={() => {
              kitchenAudio.playActionNotice();
              onOpenCookMode();
            }}
            className="flex items-center gap-2 rounded bg-amber-500 px-3.5 py-2 text-xs font-semibold text-stone-950 transition-colors hover:bg-amber-400 whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5 fill-stone-950" />
            <span>Cook Mode HUD</span>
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
