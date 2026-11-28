import React, { useState } from 'react';
import { 
  ClipboardList, 
  Zap, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  Copy, 
  Sparkles, 
  Flame,
  ArrowRight,
  Play,
  RotateCcw,
  Code
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

export const TwoToolSetup: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [simStep, setSimStep] = useState<number>(0);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [copiedBlueprint, setCopiedBlueprint] = useState<boolean>(false);

  const copyStep = (text: string, key: string) => {
    kitchenAudio.playStepComplete();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleRunWebhookSimulation = () => {
    setIsSimulating(true);
    setSimStep(1);
    kitchenAudio.playStepComplete();

    setTimeout(() => {
      setSimStep(2);
      kitchenAudio.playStepComplete();
    }, 700);

    setTimeout(() => {
      setSimStep(3);
      kitchenAudio.playStepComplete();
    }, 1400);

    setTimeout(() => {
      setSimStep(4);
      setIsSimulating(false);
      kitchenAudio.playTimerBell();
    }, 2100);
  };

  const sampleMakeBlueprint = JSON.stringify({
    name: "Gourmet Soup Lab - PayPal to DHL & Airtable Pipeline",
    flow: [
      { id: 1, module: "gateway:paypal_webhook", action: "watchPaymentCapture" },
      { id: 2, module: "router:postcode_guardrail", action: "validateUkMainland24h" },
      { id: 3, module: "carrier:dhl_express_uk", action: "generateNextDayThermalLabel" },
      { id: 4, module: "database:airtable", action: "insertRowAndUpdatePrepCounts" }
    ],
    metadata: { version: "2.4", author: "Chef TKW", targetBatch: 50 }
  }, null, 2);

  const handleCopyBlueprint = () => {
    kitchenAudio.playStepComplete();
    navigator.clipboard.writeText(sampleMakeBlueprint);
    setCopiedBlueprint(true);
    setTimeout(() => setCopiedBlueprint(false), 2500);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Chef-to-Chef Introduction Banner */}
        <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <span>The Engine</span>
                <span className="text-stone-600">·</span>
                <span>Chef-to-Chef Speak</span>
                <span className="text-stone-600">·</span>
                <span>No Complicated Tech</span>
              </div>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
                The Simple Two-Tool Setup (Run from Your Phone)
              </h1>
              <p className="mt-1.5 text-xs text-stone-300 max-w-2xl leading-relaxed">
                You don't need a massive team, a commercial call center, or expensive software. You run this whole nationwide food drop with just two simple tools working together while you sleep.
              </p>
            </div>

            <button
              onClick={handleCopyBlueprint}
              className="shrink-0 rounded-lg border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200 font-semibold py-2.5 px-3.5 text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Code className="h-4 w-4 text-emerald-400" />
              <span>{copiedBlueprint ? 'Copied Make.com Blueprint!' : 'Copy Make.com Scenario JSON'}</span>
            </button>
          </div>
        </div>

        {/* The Two Tools Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Tool 1: Airtable */}
          <div className="rounded-2xl border border-amber-500/40 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-stone-100">
                    Tool 1: Airtable
                  </h3>
                  <span className="text-[11px] text-amber-400 font-mono">Your Kitchen Clipboard</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              Think of Airtable like your physical kitchen clipboard hanging right above the stove. It does three dead-simple jobs:
            </p>

            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="rounded-lg bg-stone-950 p-3 border border-stone-800">
                <strong className="text-stone-100 block mb-0.5">1. Holds Your Oven Cap</strong>
                <span className="text-stone-400">You type in "50 kits". As customers tap to pay, Airtable counts down: 49, 48, 47...</span>
              </div>

              <div className="rounded-lg bg-stone-950 p-3 border border-stone-800">
                <strong className="text-stone-100 block mb-0.5">2. Catches Names & Delivery Postcodes</strong>
                <span className="text-stone-400">Every time PayPal pings, a new row pops up with the customer's name, phone number, and home address.</span>
              </div>

              <div className="rounded-lg bg-stone-950 p-3 border border-stone-800">
                <strong className="text-stone-100 block mb-0.5">3. Multiplies Your Market Buy List</strong>
                <span className="text-stone-400">If you sell 34 kits, it multiplies by your recipe formula and says: <em>"Buy 12.92kg chanterelles Thursday 6 AM."</em></span>
              </div>
            </div>
          </div>

          {/* Tool 2: Make.com */}
          <div className="rounded-2xl border border-emerald-500/40 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-medium text-stone-100">
                    Tool 2: Make.com
                  </h3>
                  <span className="text-[11px] text-emerald-400 font-mono">The Invisible Kitchen Porter</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              Make.com sits in the middle like a reliable kitchen porter who handles all the tickets without you ever touching a keyboard:
            </p>

            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="rounded-lg bg-stone-950 p-3 border border-stone-800">
                <strong className="text-stone-100 block mb-0.5">1. Catches the PayPal Money</strong>
                <span className="text-stone-400">Listens for the 1-Click payment confirmation and locks the cash in your account.</span>
              </div>

              <div className="rounded-lg bg-stone-950 p-3 border border-stone-800">
                <strong className="text-stone-100 block mb-0.5">2. Checks the UK Postcode</strong>
                <span className="text-stone-400">Makes sure the customer isn't in an excluded offshore island where fresh soup can't arrive in 24 hours.</span>
              </div>

              <div className="rounded-lg bg-stone-950 p-3 border border-stone-800">
                <strong className="text-stone-100 block mb-0.5">3. Generates the DHL Shipping Label</strong>
                <span className="text-stone-400">Pings DHL, grabs the barcode label and tracking number, and drops it straight onto your Airtable clipboard.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Live Interactive Webhook Pipeline Simulator */}
        <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block">
                Live Automation Sandbox
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100 mt-1">
                Simulate a 1-Click PayPal Drop Booking Event
              </h3>
            </div>

            <button
              onClick={handleRunWebhookSimulation}
              disabled={isSimulating}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 font-bold px-4 py-2.5 text-xs transition-colors cursor-pointer flex items-center gap-2 shadow-md shrink-0"
            >
              <Play className="h-4 w-4" />
              <span>{isSimulating ? 'Processing Webhook Chain...' : 'Trigger Test Payment Webhook'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            
            {/* Step 1 */}
            <div className={`rounded-xl border p-4 transition-all ${
              simStep >= 1
                ? 'border-amber-500 bg-amber-500/10 text-stone-100 shadow-lg'
                : 'border-stone-800 bg-stone-900/60 text-stone-500'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-amber-400">01 · PAYPAL HIT</span>
                {simStep >= 1 && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
              </div>
              <p className="text-[11px] leading-relaxed">
                Punter taps FaceID on phone. Webhook payload with verified UK address arrives (140ms).
              </p>
            </div>

            {/* Step 2 */}
            <div className={`rounded-xl border p-4 transition-all ${
              simStep >= 2
                ? 'border-blue-500 bg-blue-500/10 text-stone-100 shadow-lg'
                : 'border-stone-800 bg-stone-900/60 text-stone-500'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-blue-400">02 · GUARDRAIL</span>
                {simStep >= 2 && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
              </div>
              <p className="text-[11px] leading-relaxed">
                Make.com validates UK mainland next-day transit &amp; decrements live scarcity slots.
              </p>
            </div>

            {/* Step 3 */}
            <div className={`rounded-xl border p-4 transition-all ${
              simStep >= 3
                ? 'border-purple-500 bg-purple-500/10 text-stone-100 shadow-lg'
                : 'border-stone-800 bg-stone-900/60 text-stone-500'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-purple-400">03 · DHL API</span>
                {simStep >= 3 && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
              </div>
              <p className="text-[11px] leading-relaxed">
                DHL Parcel UK 24 returns tracking code &amp; 4×6 thermal barcode label image.
              </p>
            </div>

            {/* Step 4 */}
            <div className={`rounded-xl border p-4 transition-all ${
              simStep >= 4
                ? 'border-emerald-500 bg-emerald-500/10 text-stone-100 shadow-lg'
                : 'border-stone-800 bg-stone-900/60 text-stone-500'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-emerald-400">04 · AIRTABLE SYNC</span>
                {simStep >= 4 && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
              </div>
              <p className="text-[11px] leading-relaxed">
                Clipboard updated. Thursday market totals recalculate. Chef didn't type a single key.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
