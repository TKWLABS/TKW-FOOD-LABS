import React, { useState, useEffect } from 'react';
import { Wrench, Lock, X } from 'lucide-react';
import { ChefNav } from './components/ChefNav';
import { GourmetSoupLabRoadmap } from './components/GourmetSoupLabRoadmap';
import { FrontOfHouseView } from './components/FrontOfHouseView';
import { BackOfHouseClipboard } from './components/BackOfHouseClipboard';
import { PreBookAndFreezePlaybook } from './components/PreBookAndFreezePlaybook';
import { TwoToolSetup } from './components/TwoToolSetup';
import { GourmetLabCatalog } from './components/GourmetLabCatalog';
import { BuffetStepByStepMenu } from './components/BuffetStepByStepMenu';
import { StartupAndProcurementSuite } from './components/StartupAndProcurementSuite';
import { PreOrderMarketValidation } from './components/PreOrderMarketValidation';
import { WebsiteShowroom } from './components/WebsiteShowroom';
import { AboutView } from './components/AboutView';
import { CareHomeJVProposal } from './components/CareHomeJVProposal';
import { LocalAreaInsights } from './components/LocalAreaInsights';
import { MEAL_KIT_DROPS, INITIAL_BOOKINGS } from './data/soupDropData';
import { PreOrderBooking, MealKitDrop } from './types/soupDrop';
import { downloadDevVaultHtml } from './utils/devVaultExport';
import {
  subscribeDemandTallies,
  registerCustomerVote,
  registerLaunchAlert,
  loadLocalUserVotes,
  saveLocalUserVote,
  loadLocalSavedAlerts,
  markLocalAlertSaved,
  DishTally,
  CustomerVoteChoice
} from './services/demandVoteService';

const DEV_PASSCODE_HASH = '1a475d02';
const DEV_DEVICE_KEY = 'tkw_chef_dev_authorized_v1';

const hashPasscode = (value: string): string => {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
};

const isDevPreviewHost = (): boolean => {
  try {
    const host = window.location.hostname.toLowerCase();
    return host === 'localhost' || host === '127.0.0.1' || host.startsWith('ais-dev-');
  } catch {
    return false;
  }
};

export default function App() {
  const [activeView, setActiveView] = useState<'roadmap' | 'menu' | 'steps' | 'foh' | 'boh' | 'freeze' | 'tools' | 'startup' | 'preorder' | 'website' | 'about' | 'proposal' | 'demographics'>('website');
  const [activeDrop, setActiveDrop] = useState<MealKitDrop>(MEAL_KIT_DROPS[0]);
  const [totalCap] = useState<number>(25);
  const [soldCount, setSoldCount] = useState<number>(0);
  const [bookings, setBookings] = useState<PreOrderBooking[]>(INITIAL_BOOKINGS);
  const [demandTallies, setDemandTallies] = useState<Record<string, DishTally>>({});
  const [userVotes, setUserVotes] = useState<Record<string, CustomerVoteChoice>>(() => loadLocalUserVotes());
  const [savedAlerts, setSavedAlerts] = useState<Record<string, boolean>>(() => loadLocalSavedAlerts());
  const [showDevModal, setShowDevModal] = useState<boolean>(false);
  const [devPinInput, setDevPinInput] = useState<string>('');
  const [devPinError, setDevPinError] = useState<string>('');
  const [rememberDevDevice, setRememberDevDevice] = useState<boolean>(true);

  // Default to clean public customer website view unless ?mode=chef or #chef is in URL
  const [isChefMode, setIsChefMode] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash.replace('#', '').toLowerCase();
      return params.get('mode') === 'chef' || hash === 'chef';
    } catch {
      return false;
    }
  });

  // Sync hash routing and URL search params safely
  useEffect(() => {
    const syncFromUrl = () => {
      try {
        const hash = window.location.hash.replace('#', '').toLowerCase();
        const params = new URLSearchParams(window.location.search);
        const viewParam = params.get('view') || params.get('tab');
        const modeParam = params.get('mode');

        const chefActive = modeParam === 'chef' || hash === 'chef';
        if (chefActive) {
          setIsChefMode(true);
          if (hash === 'chef') {
            setActiveView('boh');
          }
        } else if (modeParam === 'customer' || modeParam === 'public') {
          setIsChefMode(false);
        }

        const publicViews: Array<typeof activeView> = ['website', 'about', 'preorder'];
        const chefViews: Array<typeof activeView> = ['roadmap', 'steps', 'boh', 'freeze', 'tools', 'startup', 'foh', 'proposal', 'demographics', 'menu'];

        const target = (hash || viewParam) as typeof activeView;
        if (target && publicViews.includes(target)) {
          setActiveView(target);
        } else if (target && chefViews.includes(target) && chefActive) {
          setActiveView(target);
        } else if (hash === 'showroom') {
          setActiveView('website');
        } else if ((hash === 'proposal' || hash === 'darkkitchen' || hash === 'jv') && chefActive) {
          setActiveView('proposal');
        }
      } catch {
        // Fallback safely to current view
      }
    };

    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeDemandTallies((nextTallies) => {
      setDemandTallies(nextTallies);
    });
    return () => unsubscribe();
  }, []);

  const navigateView = (view: typeof activeView) => {
    setActiveView(view);
    try {
      window.location.hash = view;
    } catch {
      // Ignore if iframe restricts hash
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToShowroomSection = (sectionId?: string) => {
    setActiveView('website');
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const liveWouldBuyTotal = Object.values(demandTallies).reduce((sum, item) => sum + item.yesCount, 0);
  const effectiveSoldCount = liveWouldBuyTotal > 0 ? liveWouldBuyTotal : soldCount;
  const cashInBank = effectiveSoldCount * activeDrop.priceGbp;

  const handlePreOrder = (newBooking: PreOrderBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setSoldCount((prev) => Math.min(totalCap, prev + 1));
  };

  const handleRegisterVote = async (
    dishId: string,
    dishTitle: string,
    voteType: 'would_buy' | 'pass'
  ) => {
    const previousVote = userVotes[dishId] ?? null;
    if (previousVote === voteType) return;

    const nextUserVotes = saveLocalUserVote(dishId, voteType);
    setUserVotes(nextUserVotes);

    setDemandTallies((prev) => {
      const current = prev[dishId] ?? { dishId, dishTitle, yesCount: 0, noCount: 0 };
      let nextYes = current.yesCount;
      let nextNo = current.noCount;
      if (voteType === 'would_buy') {
        nextYes += 1;
        if (previousVote === 'pass' && nextNo > 0) nextNo -= 1;
      } else {
        nextNo += 1;
        if (previousVote === 'would_buy' && nextYes > 0) nextYes -= 1;
      }
      return {
        ...prev,
        [dishId]: { ...current, dishTitle, yesCount: nextYes, noCount: nextNo }
      };
    });

    await registerCustomerVote({
      dishId,
      dishTitle,
      voteType,
      previousVote
    });
  };

  const handleSaveLaunchAlert = async (
    dishId: string,
    dishTitle: string,
    customerName: string,
    contactInfo: string
  ) => {
    await registerLaunchAlert({
      dishId,
      dishTitle,
      customerName,
      contactInfo
    });
    const nextSaved = markLocalAlertSaved(dishId);
    setSavedAlerts(nextSaved);
  };

  const handleSimulateSoldOutToggle = () => {
    setSoldCount((prev) => (prev >= totalCap ? 43 : totalCap));
  };

  const handlePreOrderFromCatalog = (title: string, price: number) => {
    const newBooking: PreOrderBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      dropId: activeDrop.id,
      customerName: 'Gourmet Lab Patron',
      customerEmail: 'patron@example.co.uk',
      customerPhone: '+44 7911 889900',
      shippingAddress: {
        line1: '24 Kensington Church Street',
        city: 'London',
        ukPostcode: 'W8 4EP'
      },
      quantityKits: 1,
      totalGbp: price,
      paymentMethod: 'PayPal 1-Click Express',
      paypalTransactionId: `PP-TXN-${Math.floor(10000000 + Math.random() * 90000000)}UK`,
      bookingTimestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      dhlTrackingNumber: `DHL-UK-${Math.floor(8800000 + Math.random() * 99999)}`,
      dhlCourierStatus: 'Manifest Created',
      temperatureCompliance: 'Woolcool 48h Chilled'
    };
    handlePreOrder(newBooking);
  };

  const handleDeveloperAccessClick = () => {
    try {
      const trusted = localStorage.getItem(DEV_DEVICE_KEY) === 'true';
      if (isDevPreviewHost() || trusted) {
        setIsChefMode(true);
        setActiveView('boh');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    } catch {
      // Fallback to modal if localStorage is unavailable
    }
    setDevPinInput('');
    setDevPinError('');
    setShowDevModal(true);
  };

  const handleDeveloperPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = devPinInput.trim();
    if (hashPasscode(cleaned) === DEV_PASSCODE_HASH) {
      if (rememberDevDevice) {
        try {
          localStorage.setItem(DEV_DEVICE_KEY, 'true');
        } catch {
          // Ignore storage restrictions
        }
      }
      setShowDevModal(false);
      setDevPinInput('');
      setDevPinError('');
      setIsChefMode(true);
      setActiveView('boh');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setDevPinError('Incorrect developer passcode.');
      setDevPinInput('');
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Top Bar Navigation */}
      <ChefNav
        activeView={activeView}
        onSelectView={navigateView}
        soldCount={effectiveSoldCount}
        totalCap={totalCap}
        cashInBank={cashInBank}
        isChefMode={isChefMode}
        onToggleChefMode={() => {
          setIsChefMode((prev) => {
            const next = !prev;
            if (!next && !['website', 'about', 'preorder'].includes(activeView)) {
              setActiveView('website');
            }
            return next;
          });
        }}
      />

      {/* Main Viewport */}
      <main className="flex-1">
        {activeView === 'roadmap' && (
          <GourmetSoupLabRoadmap
            onOpenLiveDrop={() => setActiveView('foh')}
            onOpenStartupSuite={() => setActiveView('startup')}
          />
        )}

        {activeView === 'menu' && (
          <GourmetLabCatalog
            onPreOrderProduct={handlePreOrderFromCatalog}
          />
        )}

        {activeView === 'steps' && (
          <BuffetStepByStepMenu
            onSelectView={(view) => {
              setActiveView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'foh' && (
          <FrontOfHouseView
            activeDrop={activeDrop}
            onPreOrder={handlePreOrder}
            soldCount={effectiveSoldCount}
            totalCap={totalCap}
            onSimulateSoldOutToggle={handleSimulateSoldOutToggle}
            availableDrops={MEAL_KIT_DROPS}
            onSelectDrop={setActiveDrop}
          />
        )}

        {activeView === 'boh' && (
          <BackOfHouseClipboard
            activeDrop={activeDrop}
            bookings={bookings}
            soldCount={effectiveSoldCount}
            totalCap={totalCap}
            onOpenStartupProcurement={() => setActiveView('startup')}
          />
        )}

        {activeView === 'freeze' && (
          <PreBookAndFreezePlaybook />
        )}

        {activeView === 'tools' && (
          <TwoToolSetup />
        )}

        {activeView === 'preorder' && (
          <PreOrderMarketValidation
            onPreOrder={handlePreOrder}
            soldCount={liveWouldBuyTotal}
            totalCap={totalCap}
            onOpenKitchenClipboard={() => setActiveView('boh')}
            onOpenStartupEconomics={() => setActiveView('startup')}
            isChefMode={isChefMode}
            demandTallies={demandTallies}
            userVotes={userVotes}
            savedAlerts={savedAlerts}
            onRegisterVote={handleRegisterVote}
            onSaveLaunchAlert={handleSaveLaunchAlert}
          />
        )}

        {activeView === 'website' && (
          <WebsiteShowroom
            onOpenPreOrder={() => navigateView('preorder')}
            onOpenAbout={() => navigateView('about')}
            onOpenStartupSuite={() => setActiveView('startup')}
            onOpenKitchenClipboard={() => setActiveView('boh')}
            soldCount={liveWouldBuyTotal}
            totalCap={totalCap}
            isChefMode={isChefMode}
            demandTallies={demandTallies}
            userVotes={userVotes}
            savedAlerts={savedAlerts}
            onRegisterVote={handleRegisterVote}
            onSaveLaunchAlert={handleSaveLaunchAlert}
          />
        )}

        {activeView === 'about' && (
          <AboutView
            onNavigateToShowroom={navigateToShowroomSection}
            onOpenPreOrder={() => navigateView('preorder')}
          />
        )}

        {activeView === 'startup' && (
          <StartupAndProcurementSuite
            onOpenCustomerDrop={() => setActiveView('foh')}
            onOpenKitchenClipboard={() => setActiveView('boh')}
          />
        )}

        {activeView === 'proposal' && (
          <CareHomeJVProposal
            onOpenCatalog={() => navigateView('menu')}
            onOpenPreOrder={() => navigateView('preorder')}
          />
        )}

        {activeView === 'demographics' && (
          <LocalAreaInsights
            onOpenCatalog={() => navigateView('menu')}
            onSelectAreaForProposal={(area) => navigateView('proposal')}
          />
        )}
      </main>

      {/* Clean Chef-to-Chef Footer */}
      <footer className="border-t border-stone-800 bg-stone-950 py-8 text-stone-400 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-stone-300">
            <div className="flex h-7 w-7 items-center justify-center rounded-full overflow-hidden border border-amber-500/50 bg-stone-950 shrink-0 shadow">
              <img
                src="/images/tkw_gourmet_food_labs_logo.png"
                alt="TKW GOURMET FOOD LABS"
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
            <span className="font-serif text-sm font-bold text-amber-300">TKW GOURMET FOOD LABS</span>
            <span className="text-stone-600">·</span>
            <span>Chef TKW Master Prime Meats, Chicken & Culinary Production System</span>
          </div>

          <div className="flex items-center gap-5 text-stone-400 flex-wrap">
            <button
              onClick={() => navigateView('website')}
              className="hover:text-amber-300 text-amber-300 font-bold transition-colors cursor-pointer"
            >
              Website Showroom
            </button>
            <button
              onClick={() => navigateView('about')}
              className="hover:text-amber-300 text-stone-200 font-bold transition-colors cursor-pointer"
            >
              About Chef TKW
            </button>
            <button
              onClick={() => navigateView('preorder')}
              className="hover:text-amber-300 text-amber-400 font-bold transition-colors cursor-pointer"
            >
              25-Order Pre-Order
            </button>

            {isChefMode && (
              <>
                <button
                  onClick={() => setActiveView('foh')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  🍲 Chilled Drop Box
                </button>
                <button
                  onClick={() => setActiveView('proposal')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  🏢 Care Home JV
                </button>
                <button
                  onClick={() => setActiveView('demographics')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  📍 Area Demographics
                </button>
                <button
                  onClick={() => setActiveView('boh')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  Kitchen Clipboard
                </button>
                <button
                  onClick={() => setActiveView('startup')}
                  className="hover:text-amber-300 text-amber-400 font-medium transition-colors cursor-pointer"
                >
                  25/50 Kits & Startup Costs
                </button>
                <button
                  onClick={() => setActiveView('steps')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  Steps 1–20 (Prep)
                </button>
                <button
                  onClick={() => setActiveView('menu')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  Drop Recipes
                </button>
                <button
                  onClick={() => setActiveView('freeze')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  Fresh vs Frozen
                </button>
                <button
                  onClick={() => setActiveView('tools')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  2-Tool Setup
                </button>
                <button
                  onClick={() => setActiveView('roadmap')}
                  className="hover:text-stone-200 transition-colors cursor-pointer"
                >
                  150-Page Blueprint
                </button>
                <button
                  type="button"
                  onClick={() => void downloadDevVaultHtml()}
                  className="text-amber-300 hover:text-amber-200 font-bold underline transition-colors cursor-pointer"
                >
                  💾 Save Dev HTML
                </button>
                <button
                  onClick={() => {
                    setIsChefMode(false);
                    if (!['website', 'about', 'preorder'].includes(activeView)) {
                      setActiveView('website');
                    }
                  }}
                  className="text-emerald-400 hover:text-emerald-300 font-bold underline transition-colors cursor-pointer"
                >
                  👁️ Return to Customer Website
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-4 text-[11px] text-stone-500 font-mono">
            <span>100% Pre-Paid · Delivered via DHL · Zero Waste</span>
            {!isChefMode && (
              <button
                type="button"
                onClick={handleDeveloperAccessClick}
                className="inline-flex items-center gap-1 text-stone-600 hover:text-stone-400 transition-colors cursor-pointer"
                title="Developer Access"
              >
                <Wrench className="h-3 w-3" />
                <span>Dev</span>
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Developer Access Passcode Modal */}
      {showDevModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-stone-800 bg-stone-950 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 text-amber-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Lock className="h-4 w-4" />
                <span>Developer Access</span>
              </div>
              <button
                type="button"
                onClick={() => setShowDevModal(false)}
                className="text-stone-400 hover:text-stone-200 cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleDeveloperPinSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-stone-300">
                  Enter 4-Digit Chef Passcode
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  autoFocus
                  value={devPinInput}
                  onChange={(e) => {
                    setDevPinInput(e.target.value);
                    if (devPinError) setDevPinError('');
                  }}
                  placeholder="••••"
                  className="w-full rounded-xl border border-stone-700 bg-stone-900 px-4 py-2.5 text-center font-mono text-lg tracking-[0.5em] text-stone-100 focus:border-amber-500 focus:outline-none"
                />
                {devPinError && (
                  <p className="text-xs font-mono text-rose-400">{devPinError}</p>
                )}
              </div>

              <label className="flex items-center gap-2 text-xs text-stone-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberDevDevice}
                  onChange={(e) => setRememberDevDevice(e.target.checked)}
                  className="rounded border-stone-700 bg-stone-900 text-amber-500 focus:ring-0"
                />
                <span>Remember this device (1-click access next time)</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowDevModal(false)}
                  className="rounded-lg border border-stone-800 px-3.5 py-2 text-xs font-mono text-stone-400 hover:text-stone-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-mono font-bold text-stone-950 cursor-pointer"
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
