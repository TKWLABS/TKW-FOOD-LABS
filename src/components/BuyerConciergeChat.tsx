import React, { useState } from 'react';
import { ChefProfile, MicroCateringOrder, OrderSpecSheet } from '../types/microCatering';
import { UK_STATUTORY_ALLERGENS } from '../data/microCateringData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Send, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Calendar, 
  MapPin, 
  Users, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  FileText,
  BadgeAlert
} from 'lucide-react';

interface BuyerConciergeChatProps {
  chefs: ChefProfile[];
  orders: MicroCateringOrder[];
  onOrderCreated: (newOrder: MicroCateringOrder) => void;
  onJumpToChefView: () => void;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  matchedChefIds?: string[];
  specSheetDraft?: Partial<OrderSpecSheet>;
  showDepositAction?: boolean;
}

export const BuyerConciergeChat: React.FC<BuyerConciergeChatProps> = ({
  chefs,
  orders,
  onOrderCreated,
  onJumpToChefView
}) => {
  const [inputText, setInputText] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: "👋 Welcome to Batch & Hearth! I'm your micro-catering concierge. Tell me what you're planning: date, guest count, cuisine or cake style, and rough budget. I'll match you with vetted local home chefs who have open oven slots this week.",
      timestamp: 'Just now'
    }
  ]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [selectedChefForDeposit, setSelectedChefForDeposit] = useState<ChefProfile | null>(null);
  const [currentSpecSheet, setCurrentSpecSheet] = useState<OrderSpecSheet | null>(null);
  const [depositPaymentComplete, setDepositPaymentComplete] = useState<boolean>(false);

  // Quick prompt presets
  const samplePrompts = [
    'I need a custom tiered birthday cake for 15 people this Saturday, theme is space, budget £60.',
    'Smoky Jollof rice party chafing set for 20 people in South London, budget £120.',
    'Royal Dum Biryani and kabab feast for 15 in North London this Sunday, budget £110.'
  ];

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    kitchenAudio.playStepComplete();
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsProcessing(true);

    // Simulate intelligent extraction and matching
    setTimeout(() => {
      kitchenAudio.playActionNotice();
      
      const lower = text.toLowerCase();
      let matchedChef: ChefProfile = chefs[0]; // default Maria
      let portionCount = 15;
      let targetDate = 'This Saturday, 2:00 PM';
      let theme = 'Space & Cosmos';
      let budget = 65;
      let foodDesc = 'Custom tiered space-themed celebration cake';

      if (lower.includes('jollof') || lower.includes('west african') || lower.includes('peckham')) {
        matchedChef = chefs.find((c) => c.id === 'chef-amara') || chefs[0];
        portionCount = 20;
        budget = 120;
        foodDesc = 'Signature Smoky Jollof Party Chafing Set with Suya beef & plantains';
        theme = 'West African Feast';
      } else if (lower.includes('biryani') || lower.includes('kabab') || lower.includes('islington')) {
        matchedChef = chefs.find((c) => c.id === 'chef-tariq') || chefs[0];
        portionCount = 15;
        budget = 110;
        foodDesc = 'Royal Dum Biryani & Charred Seekh Platter';
        theme = 'Heritage Feast';
      }

      // Check capacity of matched chef!
      const slotsLeft = matchedChef.weeklySlotCapacity - matchedChef.bookedSlotsThisWeek;
      const isChefAvailable = slotsLeft > 0;

      // Extract portions if found
      const portionsMatch = text.match(/(\d+)\s*(people|guests|portions|servings)/i);
      if (portionsMatch) {
        portionCount = parseInt(portionsMatch[1]);
      }

      const generatedSpec: OrderSpecSheet = {
        orderTicketId: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
        eventDate: targetDate,
        deliveryTimeWindow: '13:00 - 14:00',
        fulfillmentType: 'Kitchen Collection',
        postcodeOrAddress: `${matchedChef.area} (${matchedChef.postcodePrefix})`,
        portionCount,
        foodDescription: foodDesc,
        themeNotes: lower.includes('space') ? 'Space & astronomy theme, cosmic constellation piping' : 'Special neighborhood celebration',
        declaredAllergies: ['Gluten / Wheat', 'Dairy / Milk'],
        financials: {
          totalQuote: budget,
          escrowDeposit50Pct: budget * 0.5,
          balanceDueOnHandover: budget * 0.5,
          platformFeePct: 8
        },
        kitchenPrepChecklist: [
          'Source fresh organic dairy and stoneground flour (T-48h)',
          'Complete preliminary bake and blast chill base sponge (T-24h)',
          'Assemble tiers, pipe custom details, and seal in temperature-controlled catering box (T-4h)'
        ],
        allergenSafetySignoff: true,
        structuredJsonPayload: {
          event_type: 'micro_catering',
          category: matchedChef.cuisineTags[0],
          portions: portionCount,
          budget_gbp: budget,
          escrow_deposit_gbp: budget * 0.5,
          chef_id: matchedChef.id,
          fhrs_rating: matchedChef.hygieneRating,
          council_registration: matchedChef.councilRegistrationNo
        }
      };

      setCurrentSpecSheet(generatedSpec);

      const botReplyText = isChefAvailable
        ? `🎯 Matched with verified local creator ${matchedChef.name} (${matchedChef.brandName}) in ${matchedChef.area}! She has ${slotsLeft} open kitchen slots this weekend and holds a 5-Star Council Food Hygiene rating. Here is the structured order spec sheet extracted from your request:`
        : `⚠️ Found ${matchedChef.name}, but her kitchen is currently fully booked (0 slots remaining). Matching alternative available creators nearby...`;

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: botReplyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          matchedChefIds: [matchedChef.id],
          specSheetDraft: generatedSpec,
          showDepositAction: isChefAvailable
        }
      ]);

      setIsProcessing(false);
    }, 900);
  };

  const handleOpenDepositModal = (chef: ChefProfile, spec: OrderSpecSheet) => {
    setSelectedChefForDeposit(chef);
    setCurrentSpecSheet(spec);
  };

  const handleConfirmEscrowPayment = () => {
    if (!selectedChefForDeposit || !currentSpecSheet) return;
    kitchenAudio.playTimerBell();

    const newOrder: MicroCateringOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      buyerName: 'Public Buyer',
      buyerContact: '+44 7700 900881',
      rawRequestPrompt: currentSpecSheet.foodDescription,
      targetCategory: selectedChefForDeposit.cuisineTags[0],
      portionCount: currentSpecSheet.portionCount,
      targetDate: currentSpecSheet.eventDate,
      budgetBudgetPounds: currentSpecSheet.financials.totalQuote,
      status: 'Chef Pending',
      matchedChefId: selectedChefForDeposit.id,
      specSheet: currentSpecSheet,
      escrowDepositLocked: true,
      chefAccepted: false
    };

    onOrderCreated(newOrder);
    setDepositPaymentComplete(true);

    setMessages((prev) => [
      ...prev,
      {
        id: `bot-paid-${Date.now()}`,
        sender: 'bot',
        text: `🔒 50% Escrow Deposit of £${currentSpecSheet.financials.escrowDeposit50Pct.toFixed(2)} is securely locked in Stripe Escrow! A WhatsApp notification has been dispatched to ${selectedChefForDeposit.name}'s business manager line for immediate confirmation.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>Marketplace Pillar #1 & #2</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Conversational Concierge & Spec Extraction</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            The Public Buyer Concierge & Order Extractor
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Buyers hate static directory filters. They describe their event in natural language; our conversational pipeline parses portion counts, statutory allergens, and budgets into a structured order spec, matching vetted home kitchens with available oven slots.
          </p>
        </div>

        {/* Main Dual Grid: Chat Window + Matched Home Chefs Preview */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Chat Stream (Left 7 cols) */}
          <div className="lg:col-span-7 flex flex-col rounded-xl border border-stone-800 bg-stone-950 shadow-xl overflow-hidden min-h-[580px]">
            
            {/* Chat Header Bar */}
            <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-stone-200">
                  Batch & Hearth Catering Intake Bot
                </span>
                <span className="text-[11px] text-stone-400 font-mono hidden sm:inline">
                  (WhatsApp Cloud & Webflow Engine)
                </span>
              </div>
              <div className="text-[11px] text-amber-400 font-mono">
                FHRS 5-Star Guaranteed
              </div>
            </div>

            {/* Quick Prompt Pill / Button Bar */}
            <div className="border-b border-stone-800 bg-stone-900/40 p-3">
              <span className="text-[11px] text-stone-400 block mb-1.5 font-medium">
                Try asking for realistic micro-catering:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {samplePrompts.map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(prompt)}
                    className="text-left rounded border border-stone-700/60 bg-stone-850 px-2.5 py-1 text-[11px] text-stone-300 hover:border-amber-500/60 hover:text-white transition-colors cursor-pointer"
                  >
                    "{prompt.slice(0, 48)}..."
                  </button>
                ))}
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-stone-950 font-medium rounded-tr-none'
                        : 'border border-stone-800 bg-stone-900/90 text-stone-200 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Matched Chef Embedded Card in Bot Message */}
                    {msg.matchedChefIds && msg.matchedChefIds.length > 0 && (
                      <div className="mt-3 space-y-2 pt-2 border-t border-stone-800">
                        {msg.matchedChefIds.map((chefId) => {
                          const chef = chefs.find((c) => c.id === chefId);
                          if (!chef) return null;
                          const slotsLeft = chef.weeklySlotCapacity - chef.bookedSlotsThisWeek;

                          return (
                            <div
                              key={chef.id}
                              className="rounded-lg border border-stone-700/70 bg-stone-950 p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full overflow-hidden border border-amber-500/40 bg-stone-800 shrink-0">
                                  <img
                                    src={chef.avatar}
                                    alt={chef.name}
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold text-stone-100 text-sm">
                                      {chef.brandName}
                                    </span>
                                    <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
                                      ★ 5 FHRS
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-stone-400">
                                    {chef.name} · {chef.area} ({chef.postcodePrefix})
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 self-end sm:self-center">
                                <span className="text-[11px] font-mono text-amber-400 font-medium">
                                  {slotsLeft} slots open
                                </span>
                                {msg.showDepositAction && msg.specSheetDraft && (
                                  <button
                                    onClick={() => handleOpenDepositModal(chef, msg.specSheetDraft as OrderSpecSheet)}
                                    className="rounded bg-amber-500 px-3 py-1.5 text-xs font-semibold text-stone-950 hover:bg-amber-400 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                                  >
                                    View Spec & Lock Deposit
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <span className="mt-1 text-[10px] text-stone-400 font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {isProcessing && (
                <div className="flex items-center gap-2 text-xs text-stone-400 p-2">
                  <Sparkles className="h-4 w-4 text-amber-400 animate-spin" />
                  <span>Extracting spec sheet & verifying kitchen oven capacity...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="border-t border-stone-800 bg-stone-900/90 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="e.g. Birthday cake for 15 this Saturday, space theme, £60 budget..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-xs text-stone-100 placeholder:text-stone-400 focus:border-amber-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>

          </div>

          {/* Right Column: Live Order Spec Sheet Generator & Local Vetted Chefs (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Spec Sheet Card */}
            {currentSpecSheet ? (
              <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                      Structured Order Spec Sheet
                    </span>
                  </div>
                  <span className="font-mono text-xs text-stone-400">
                    {currentSpecSheet.orderTicketId}
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs">
                  <div>
                    <span className="text-stone-400 block text-[11px]">Food Description & Theme</span>
                    <span className="font-medium text-stone-100">{currentSpecSheet.foodDescription}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-800/80">
                    <div>
                      <span className="text-stone-400 block text-[11px]">Portion Count</span>
                      <span className="font-mono font-semibold text-stone-200">{currentSpecSheet.portionCount} guests</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[11px]">Event Timing</span>
                      <span className="font-medium text-stone-200">{currentSpecSheet.eventDate}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-stone-800/80">
                    <span className="text-stone-400 block text-[11px]">Allergens Declared</span>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {currentSpecSheet.declaredAllergies.map((alg, i) => (
                        <span key={i} className="rounded bg-rose-500/10 px-2 py-0.5 text-[10px] font-medium text-rose-300 border border-rose-500/20">
                          {alg}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 50% Escrow Safeguard Financials */}
                  <div className="rounded-lg border border-amber-500/30 bg-stone-950 p-3 mt-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-300">Total Catering Quote:</span>
                      <span className="font-mono font-bold text-stone-100">£{currentSpecSheet.financials.totalQuote.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs mt-1 text-amber-400 font-semibold">
                      <span className="flex items-center gap-1">
                        <Lock className="h-3 w-3" /> 50% Upfront Escrow Deposit:
                      </span>
                      <span className="font-mono">£{currentSpecSheet.financials.escrowDeposit50Pct.toFixed(2)}</span>
                    </div>
                    <div className="text-[10px] text-stone-400 mt-1 leading-snug">
                      Locks in ingredients; chef receives remaining 50% balance upon collection handover.
                    </div>
                  </div>
                </div>

                {/* Jump to Chef Line Button if an order was placed */}
                {depositPaymentComplete && (
                  <div className="mt-4 pt-3 border-t border-stone-800">
                    <button
                      onClick={onJumpToChefView}
                      className="w-full rounded bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Simulate Chef WhatsApp Response &rarr;</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-6 text-center text-xs text-stone-400">
                <FileText className="h-8 w-8 text-stone-600 mx-auto mb-2" />
                <p>Send a request in the chat to auto-generate a structured JSON order ticket.</p>
              </div>
            )}

            {/* Approved Local Creators Directory Card */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-5 shadow-lg">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-stone-300">
                    Approved Local Home Kitchens
                  </span>
                </div>
                <span className="text-[11px] text-stone-400 font-mono">
                  {chefs.length} Registered
                </span>
              </div>

              <div className="mt-3 space-y-3">
                {chefs.map((chef) => {
                  const slotsLeft = chef.weeklySlotCapacity - chef.bookedSlotsThisWeek;
                  const isFull = slotsLeft <= 0;

                  return (
                    <div
                      key={chef.id}
                      className={`rounded-lg border p-3 transition-colors ${
                        isFull
                          ? 'border-stone-800/60 bg-stone-950/40 opacity-75'
                          : 'border-stone-800 bg-stone-950'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-stone-100 text-xs">
                            {chef.brandName}
                          </div>
                          <div className="text-[11px] text-stone-400">
                            {chef.name} · {chef.area}
                          </div>
                        </div>

                        {isFull ? (
                          <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold text-rose-400 border border-rose-500/20 whitespace-nowrap">
                            Fully Booked (Hidden)
                          </span>
                        ) : (
                          <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20 whitespace-nowrap">
                            {slotsLeft} slots open
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] text-stone-400 border-t border-stone-800/80 pt-2">
                        <span>{chef.councilName.split(' ')[0]} Council Verified</span>
                        <span className="font-mono text-stone-300 font-medium">{chef.priceRange}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* 50% Escrow Deposit Safeguard Modal */}
        {selectedChefForDeposit && currentSpecSheet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="w-full max-w-lg rounded-2xl border border-stone-800 bg-stone-950 p-6 sm:p-7 shadow-2xl">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center gap-2 text-amber-400">
                  <Lock className="h-5 w-5" />
                  <h3 className="font-serif text-lg font-medium text-stone-100">
                    Escrow Deposit Safeguard
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedChefForDeposit(null)}
                  className="text-stone-400 hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs">
                <div className="rounded-lg border border-stone-800 bg-stone-900/80 p-3.5">
                  <div className="font-medium text-stone-200">{selectedChefForDeposit.brandName}</div>
                  <div className="text-stone-400 text-[11px] mt-0.5">{currentSpecSheet.foodDescription}</div>
                  <div className="mt-2 text-[11px] text-stone-400">
                    Event Date: <strong className="text-stone-200">{currentSpecSheet.eventDate}</strong> ({currentSpecSheet.portionCount} portions)
                  </div>
                </div>

                {/* Stripe Escrow Breakdown */}
                <div className="space-y-2 rounded-lg border border-amber-500/40 bg-amber-500/5 p-4">
                  <div className="flex justify-between text-stone-300">
                    <span>Total Custom Catering Quote:</span>
                    <span className="font-mono">£{currentSpecSheet.financials.totalQuote.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-amber-400 text-sm pt-2 border-t border-amber-500/20">
                    <span>50% Non-Refundable Escrow Deposit:</span>
                    <span className="font-mono">£{currentSpecSheet.financials.escrowDeposit50Pct.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-stone-400 text-[11px]">
                    <span>Remaining 50% Balance (Due upon handover):</span>
                    <span className="font-mono">£{currentSpecSheet.financials.balanceDueOnHandover.toFixed(2)}</span>
                  </div>
                </div>

                <div className="rounded border border-stone-800 bg-stone-900/40 p-3 text-[11px] text-stone-400 flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Why 50% Escrow?</strong> Home bakers buy fresh perishable ingredients (specialty flours, vanillas, berries) days in advance. The 50% deposit locks in ingredient costs to protect home chefs from last-minute client cancellations.
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-stone-800">
                <button
                  onClick={() => setSelectedChefForDeposit(null)}
                  className="rounded px-4 py-2 text-xs text-stone-400 hover:text-stone-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    handleConfirmEscrowPayment();
                    setSelectedChefForDeposit(null);
                  }}
                  className="inline-flex items-center gap-2 rounded bg-amber-500 px-5 py-2.5 text-xs font-semibold text-stone-950 hover:bg-amber-400 transition-colors shadow-md cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>Lock £{currentSpecSheet.financials.escrowDeposit50Pct.toFixed(2)} Deposit in Stripe Escrow</span>
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
