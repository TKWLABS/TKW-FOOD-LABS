import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  PoundSterling,
  Users,
  Smartphone,
  Calendar,
  Truck,
  Sparkles,
  ArrowRight,
  Clock,
  Target,
  FileText,
  BadgeAlert,
  Flame,
  ChefHat,
  HeartHandshake,
  TrendingUp,
  Package,
  Layers,
  HelpCircle,
  Copy,
  Check,
  Scale
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface LaunchStep {
  day: string;
  phase: string;
  headline: string;
  action: string;
  moneyRisk: number;
  guaranteeRule: string;
  practicalTips: string[];
}

export const ZeroRiskLaunchGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'zero-risk' | 'numbers' | 'train-friend' | 'first-10' | 'failure-shield'>('zero-risk');
  const [targetKits, setTargetKits] = useState<number>(30); // 30 starter batch
  const [pricePerKit, setPricePerKit] = useState<number>(29.50);
  const [friendPayPerBatch, setFriendPayPerBatch] = useState<number>(120); // £120 for an afternoon
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    kitchenAudio.playStepComplete();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Math breakdown
  const grossRevenue = targetKits * pricePerKit;
  const foodCostPerKit = 3.60; // Leek & Potato spec
  const packagingPerKit = 3.20; // Woolcool + ice packs + pouch
  const courierPerKit = 5.80; // DHL 24h Next-Day mainland UK
  const variableCostPerKit = foodCostPerKit + packagingPerKit + courierPerKit; // £12.60
  const totalVariableCosts = targetKits * variableCostPerKit;
  const netProfitFounder = grossRevenue - totalVariableCosts; // if Chef TKW cooks
  const netProfitWithFriend = grossRevenue - totalVariableCosts - friendPayPerBatch; // if friend cooks

  const launchSteps: LaunchStep[] = [
    {
      day: 'Step 1 (Day 1–2)',
      phase: 'The Zero-Spend Validation Test',
      headline: 'Take orders BEFORE buying a single leek or cardboard box',
      action: 'Set up the WhatsApp / PayPal payment link. Set drop limit to 25 or 30 boxes max. Send directly to your 15 closest food-loving contacts, ex-regulars, and friends.',
      moneyRisk: 0,
      guaranteeRule: 'If you don’t reach 15 pre-orders in 48 hours, you haven’t spent 1 penny. Cancel or refund with zero loss.',
      practicalTips: [
        'Do not buy £500 worth of Woolcool liners in advance. Buy a sample pack of 20 or small bundle on order.',
        'Never batch-cook food hoping people will buy on the day—pre-order is legally and financially safe.',
        'Payment upfront via PayPal / Monzo link guarantees zero debt.'
      ]
    },
    {
      day: 'Step 2 (Day 3)',
      phase: 'Cash in Bank → Buy Ingredients & Cold-Chain',
      headline: 'The customers’ money funds 100% of the raw costs',
      action: 'Once 25–30 orders are locked (£737.50 to £885.00 sitting in your bank), order exact bulk leeks, Ayrshire potatoes, cream, and Woolcool.',
      moneyRisk: 0,
      guaranteeRule: 'Customer money covers ingredients (£90–£108) and packaging (£80–£96). You operate on 100% positive cashflow.',
      practicalTips: [
        'Batch size is locked. There is zero food waste because you only peel what was paid for.',
        'Order DHL collections only for the exact parcel count booked.'
      ]
    },
    {
      day: 'Step 3 (Sunday Afternoon)',
      phase: 'Single 4-Hour Production Run (Solo or With Friend)',
      headline: 'Batch cook, chill in ice bath, pouch seal, pack into insulated boxes',
      action: 'Cook a 40-litre stock pot of Ayrshire Leek & Potato. Decant into heat-sealable pouches, blast chill / ice plunge, vacuum-seal soup & garlic brioche.',
      moneyRisk: 0,
      guaranteeRule: 'Work completed in 4 hours. No 14-hour grind. Finished by 5 PM.',
      practicalTips: [
        'Log critical CCP: cool from 60°C to below 8°C within 90 mins in ice plunge.',
        'Pack with 2 frozen gel ice blankets per box.'
      ]
    },
    {
      day: 'Step 4 (Monday Morning)',
      phase: 'DHL Driver Collects From Doorstep',
      headline: 'Parcels scanned onto DHL van; customers receive Tuesday lunch',
      action: 'Driver scans pre-printed barcodes. Your job is done. Money is already cleared in your bank.',
      moneyRisk: 0,
      guaranteeRule: 'Mainland UK delivered in 24 hours at sub-4°C guaranteed.',
      practicalTips: [
        'Send tracking WhatsApp template automatically.',
        'Customers receive text notification with 1-hour delivery slot.'
      ]
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950/40 p-6 sm:p-10 shadow-2xl mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300 mb-4">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
              <span>THE FOUNDER REALITY BLUEPRINT · NO SELLING TO STRANGERS</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-100">
              "What if I set it all up, spend all the money, and get zero sales?"
            </h1>
            <p className="mt-4 text-base sm:text-lg text-stone-300 leading-relaxed">
              You are 100% right to ask that. Traditional restaurants force you to spend <strong className="text-amber-300">£40,000–£100,000 upfront</strong> on rent, refits, stock, and staff before taking a single penny. 
              <br className="hidden sm:inline" />
              Here is how we run this with <span className="text-emerald-400 font-bold underline decoration-emerald-500/40">exact zero financial risk</span>—you do not spend a single penny on ingredients until the money is already in your bank.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-4 text-center">
              <div className="text-xs uppercase tracking-wider text-emerald-400 font-bold">Financial Downside</div>
              <div className="font-mono text-3xl font-extrabold text-emerald-300 mt-1">£0.00</div>
              <div className="text-[11px] text-stone-400 mt-1">100% pre-sold cashflow</div>
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-stone-950/80 p-4 text-center">
              <div className="text-xs uppercase tracking-wider text-amber-400 font-bold">Your Sunday Workload</div>
              <div className="font-mono text-3xl font-extrabold text-amber-300 mt-1">4.0 hrs</div>
              <div className="text-[11px] text-stone-400 mt-1">No 14-hour double shifts</div>
            </div>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="mt-8 flex flex-wrap gap-2 border-t border-stone-800 pt-6">
          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('zero-risk');
            }}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'zero-risk'
                ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <ShieldAlert className="h-4 w-4" />
            <span>1. Zero-Risk Pilot Sequence</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('numbers');
            }}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'numbers'
                ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <PoundSterling className="h-4 w-4" />
            <span>2. The Exact Drop Numbers</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('train-friend');
            }}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'train-friend'
                ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>3. Train-A-Friend SOP (£120 Sunday)</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('first-10');
            }}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'first-10'
                ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <Target className="h-4 w-4" />
            <span>4. Getting The First 20–30 Orders</span>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveTab('failure-shield');
            }}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'failure-shield'
                ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700'
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>5. "What If 0 People Buy?" Test</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ZERO-RISK PILOT SEQUENCE */}
      {activeTab === 'zero-risk' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6">
            <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2.5">
              <ShieldAlert className="h-6 w-6 text-emerald-400" />
              <span>How To Launch Without Spending Your Own Money</span>
            </h2>
            <p className="mt-2 text-sm text-stone-300 leading-relaxed">
              In normal business, you spend first and pray for sales second. In the <strong>Gourmet Soup Lab Pre-Order Model</strong>, the sequence is flipped 180 degrees. You never commit cash until customers have committed theirs.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 p-4">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                  <BadgeAlert className="h-4 w-4" />
                  <span>The Old Restaurant Trap (High Risk)</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-stone-300">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-mono">✕</span>
                    <span>Sign a 5-year lease on commercial premises (£2,000+/mo).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-mono">✕</span>
                    <span>Buy £3,000 worth of ingredients before opening the doors.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-mono">✕</span>
                    <span>Hire staff for 40 hours hoping walk-ins show up on a rainy Tuesday.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-400 font-mono">✕</span>
                    <span>Result if nobody shows up: <strong>Massive bankruptcy & debt.</strong></span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/20 p-4">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>The Gourmet Soup Drop Method (Zero Risk)</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-stone-300">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">✓</span>
                    <span>No restaurant lease. Prep in domestic home kitchen or registered pub on dark Monday.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">✓</span>
                    <span>Zero ingredients purchased until 25–30 orders pay upfront (£737+ in bank).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">✓</span>
                    <span>Single 4-hour batch cook on Sunday afternoon. Everything is pre-sold.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">✓</span>
                    <span>Result if 0 people buy: <strong>You lose £0.00 and wasted zero food.</strong></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Step by step timeline */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-stone-100 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-amber-400" />
              <span>The 4-Step Zero-Risk Pilot Timeline</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {launchSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-stone-800 bg-stone-900/90 p-5 flex flex-col justify-between hover:border-amber-500/40 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-mono text-amber-400 font-semibold">{step.day}</span>
                      <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-emerald-400 font-mono font-bold">
                        Cash at risk: £0
                      </span>
                    </div>

                    <h4 className="font-serif text-base font-bold text-stone-100">
                      {step.headline}
                    </h4>

                    <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                      {step.action}
                    </p>

                    <div className="mt-3 rounded border border-stone-800 bg-stone-950 p-2.5 text-[11px] text-amber-200">
                      <span className="font-bold text-amber-400">Guaranteed Safety Rule:</span> {step.guaranteeRule}
                    </div>

                    <div className="mt-3 space-y-1.5">
                      {step.practicalTips.map((tip, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-2 text-[11px] text-stone-400">
                          <span className="text-amber-500 shrink-0">•</span>
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: THE EXACT DROP NUMBERS */}
      {activeTab === 'numbers' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
                  <PoundSterling className="h-6 w-6 text-amber-400" />
                  <span>Interactive Batch Economics (Ayrshire Leek & Potato Drop)</span>
                </h2>
                <p className="mt-1 text-xs text-stone-300">
                  Slide the batch size to see your net cash profit per Sunday drop (solo vs with a friend doing the cooking).
                </p>
              </div>

              <div className="flex items-center gap-3 bg-stone-900 border border-stone-800 p-2 rounded-lg">
                <span className="text-xs text-stone-400">Batch Cap:</span>
                <span className="font-mono text-xl font-bold text-amber-400">{targetKits} kits</span>
              </div>
            </div>

            {/* Slider */}
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-xs text-stone-400">
                <span>Micro Pilot (15 kits)</span>
                <span>Sweet Spot (30–40 kits)</span>
                <span>Max Capacity (60 kits)</span>
              </div>
              <input
                type="range"
                min={15}
                max={60}
                step={5}
                value={targetKits}
                onChange={(e) => {
                  setTargetKits(Number(e.target.value));
                  kitchenAudio.playStepComplete();
                }}
                className="w-full h-2 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Stats row */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="text-xs text-stone-400">Gross Pre-Orders Taken</div>
                <div className="font-mono text-2xl font-bold text-stone-100 mt-1">
                  £{grossRevenue.toFixed(2)}
                </div>
                <div className="text-[11px] text-stone-500 mt-0.5">{targetKits} × £{pricePerKit.toFixed(2)} paid upfront</div>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="text-xs text-stone-400">Total Variable Costs</div>
                <div className="font-mono text-2xl font-bold text-rose-400 mt-1">
                  -£{totalVariableCosts.toFixed(2)}
                </div>
                <div className="text-[11px] text-stone-500 mt-0.5">£12.60/kit (food + packaging + DHL)</div>
              </div>

              <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4">
                <div className="text-xs text-emerald-400 font-bold">Chef TKW Solo Profit (You Cook)</div>
                <div className="font-mono text-2xl font-extrabold text-emerald-300 mt-1">
                  £{netProfitFounder.toFixed(2)}
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">£{(netProfitFounder / 4).toFixed(0)}/hr for 4 hours Sunday work</div>
              </div>

              <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 p-4">
                <div className="text-xs text-amber-400 font-bold">Friend Cooks (Hands-Off)</div>
                <div className="font-mono text-2xl font-extrabold text-amber-300 mt-1">
                  £{netProfitWithFriend.toFixed(2)}
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">After paying friend £{friendPayPerBatch} flat</div>
              </div>
            </div>

            {/* Exact Cost Per Box Breakdown */}
            <div className="mt-8 border-t border-stone-800 pt-6">
              <h3 className="text-sm font-bold text-stone-200 uppercase tracking-wider mb-4">
                Exact Cost Spec Per Kit (£29.50 Retail)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="rounded border border-stone-800 bg-stone-900/60 p-3.5">
                  <div className="flex justify-between font-bold text-stone-200 mb-2">
                    <span>1. Food Ingredients</span>
                    <span className="font-mono text-amber-400">£3.60</span>
                  </div>
                  <ul className="space-y-1 text-stone-400 text-[11px]">
                    <li>• Ayrshire butter & Scottish leeks: £1.20</li>
                    <li>• Local potatoes & veg bouillon: £0.70</li>
                    <li>• Double cream & crème fraîche: £0.65</li>
                    <li>• Artisan sourdough roll / herb crouton: £0.75</li>
                    <li>• Fresh chives & smoked salt butter: £0.30</li>
                  </ul>
                </div>

                <div className="rounded border border-stone-800 bg-stone-900/60 p-3.5">
                  <div className="flex justify-between font-bold text-stone-200 mb-2">
                    <span>2. Cold-Chain Packaging</span>
                    <span className="font-mono text-amber-400">£3.20</span>
                  </div>
                  <ul className="space-y-1 text-stone-400 text-[11px]">
                    <li>• Double-wall corrugated shipping carton: £0.90</li>
                    <li>• Woolcool insulated pure fleece liner: £1.35</li>
                    <li>• 2× Hydrated gel ice packs (frozen -18°C): £0.60</li>
                    <li>• 1000ml boil-in-bag vacuum pouch: £0.35</li>
                  </ul>
                </div>

                <div className="rounded border border-stone-800 bg-stone-900/60 p-3.5">
                  <div className="flex justify-between font-bold text-stone-200 mb-2">
                    <span>3. DHL Courier Parcel Rate</span>
                    <span className="font-mono text-amber-400">£5.80</span>
                  </div>
                  <ul className="space-y-1 text-stone-400 text-[11px]">
                    <li>• DHL Express / Parcel UK Next Day tracked: £5.40</li>
                    <li>• Fuel surcharge & text alert notification: £0.40</li>
                    <li>• Collection directly from doorstep: Included</li>
                    <li>• Guaranteed 24-hr transit time: Yes</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: TRAIN A FRIEND SOP */}
      {activeTab === 'train-friend' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6">
            <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
              <Users className="h-6 w-6 text-amber-400" />
              <span>How To Train a Friend (Without Kitchen Ego or High Payroll)</span>
            </h2>
            <p className="mt-2 text-sm text-stone-300 leading-relaxed">
              Unlike a fine-dining à la carte pass where a cook needs 10 years of pan technique, <strong className="text-amber-300">gourmet soup is 100% scalable and repeatable</strong>. A sensible friend with basic kitchen hygiene can execute Chef TKW's exact spec in 4 hours on Sunday.
            </p>

            {/* Friend agreement details */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-lg border border-amber-500/30 bg-stone-900 p-4">
                <div className="text-xs uppercase text-amber-400 font-bold">The Friend Offer</div>
                <div className="font-mono text-2xl font-bold text-stone-100 mt-1">£120 Cash/Bank</div>
                <p className="mt-2 text-xs text-stone-400">
                  Sunday 1:00 PM – 5:00 PM (4 hours). That works out to <strong>£30 per hour</strong>—far higher than any standard pub or kitchen wage, making them reliable and excited.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="text-xs uppercase text-stone-400 font-bold">What They Actually Do</div>
                <div className="font-mono text-2xl font-bold text-emerald-400 mt-1">Execute 1 Recipe</div>
                <p className="mt-2 text-xs text-stone-400">
                  They do not design menus or order stock. You buy the ingredients; they sweat the leeks, simmer, immersion-blend, pouch-pour, and ice-chill.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="text-xs uppercase text-stone-400 font-bold">Your Role In The Business</div>
                <div className="font-mono text-2xl font-bold text-blue-400 mt-1">The Drop Operator</div>
                <p className="mt-2 text-xs text-stone-400">
                  You manage the pre-order drops, print the DHL labels, collect payments, and keep the £350–£500 net profit while doing 0 hours of cooking.
                </p>
              </div>
            </div>

            {/* The 3-Shift Training Schedule */}
            <div className="mt-8 border-t border-stone-800 pt-6">
              <h3 className="text-lg font-bold text-stone-100 flex items-center gap-2 mb-4">
                <ChefHat className="h-5 w-5 text-amber-400" />
                <span>The 3-Shift Handover Plan</span>
              </h3>

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border border-stone-800 bg-stone-900 p-4 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/20 font-mono text-xs font-bold text-amber-400 shrink-0">
                      1
                    </span>
                    <div>
                      <div className="text-sm font-bold text-stone-200">Sunday 1: Watch & Assist (Chef TKW Leads)</div>
                      <div className="text-xs text-stone-400">You cook together. Show them the potato cube size, sweat time, and stick-blender emulsion.</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-stone-400 bg-stone-950 px-2.5 py-1 rounded">Pay: £60 half-shift</span>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border border-stone-800 bg-stone-900 p-4 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/20 font-mono text-xs font-bold text-amber-400 shrink-0">
                      2
                    </span>
                    <div>
                      <div className="text-sm font-bold text-stone-200">Sunday 2: Friend Leads (Chef TKW Shadows)</div>
                      <div className="text-xs text-stone-400">They follow the 1-page printed batch sheet. You taste and verify seasoning + temperature log.</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-stone-400 bg-stone-950 px-2.5 py-1 rounded">Pay: £120 full shift</span>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-4 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 font-mono text-xs font-bold text-emerald-400 shrink-0">
                      3
                    </span>
                    <div>
                      <div className="text-sm font-bold text-emerald-300">Sunday 3 onwards: 100% Autonomous</div>
                      <div className="text-xs text-stone-400">Friend enters kitchen at 1 PM, finishes & cleans down by 5 PM. Boxes stacked ready for DHL Monday morning.</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-stone-950 px-2.5 py-1 rounded font-bold">You make £380 net passively</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: GETTING THE FIRST 20-30 ORDERS */}
      {activeTab === 'first-10' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6">
            <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
              <Target className="h-6 w-6 text-amber-400" />
              <span>How To Guarantee 20–30 Pre-Orders (Without Spending On Ads)</span>
            </h2>
            <p className="mt-2 text-sm text-stone-300 leading-relaxed">
              You do not need 1,000 customers. You only need <strong className="text-amber-300">25–30 enthusiastic people</strong> who appreciate chef-quality food delivered chilled to their door. Here are the 3 fastest ways to lock them in:
            </p>

            <div className="mt-6 space-y-6">
              {/* Channel 1: Personal WhatsApp Broadcast */}
              <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Channel 1: Your Personal Inner Circle (Fastest 15 Orders)
                  </span>
                  <button
                    onClick={() => handleCopy('vip-whatsapp', `Hey [Name]! Quick one—Chef TKW here. Over the last few months I’ve been developing a weekend chilled soup drop: 3-course Artisan Ayrshire Leek & Potato Soup kit with wild garlic sourdough croutons & smoked butter. 

I'm doing a private test batch of just 25 boxes this Sunday, shipped fresh to your door in Woolcool chilled packaging. 

Price is £29.50 (feeds 2 people lavishly). Drop closes Friday at 6pm so I only order exact ingredients. Would you like me to hold a box for you before they go live publicly?`)}
                    className="flex items-center gap-1.5 rounded bg-stone-800 px-3 py-1 text-xs text-stone-300 hover:bg-stone-700 transition-colors"
                  >
                    {copiedKey === 'vip-whatsapp' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy WhatsApp Text</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 rounded border border-stone-800 bg-stone-950 p-4 font-mono text-xs text-stone-300 leading-relaxed">
                  "Hey [Name]! Quick one—Chef TKW here. Over the last few months I’ve been developing a weekend chilled soup drop: 3-course Artisan Ayrshire Leek & Potato Soup kit with wild garlic sourdough croutons & smoked butter. 
                  <br /><br />
                  I'm doing a private test batch of just 25 boxes this Sunday, shipped fresh to your door in Woolcool chilled packaging. 
                  <br /><br />
                  Price is £29.50 (feeds 2 people lavishly). Drop closes Friday at 6pm so I only order exact ingredients. Would you like me to hold a box for you before they go live publicly?"
                </div>
                <div className="mt-2 text-[11px] text-stone-400">
                  👉 Send this directly to 20 friends, food-loving ex-colleagues, or family members. Usually 8 to 12 convert immediately because they know your cooking.
                </div>
              </div>

              {/* Channel 2: Local Foodie & Neighbourhood Groups */}
              <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Channel 2: Local Community / Nextdoor / Village Facebook
                  </span>
                  <button
                    onClick={() => handleCopy('local-foodie', `Hi neighbors! I'm a professional chef living locally. After years working in commercial kitchens, I'm testing a limited weekend batch of my restaurant-recipe Ayrshire Leek & Potato Soup kit—slow-sweated Scottish leeks, organic butter, cream, and artisan sourdough rolls.

Everything is batch-cooked on Sunday and delivered chilled to your doorstep on Monday/Tuesday. 

Because I only cook what is ordered (zero food waste), I am capping this pilot run at 25 kits (£29.50, generous meal for two). If anyone would like the order link before Sunday's cook, drop a comment or PM me!`)}
                    className="flex items-center gap-1.5 rounded bg-stone-800 px-3 py-1 text-xs text-stone-300 hover:bg-stone-700 transition-colors"
                  >
                    {copiedKey === 'local-foodie' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Community Post</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 rounded border border-stone-800 bg-stone-950 p-4 font-mono text-xs text-stone-300 leading-relaxed">
                  "Hi neighbors! I'm a professional chef living locally. After years working in commercial kitchens, I'm testing a limited weekend batch of my restaurant-recipe Ayrshire Leek & Potato Soup kit—slow-sweated Scottish leeks, organic butter, cream, and artisan sourdough rolls.
                  <br /><br />
                  Everything is batch-cooked on Sunday and delivered chilled to your doorstep on Monday/Tuesday.
                  <br /><br />
                  Because I only cook what is ordered (zero food waste), I am capping this pilot run at 25 kits (£29.50, generous meal for two). If anyone would like the order link before Sunday's cook, drop a comment or PM me!"
                </div>
                <div className="mt-2 text-[11px] text-stone-400">
                  👉 People on local community groups love supporting local chefs, especially when it’s genuine, small-batch, and not factory supermarket ready-meals.
                </div>
              </div>

              {/* Channel 3: Pub / Deli Counter Flyer */}
              <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                  Channel 3: The Local Butcher or Farm Shop Counter
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Drop by your local butcher or village deli with a printed flyer and a QR code directly to your Front-Of-House ordering link:
                </p>
                <div className="mt-3 rounded border border-stone-800 bg-stone-950 p-3 text-xs text-stone-300">
                  <strong>The Pitch to the Shopkeeper:</strong> <em>"Hi, I’m Chef TKW. I’m running a small gourmet chilled soup kit drop for local residents. Could I leave a small stand of 20 flyers on your counter? If customers order with code [DELI10], I will give your shop £3 cash per box sold."</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: FAILURE SHIELD */}
      {activeTab === 'failure-shield' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6">
            <h2 className="font-serif text-2xl font-bold text-stone-100 flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-amber-400" />
              <span>The Worst-Case Scenario Analysis: "What If Zero People Buy?"</span>
            </h2>
            <p className="mt-2 text-sm text-stone-300 leading-relaxed">
              Let's walk through the absolute worst thing that could possibly happen if you launch this test and zero people order:
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="font-bold text-sm text-stone-200">1. Money Lost on Ingredients: £0.00</div>
                <p className="mt-1 text-xs text-stone-400">
                  Because you did not buy ingredients prior to orders closing on Friday, you didn't buy 20kg of leeks or 5 litres of cream. Zero wasted food, zero spoiled stock.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="font-bold text-sm text-stone-200">2. Money Lost on Packaging: £0.00 (or ~£25 for sample pack)</div>
                <p className="mt-1 text-xs text-stone-400">
                  You don't buy 500 boxes. You only order the exact Woolcool liners required, or you just purchase a standard 10-pack sample kit (£25 max) which never expires.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="font-bold text-sm text-stone-200">3. Money Paid to Staff: £0.00</div>
                <p className="mt-1 text-xs text-stone-400">
                  You only book your friend or helper once orders reach at least 20 kits. If orders don't hit the minimum viable threshold, you simply text them: "Drop postponed this week, don't come in on Sunday."
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-900 p-4">
                <div className="font-bold text-sm text-stone-200">4. Money Lost on Rent: £0.00</div>
                <p className="mt-1 text-xs text-stone-400">
                  You haven't signed a commercial lease or paid commercial rates. You used your existing kitchen or a zero-fee pub arrangement on their idle day.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-5 mt-6">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-base">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Conclusion: Total Downside is 2–3 Hours of Texting</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-stone-300 leading-relaxed">
                  The only thing at stake is a couple of hours sending messages and setting up the drop link. If 30 people buy, you bank <strong className="text-emerald-400">£400–£500 clear profit for an afternoon</strong>. If nobody buys, you close the browser tab having lost nothing. 
                  <br /><br />
                  That is the power of pre-orders. That's why you don't need to risk your life savings to try this.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
