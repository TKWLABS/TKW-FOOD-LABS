import React, { useState } from 'react';
import { ChefProfile, MicroCateringOrder } from '../types/microCatering';
import { kitchenAudio } from '../services/audioChimes';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Flame, 
  Calendar, 
  Lock, 
  ListChecks, 
  Phone, 
  MessageSquare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileCode
} from 'lucide-react';

interface ChefWhatsAppManagerProps {
  chefs: ChefProfile[];
  orders: MicroCateringOrder[];
  onAcceptOrder: (orderId: string) => void;
  onDeclineOrder: (orderId: string) => void;
  onUpdateChefSlots: (chefId: string, newBookedCount: number) => void;
}

export const ChefWhatsAppManager: React.FC<ChefWhatsAppManagerProps> = ({
  chefs,
  orders,
  onAcceptOrder,
  onDeclineOrder,
  onUpdateChefSlots
}) => {
  const [selectedChefId, setSelectedChefId] = useState<string>('chef-maria');
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'preplist' | 'json'>('whatsapp');
  
  const currentChef = chefs.find((c) => c.id === selectedChefId) || chefs[0];
  const pendingOrdersForChef = orders.filter((o) => o.matchedChefId === currentChef.id && !o.chefAccepted);
  const acceptedOrdersForChef = orders.filter((o) => o.matchedChefId === currentChef.id && o.chefAccepted);

  const slotsLeft = currentChef.weeklySlotCapacity - currentChef.bookedSlotsThisWeek;

  const handleAccept = (orderId: string) => {
    kitchenAudio.playTimerBell();
    onAcceptOrder(orderId);
    // Deduct a slot!
    onUpdateChefSlots(currentChef.id, Math.min(currentChef.weeklySlotCapacity, currentChef.bookedSlotsThisWeek + 1));
  };

  const handleDecline = (orderId: string) => {
    kitchenAudio.playStepComplete();
    onDeclineOrder(orderId);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <span>Marketplace Pillar #2 & #3</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Automated Business Manager for Home Cooks</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            Chef WhatsApp Line & Kitchen Manager
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Home cooks are terrified of invoices, endless WhatsApp back-and-forth, and chasing deposits. Our bot acts as their 24/7 business manager—triaging requests, verifying oven capacity, securing 50% deposits, and auto-generating prep checklists.
          </p>
        </div>

        {/* Chef Persona Switcher */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-stone-950 p-3 rounded-xl border border-stone-800">
          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-400 font-medium">Switch Active Home Chef:</span>
            <div className="flex flex-wrap gap-1.5">
              {chefs.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setSelectedChefId(c.id);
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                    c.id === selectedChefId
                      ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                      : 'bg-stone-900 text-stone-300 hover:bg-stone-800'
                  }`}
                >
                  {c.name} ({c.brandName.split(' ')[0]})
                </button>
              ))}
            </div>
          </div>

          {/* Kitchen Slot Status Badge */}
          <div className="flex items-center gap-3 text-xs">
            <span className="text-stone-400">Kitchen Oven Slots:</span>
            <span className={`font-mono font-bold px-2.5 py-1 rounded border ${
              slotsLeft > 0 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
            }`}>
              {slotsLeft > 0 ? `${slotsLeft} of ${currentChef.weeklySlotCapacity} open` : 'SOLD OUT (Hidden)'}
            </span>
          </div>
        </div>

        {/* Master Screen Layout: WhatsApp Phone Simulator + Kitchen Operations Board */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Simulated WhatsApp Interface (Left 6 cols) */}
          <div className="lg:col-span-6 flex flex-col rounded-2xl border border-stone-800 bg-[#0b141a] shadow-2xl overflow-hidden max-w-lg mx-auto w-full">
            
            {/* WhatsApp Header Bar */}
            <div className="flex items-center justify-between bg-[#202c33] px-4 py-3 border-b border-stone-800 text-stone-200">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-full overflow-hidden border border-emerald-500/40 bg-stone-800">
                  <img
                    src={currentChef.avatar}
                    alt={currentChef.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-stone-100 flex items-center gap-1.5">
                    <span>Batch & Hearth Manager Bot</span>
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono">
                    Online (Automated Line Assistant)
                  </div>
                </div>
              </div>

              <div className="text-stone-400 text-xs font-mono">
                WhatsApp Cloud
              </div>
            </div>

            {/* WhatsApp Message Body */}
            <div className="flex-1 p-4 space-y-4 min-h-[460px] overflow-y-auto bg-[#0b141a] text-xs">
              
              {/* Bot Greeting */}
              <div className="flex flex-col items-start">
                <div className="max-w-[85%] rounded-lg bg-[#202c33] p-3 text-stone-200 shadow leading-relaxed">
                  <p>
                    👋 Good morning <strong>{currentChef.name}</strong>. You have <strong>{slotsLeft} slots remaining</strong> for this upcoming weekend.
                  </p>
                  <p className="mt-1 text-[11px] text-stone-400">
                    Council hygiene: Verified FSA {currentChef.councilRegistrationNo}.
                  </p>
                </div>
                <span className="text-[9px] text-stone-500 mt-1 ml-1">08:00 AM</span>
              </div>

              {/* Incoming Catering Request Ping */}
              {pendingOrdersForChef.length > 0 ? (
                pendingOrdersForChef.map((order) => (
                  <div key={order.id} className="flex flex-col items-start space-y-2">
                    <div className="max-w-[90%] rounded-lg bg-[#202c33] p-3.5 text-stone-100 shadow border-l-4 border-amber-500">
                      <div className="flex items-center justify-between text-[11px] text-amber-400 font-mono mb-1">
                        <span>NEW CATERING PING</span>
                        <span>{order.specSheet.eventDate}</span>
                      </div>
                      
                      <p className="font-semibold text-stone-100 text-sm mt-1">
                        "{order.rawRequestPrompt}"
                      </p>

                      <div className="mt-2 space-y-1 text-[11px] text-stone-300 bg-stone-900/60 p-2.5 rounded">
                        <div>• Portions: <strong className="text-stone-100">{order.specSheet.portionCount} guests</strong></div>
                        <div>• Total Quote: <strong className="text-stone-100">£{order.specSheet.financials.totalQuote.toFixed(2)}</strong></div>
                        <div>• 50% Escrow Deposit: <strong className="text-emerald-400">£{order.specSheet.financials.escrowDeposit50Pct.toFixed(2)} LOCKED</strong></div>
                        <div>• Handover: <strong className="text-stone-100">{order.specSheet.fulfillmentType} ({order.specSheet.deliveryTimeWindow})</strong></div>
                        <div>• Allergens: <strong className="text-rose-300">{order.specSheet.declaredAllergies.join(', ')}</strong></div>
                      </div>

                      <div className="mt-3 text-[11px] text-stone-300 font-medium">
                        You have <strong>{slotsLeft} slots left</strong> this weekend. Do you accept this order?
                      </div>

                      {/* Accept / Decline Action Buttons inside simulated WhatsApp */}
                      <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-stone-800">
                        <button
                          onClick={() => handleAccept(order.id)}
                          className="rounded bg-emerald-600 py-2 px-3 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Accept & Book Slot</span>
                        </button>
                        <button
                          onClick={() => handleDecline(order.id)}
                          className="rounded bg-stone-800 py-2 px-3 text-xs font-semibold text-stone-300 hover:bg-rose-900/60 hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Decline Order</span>
                        </button>
                      </div>
                    </div>
                    <span className="text-[9px] text-stone-500 ml-1">09:32 AM</span>
                  </div>
                ))
              ) : (
                <div className="rounded border border-stone-800/80 bg-[#202c33]/60 p-4 text-center text-xs text-stone-400">
                  <Clock className="h-5 w-5 text-stone-500 mx-auto mb-1.5" />
                  No pending catering requests right now. When a buyer submits an inquiry, the bot pings you here!
                </div>
              )}

              {/* Accepted Order Confirmation Message */}
              {acceptedOrdersForChef.length > 0 && (
                <div className="flex flex-col items-start space-y-1">
                  <div className="max-w-[85%] rounded-lg bg-[#005c4b] p-3 text-white shadow leading-relaxed">
                    <p className="font-semibold text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-200" />
                      Order Accepted & Deposit Secured!
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-100">
                      £32.50 non-refundable ingredient deposit is locked in Stripe Escrow. We have dispatched pickup instructions to the buyer and locked your kitchen schedule.
                    </p>
                    <div className="mt-2 pt-2 border-t border-emerald-400/30 text-[10px] text-emerald-200">
                      Kitchen capacity updated: {slotsLeft} slots remaining.
                    </div>
                  </div>
                  <span className="text-[9px] text-stone-500 ml-1">09:35 AM</span>
                </div>
              )}

            </div>

            {/* WhatsApp Fake Input bar */}
            <div className="bg-[#202c33] p-2.5 flex items-center gap-2 border-t border-stone-800 text-xs text-stone-400">
              <span className="flex-1 bg-[#2a3942] rounded-lg px-3 py-2 text-stone-400">
                Type 'Accept', 'Decline', or adjust pickup time...
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
                <MessageSquare className="h-4 w-4" />
              </div>
            </div>

          </div>

          {/* Right Column: Kitchen Prep List & Structured JSON Specs (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* View Switcher Tabs */}
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveTab('preplist');
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === 'preplist'
                      ? 'bg-amber-500 text-stone-950'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  Kitchen Prep Checklist
                </button>
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveTab('json');
                  }}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                    activeTab === 'json'
                      ? 'bg-amber-500 text-stone-950'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <FileCode className="h-3.5 w-3.5" />
                  <span>Structured JSON Ticket</span>
                </button>
              </div>

              <span className="text-xs font-mono text-stone-400">
                {currentChef.brandName}
              </span>
            </div>

            {activeTab === 'preplist' ? (
              <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-medium text-stone-100">
                      Automated Kitchen Prep Schedule
                    </h3>
                    <p className="text-xs text-stone-400">
                      Generated directly from the conversational order ticket so chefs never miss a step.
                    </p>
                  </div>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-mono font-medium text-emerald-400 border border-emerald-500/20">
                    Auto-Dispatched
                  </span>
                </div>

                <div className="space-y-3">
                  {currentChef.specialtyDishes[0] && (
                    <div className="rounded-lg border border-stone-800 bg-stone-950 p-4">
                      <div className="text-xs font-semibold text-amber-400 font-mono mb-2">
                        T-48 HOURS: SOURCING & BASE PREP
                      </div>
                      <div className="text-xs text-stone-300 leading-relaxed">
                        • Purchase Grade-A unsalted butter, organic eggs, unbleached flour.<br />
                        • Pre-measure Swiss meringue sugar bases.<br />
                        • Verify allergen sanitation: Deep wipe counter with sanitized chlorine solution.
                      </div>
                    </div>
                  )}

                  <div className="rounded-lg border border-stone-800 bg-stone-950 p-4">
                    <div className="text-xs font-semibold text-amber-400 font-mono mb-2">
                      T-24 HOURS: PRIMARY PRODUCTION
                    </div>
                    <div className="text-xs text-stone-300 leading-relaxed">
                      • Bake bottom and top tiers at 350°F (175°C). Level crowns.<br />
                      • Whip navy galaxy buttercream; add natural spirulina & butterfly pea flower extract.<br />
                      • Chill crumb-coated tiers overnight at &lt; 4°C in monitored commercial fridge.
                    </div>
                  </div>

                  <div className="rounded-lg border border-stone-800 bg-stone-950 p-4">
                    <div className="text-xs font-semibold text-amber-400 font-mono mb-2">
                      T-4 HOURS: FINISHING & HANDOVER
                    </div>
                    <div className="text-xs text-stone-300 leading-relaxed">
                      • Dowel internal tiers and hand-pipe edible gold constellation details.<br />
                      • Place in heavy-duty reinforced cake transporter box with allergen safety sticker.<br />
                      • Log fridge handover temperature (4.2°C) in food hygiene ledger.
                    </div>
                  </div>
                </div>

                {/* Allergen Sticker Proof */}
                <div className="rounded border border-amber-500/30 bg-amber-500/5 p-3.5 text-xs text-stone-300">
                  <div className="font-semibold text-amber-400 text-xs mb-1">
                    Statutory UK Food Standards Labeling (Natasha’s Law Compliant)
                  </div>
                  <p className="text-[11px] text-stone-400">
                    Batch & Hearth automatically prints / PDFs the required ingredient disclosure sticker with all 14 statutory allergens highlighted in bold for the client box.
                  </p>
                </div>
              </div>
            ) : (
              /* Structured JSON Payload Ticket */
              <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 shadow-xl font-mono text-xs">
                <div className="flex items-center justify-between text-stone-400 mb-3 border-b border-stone-800 pb-2">
                  <span className="text-amber-400 font-semibold">Make.com / Supabase Webhook Payload</span>
                  <span className="text-[11px]">application/json</span>
                </div>
                <pre className="text-emerald-400 bg-black/60 p-4 rounded-lg overflow-x-auto text-[11px] leading-relaxed max-h-96">
{JSON.stringify({
  event: "order.spec_extracted_and_escrow_locked",
  ticket_id: "TKT-2026-8821",
  chef_id: currentChef.id,
  chef_name: currentChef.name,
  council_fsa_reg: currentChef.councilRegistrationNo,
  buyer: {
    name: "David K.",
    contact_phone: "+44 7700 900142",
    fulfillment: "collection"
  },
  spec_sheet: {
    servings: 15,
    event_timestamp: "2026-10-10T14:00:00Z",
    theme: "space_cosmos",
    declared_allergens: ["gluten", "milk"],
    total_quote_gbp: 65.00,
    escrow_deposit_gbp: 32.50,
    balance_on_handover_gbp: 32.50,
    escrow_status: "locked_in_stripe",
    active_slots_remaining_after_booking: slotsLeft
  }
}, null, 2)}
                </pre>
              </div>
            )}

            {/* Quick Slot Adjustment Controls */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-stone-200 text-xs">
                    Kitchen Capacity Override
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Adjust booked slots to test automatic marketplace hiding behavior.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateChefSlots(currentChef.id, Math.max(0, currentChef.bookedSlotsThisWeek - 1))}
                    className="h-7 w-7 rounded bg-stone-800 text-stone-200 hover:bg-stone-700 flex items-center justify-center font-mono text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-xs font-bold text-stone-100 px-2">
                    {currentChef.bookedSlotsThisWeek} / {currentChef.weeklySlotCapacity}
                  </span>
                  <button
                    onClick={() => onUpdateChefSlots(currentChef.id, Math.min(currentChef.weeklySlotCapacity, currentChef.bookedSlotsThisWeek + 1))}
                    className="h-7 w-7 rounded bg-stone-800 text-stone-200 hover:bg-stone-700 flex items-center justify-center font-mono text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
