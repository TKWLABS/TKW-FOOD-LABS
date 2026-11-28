import React, { useState } from 'react';
import { PreOrderBooking, MealKitDrop } from '../types/soupDrop';
import { kitchenAudio } from '../services/audioChimes';
import { 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  Flame, 
  Clock, 
  Truck, 
  MessageSquare, 
  Smartphone, 
  AlertOctagon,
  Sparkles,
  ArrowRight,
  ChefHat,
  Sliders,
  ShieldCheck,
  Star,
  MapPin,
  MessageCircle,
  Award
} from 'lucide-react';

interface FrontOfHouseViewProps {
  activeDrop: MealKitDrop;
  onPreOrder: (booking: PreOrderBooking) => void;
  soldCount: number;
  totalCap: number;
  onSimulateSoldOutToggle: () => void;
  availableDrops?: MealKitDrop[];
  onSelectDrop?: (drop: MealKitDrop) => void;
}

export const FrontOfHouseView: React.FC<FrontOfHouseViewProps> = ({
  activeDrop,
  onPreOrder,
  soldCount,
  totalCap,
  onSimulateSoldOutToggle,
  availableDrops = [],
  onSelectDrop
}) => {
  const [isPaypalModalOpen, setIsPaypalModalOpen] = useState<boolean>(false);
  const [isFaceIdScanning, setIsFaceIdScanning] = useState<boolean>(false);
  const [paymentSuccess, setPaymentSuccess] = useState<boolean>(false);

  // Simulated buyer profile auto-filled by PayPal biometric token
  const [buyerName, setBuyerName] = useState<string>('Jordan Ellis');
  const [buyerPostcode, setBuyerPostcode] = useState<string>('BS8 4HG');
  const [buyerAddress, setBuyerAddress] = useState<string>('14 Clifton Down Road, Bristol');
  const [buyerPhone, setBuyerPhone] = useState<string>('+44 7911 234567');

  const remaining = Math.max(0, totalCap - soldCount);
  const isSoldOut = remaining <= 0;

  const handleTriggerPayPal = () => {
    if (isSoldOut) {
      kitchenAudio.playActionNotice();
      return;
    }
    kitchenAudio.playStepComplete();
    setIsPaypalModalOpen(true);
    setPaymentSuccess(false);
  };

  const handleConfirmFaceIdPay = () => {
    setIsFaceIdScanning(true);
    kitchenAudio.playStepComplete();

    setTimeout(() => {
      setIsFaceIdScanning(false);
      setPaymentSuccess(true);
      kitchenAudio.playTimerBell();

      const newBooking: PreOrderBooking = {
        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
        dropId: activeDrop.id,
        customerName: buyerName,
        customerEmail: `${buyerName.toLowerCase().replace(' ', '.')}@gmail.com`,
        customerPhone: buyerPhone,
        shippingAddress: {
          line1: buyerAddress,
          city: 'Bristol',
          ukPostcode: buyerPostcode
        },
        quantityKits: 1,
        totalGbp: activeDrop.priceGbp,
        paymentMethod: 'PayPal 1-Click Express',
        paypalTransactionId: `PP-TXN-${Math.floor(10000000 + Math.random() * 90000000)}UK`,
        bookingTimestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        dhlTrackingNumber: `DHL-UK-${Math.floor(8800000 + Math.random() * 99999)}`,
        dhlCourierStatus: 'Manifest Created',
        temperatureCompliance: 'Woolcool 48h Chilled'
      };

      onPreOrder(newBooking);

      setTimeout(() => {
        setIsPaypalModalOpen(false);
        setPaymentSuccess(false);
      }, 2000);
    }, 1200);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Chef-to-Chef Introduction Banner */}
        <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 sm:p-6 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                <span>Front of House</span>
                <span className="text-stone-600">·</span>
                <span>Zero Shopping Carts · Zero Address Forms</span>
              </div>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
                What the Customer Sees on Their Phone
              </h1>
              <p className="mt-1.5 text-xs text-stone-300 max-w-2xl leading-relaxed">
                They get your text on Monday, tap one single button to pay with FaceID, and PayPal hands their verified UK delivery address straight to your prep sheet. No carts, no passwords, no friction.
              </p>

              {/* Chef Formula Swap & Costing Notice */}
              <div className="mt-3 inline-flex items-center gap-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200">
                <ChefHat className="h-4 w-4 text-amber-400 shrink-0" />
                <span className="leading-snug">
                  <strong>Chef Note:</strong> "Chefs, these soups have been costed out, but feel free to use your own favourites and swap or change each dish."
                </span>
              </div>
            </div>

            {/* Guardrail Simulator Button */}
            <div className="shrink-0 flex items-center gap-2">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onSimulateSoldOutToggle();
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                  isSoldOut
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20'
                }`}
              >
                {isSoldOut ? 'Reset Stock (Open Drops)' : 'Test Guardrail (Simulate 50/50 Sold Out)'}
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Layout: Monday Phone Message Preview + The Live Drop Landing Page */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Simulated Monday Phone Notification (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Step 1: The Monday 9:00 AM Text Alert
            </div>

            {/* Phone Screen Frame */}
            <div className="rounded-2xl border border-stone-800 bg-stone-950 p-4 shadow-2xl max-w-sm mx-auto">
              <div className="flex items-center justify-between text-[11px] text-stone-500 font-mono pb-3 border-b border-stone-800">
                <span>WhatsApp / SMS Blast</span>
                <span>Mon 09:00</span>
              </div>

              {/* The Text Bubble */}
              <div className="mt-4 rounded-xl bg-stone-900 border border-stone-800 p-4 text-xs text-stone-200 leading-relaxed shadow-md">
                <p className="font-semibold text-stone-100 flex items-center justify-between">
                  <span>🍲 This week's drop is live!</span>
                  <span className="text-[10px] font-mono text-amber-400">Next-Day UK</span>
                </p>
                <p className="mt-1.5 text-stone-300 font-serif text-sm">
                  "{activeDrop.title}"
                </p>
                <p className="mt-1 text-[11px] text-stone-400 line-clamp-2">
                  {activeDrop.subtitle}
                </p>
                <p className="mt-2 text-amber-400 font-semibold text-[11px]">
                  Only {activeDrop.totalKitCap} kits available for Friday nationwide DHL delivery. Pre-orders lock Wednesday at midnight.
                </p>
                <div className="mt-3 pt-2.5 border-t border-stone-800 text-[11px] text-stone-400 flex items-center justify-between">
                  <span>£{activeDrop.priceGbp.toFixed(2)} ({activeDrop.servesDescription.split('(')[0].trim()})</span>
                  <span className="text-amber-400 font-medium">Link below &darr;</span>
                </div>
              </div>

              {/* Tap Indicator */}
              <div className="mt-3 text-center text-[11px] text-stone-500 font-mono">
                Customer taps link &rarr; opens clean page on right &rarr;
              </div>
            </div>

            {/* How the Guardrail Works Callout */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/80 p-4 text-xs text-stone-300 space-y-2">
              <div className="font-semibold text-amber-400 flex items-center gap-1.5">
                <AlertOctagon className="h-4 w-4" />
                <span>The Kitchen Guardrail</span>
              </div>
              <p className="text-[11px] text-stone-400 leading-relaxed">
                If order #50 comes in while someone else is browsing, the system instantly blocks their payment and says: <em>"Sorry Chef, sold out for this week! Kitchen is at full capacity."</em> You never risk overbooking your domestic oven.
              </p>
            </div>
          </div>

          {/* Column 2: The Clean Mobile Drop Page (Right 7 cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-stone-800 bg-stone-950 overflow-hidden shadow-2xl space-y-4">
            
            {/* Drop Selection Tabs (if multiple available) */}
            {availableDrops && availableDrops.length > 1 && (
              <div className="p-4 bg-stone-900/80 border-b border-stone-800 flex items-center gap-2 overflow-x-auto text-xs">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider shrink-0 font-bold">
                  Select Drop:
                </span>
                {availableDrops.map((drop) => (
                  <button
                    key={drop.id}
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      onSelectDrop?.(drop);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      activeDrop.id === drop.id
                        ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                        : 'bg-stone-950 border border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <span>{drop.title.split(':')[0]}</span>
                    <span className="font-mono text-[10px] ml-1.5 opacity-80">£{drop.priceGbp.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Live Drop Header with Scarcity Badge */}
            <div className="relative aspect-[16/10] w-full bg-stone-900">
              <img
                src={activeDrop.heroImage}
                alt={activeDrop.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent" />
              
              {/* Floating Scarcity Badge */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full bg-stone-900/90 px-3 py-1 text-xs font-mono font-bold text-amber-400 border border-stone-700 backdrop-blur-md">
                  ★ Friday 24h Drop
                </span>

                {isSoldOut ? (
                  <span className="rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white shadow-lg flex items-center gap-1.5">
                    <AlertOctagon className="h-3.5 w-3.5" />
                    <span>SOLD OUT (Cap Reached)</span>
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-stone-950 shadow-lg flex items-center gap-1.5 animate-pulse">
                    <Flame className="h-3.5 w-3.5" />
                    <span>Only {remaining} kits left!</span>
                  </span>
                )}
              </div>

              {/* Title on Scrim */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-xs font-mono text-amber-400 font-semibold flex items-center gap-2">
                  <span>Delivered Nationwide Friday via DHL Next Day Tracked 24</span>
                </div>
                <h2 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
                  {activeDrop.title}
                </h2>
              </div>
            </div>

            {/* Credibility & Provenance Strip */}
            <div className="px-6 pt-3 flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3 text-[11px] text-stone-300 bg-stone-900/40">
              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="h-4 w-4" />
                <span>FSA Food Safety Registered Home Hub</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400 font-medium">
                <ChefHat className="h-4 w-4" />
                <span>Crafted by Chef TKW</span>
              </div>
              <div className="flex items-center gap-1.5 text-stone-300">
                <Truck className="h-3.5 w-3.5 text-amber-400" />
                <span>Woolcool 48h Chilled Courier Delivery</span>
              </div>
            </div>

            {/* Clean Details */}
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <span className="text-xs text-stone-400">Total Pre-Order Price (Includes DHL Tracked Delivery):</span>
                  <div className="font-mono text-3xl font-bold text-stone-100">
                    £{activeDrop.priceGbp.toFixed(2)}
                  </div>
                </div>
                <div className="text-right text-xs text-stone-400 font-mono">
                  <div>Feeds 2–4 people</div>
                  <div className="text-emerald-400 font-semibold mt-0.5">8 min warm-up at home</div>
                </div>
              </div>

              {/* What You Get in Dynamic Bullet Points from Active Drop */}
              <div className="space-y-2 text-xs text-stone-300">
                {activeDrop.whatIsInside.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-stone-100">{item.item}:</strong> {item.qty} ({item.packaging})
                    </span>
                  </div>
                ))}
              </div>

              {/* Chef Recipe Freedom & Costing Note */}
              <div className="rounded-xl border border-amber-500/30 bg-stone-900/90 p-3.5 space-y-1.5">
                <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
                  <ChefHat className="h-4 w-4" />
                  <span>Chef Culinary Freedom:</span>
                </div>
                <p className="text-stone-300 text-[11px] leading-relaxed italic">
                  "Chefs, these soups have been costed out, but feel free to use your own favourites and swap or change each dish."
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-stone-400 font-mono pt-1 border-t border-stone-800">
                  <Sliders className="h-3 w-3 text-amber-400" />
                  <span>Costed at 72% gross margin · Swap ingredients directly in your kitchen pull sheet</span>
                </div>
              </div>

              {/* Strict 100% Upfront Pre-Paid DHL Fulfillment Notice */}
              <div className="rounded-xl border border-stone-800 bg-stone-900/60 p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-200">
                  <Truck className="h-4 w-4 text-amber-400" />
                  <span>Nationwide DHL Chilled Overnight Delivery</span>
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Cooked to order Thursday morning, blast-chilled, packed with recyclable wool liners & sub-zero ice sheets, and delivered to your doorstep Friday before 16:00. 100% pre-paid: ingredients are only bought after customer payment is cleared.
                </p>
              </div>

              {/* The Action Button: 1-Click Biometric PayPal (Pre-Paid Only) */}
              <div className="pt-2">
                {isSoldOut ? (
                  <div className="rounded-xl border border-rose-900/60 bg-rose-950/30 p-4 text-center">
                    <div className="font-serif text-base font-semibold text-rose-300">
                      Sorry Chef, Sold Out for This Week!
                    </div>
                    <p className="text-xs text-stone-400 mt-1">
                      Our kitchen has hit the 50-kit oven limit. Next week's drop opens Sunday at 18:00.
                    </p>
                  </div>
                ) : (
                  <div>
                    <button
                      onClick={handleTriggerPayPal}
                      className="w-full rounded-xl bg-[#ffc439] hover:bg-[#f4bb34] text-[#003087] font-bold py-4 px-6 text-base shadow-xl flex items-center justify-center gap-3 transition-transform active:scale-[0.98] cursor-pointer"
                    >
                      <CreditCard className="h-5 w-5" />
                      <span>Pre-Order Kit (£{activeDrop.priceGbp.toFixed(2)}) · 1-Click Pay</span>
                    </button>
                    <div className="text-center text-[11px] text-stone-400 mt-2 flex items-center justify-center gap-1.5 font-mono">
                      <Lock className="h-3 w-3 text-amber-400" />
                      <span>1-Click TouchID/FaceID · No passwords · Delivery address synced automatically</span>
                    </div>
                  </div>
                )}
              </div>

              {/* What Early Tasters Said (Verified Pilot Reviews) */}
              <div className="space-y-2 pt-2 border-t border-stone-800">
                <div className="text-[11px] font-mono text-stone-400 uppercase tracking-wider font-semibold flex items-center justify-between">
                  <span>Customer Feedback</span>
                  <span className="text-amber-400 font-normal">⭐️ 5.0 Rating</span>
                </div>

                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-stone-900/60 border border-stone-800/80 text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-stone-200">Craig R. — Ayr</span>
                      <div className="flex text-amber-400">★★★★★</div>
                    </div>
                    <p className="text-stone-300 italic">
                      "Unbelievable depth of flavour. The char on the leeks cuts through the velvety stock. Felt like being in a Michelin bistro in my own dining room."
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-stone-900/60 border border-stone-800/80 text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-stone-200">Fiona M. — Glasgow Southside</span>
                      <div className="flex text-amber-400">★★★★★</div>
                    </div>
                    <p className="text-stone-300 italic">
                      "My husband thought I spent 6 hours cooking this from scratch. Thick, velvety, rich without being heavy. 10/10."
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Concierge with the Chef */}
              <div className="pt-2 text-center">
                <a
                  href="#whatsapp"
                  onClick={(e) => {
                    e.preventDefault();
                    kitchenAudio.playStepComplete();
                  }}
                  className="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Have an allergen or delivery question? Message Chef TKW on WhatsApp (+44 7911 234567)</span>
                </a>
              </div>

            </div>

          </div>

        </div>

        {/* 1-Click Biometric PayPal Popup Simulator */}
        {isPaypalModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <div className="w-full max-w-sm rounded-2xl border border-stone-800 bg-stone-950 p-6 shadow-2xl relative text-xs">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0070ba] text-sm">PayPal</span>
                  <span className="text-stone-300 text-[11px] font-mono">1-Click Express</span>
                </div>
                <button
                  onClick={() => setIsPaypalModalOpen(false)}
                  className="text-stone-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {paymentSuccess ? (
                <div className="my-8 text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto animate-bounce" />
                  <h3 className="font-serif text-lg font-medium text-stone-100">
                    Done! Order Locked in Kitchen
                  </h3>
                  <p className="text-stone-300 text-[11px] leading-relaxed">
                    £{activeDrop.priceGbp.toFixed(2)} paid. Address passed to chef's prep sheet. DHL tracking link arriving Friday morning.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  <div className="rounded-lg bg-stone-900 border border-stone-800 p-3">
                    <div className="text-stone-400 text-[10px] uppercase font-mono">Merchant</div>
                    <div className="font-semibold text-stone-100 text-xs mt-0.5">Cook & Sell from Home</div>
                    <div className="text-amber-400 font-mono font-bold mt-1 text-sm">£{activeDrop.priceGbp.toFixed(2)}</div>
                  </div>

                  {/* Auto-Fetched Address Display */}
                  <div className="rounded-lg bg-stone-900/60 border border-stone-800 p-3 space-y-1">
                    <div className="text-stone-400 text-[10px] font-mono">Shipping to saved PayPal address:</div>
                    <div className="font-medium text-stone-200 text-xs">{buyerName}</div>
                    <div className="text-stone-300 text-[11px]">{buyerAddress}</div>
                    <div className="font-mono text-emerald-400 text-[11px] font-bold">{buyerPostcode} (UK Mainland Next Day)</div>
                  </div>

                  {/* Biometric Trigger Button */}
                  <button
                    onClick={handleConfirmFaceIdPay}
                    disabled={isFaceIdScanning}
                    className="w-full rounded-xl bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold py-3 px-4 text-xs shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {isFaceIdScanning ? (
                      <span className="animate-pulse">Confirming FaceID / TouchID...</span>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        <span>Confirm with FaceID & Pre-Book (£{activeDrop.priceGbp.toFixed(2)})</span>
                      </>
                    )}
                  </button>

                  <div className="text-center text-[10px] text-stone-500 font-mono">
                    Zero typing required. PayPal passes address straight to DHL.
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
