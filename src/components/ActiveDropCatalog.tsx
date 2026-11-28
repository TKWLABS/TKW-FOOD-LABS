import React, { useState } from 'react';
import { MealKitDrop, PreOrderBooking } from '../types/soupDrop';
import { checkDhlZone } from '../data/soupDropData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Flame, 
  Clock, 
  Truck, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Package, 
  Layers, 
  CreditCard, 
  AlertTriangle,
  Lock,
  ArrowRight,
  Info
} from 'lucide-react';

interface ActiveDropCatalogProps {
  activeDrop: MealKitDrop;
  nextWeekDrop?: MealKitDrop;
  onPreOrderSubmitted: (booking: PreOrderBooking) => void;
  isCheckoutOpen: boolean;
  onCloseCheckout: () => void;
  onOpenCheckout: () => void;
}

export const ActiveDropCatalog: React.FC<ActiveDropCatalogProps> = ({
  activeDrop,
  nextWeekDrop,
  onPreOrderSubmitted,
  isCheckoutOpen,
  onCloseCheckout,
  onOpenCheckout
}) => {
  // Pre-Order Modal State
  const [customerName, setCustomerName] = useState<string>('Alex Thorne');
  const [customerEmail, setCustomerEmail] = useState<string>('alex.thorne@gmail.com');
  const [customerPhone, setCustomerPhone] = useState<string>('+44 7700 900224');
  const [postcode, setPostcode] = useState<string>('SW1A 1AA');
  const [addressLine, setAddressLine] = useState<string>('Flat 4B, 10 Downing Way, London');
  const [quantity, setQuantity] = useState<number>(1);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [paypalSuccessNotice, setPaypalSuccessNotice] = useState<string | null>(null);

  const remainingKits = Math.max(0, activeDrop.totalKitCap - activeDrop.kitsBooked);
  const percentClaimed = Math.round((activeDrop.kitsBooked / activeDrop.totalKitCap) * 100);

  // Instant DHL Postcode check
  const dhlCheck = checkDhlZone(postcode);

  const handleExecutePayPalOneClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dhlCheck.nextDayEligible) {
      alert("Please enter a valid UK Mainland postcode for DHL Next Day Delivery.");
      return;
    }

    setIsProcessingPayment(true);
    kitchenAudio.playStepComplete();

    setTimeout(() => {
      kitchenAudio.playTimerBell();
      setIsProcessingPayment(false);

      const newBooking: PreOrderBooking = {
        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
        dropId: activeDrop.id,
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress: {
          line1: addressLine,
          city: 'London',
          ukPostcode: postcode.toUpperCase()
        },
        quantityKits: quantity,
        totalGbp: activeDrop.priceGbp * quantity,
        paymentMethod: 'PayPal 1-Click Express',
        paypalTransactionId: `PP-TXN-${Math.floor(10000000 + Math.random() * 90000000)}UK`,
        bookingTimestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        dhlTrackingNumber: `DHL-UK-${Math.floor(8800000 + Math.random() * 99999)}`,
        dhlCourierStatus: 'Manifest Created',
        temperatureCompliance: 'Woolcool 48h Thermal Liner + Sub-Zero Gel Packs (<3.8°C Target)'
      };

      onPreOrderSubmitted(newBooking);
      setPaypalSuccessNotice(`Pre-Order Locked! Your ${quantity}x kit is guaranteed for Friday. DHL tracking has been generated.`);
      setTimeout(() => {
        setPaypalSuccessNotice(null);
        onCloseCheckout();
      }, 2200);
    }, 1200);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>The Zero-Waste Drop Model</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Pre-Book First, Cook Once Paid</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>UK-Wide DHL Next Day</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            This Week’s Chef Drop & Live Scarcity Gauge
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            We never cook food hoping someone walks in and buys it. Pre-orders close Wednesday at midnight; we order exact ingredients for Thursday batching, pack them in eco-friendly Woolcool thermal insulation, and DHL delivers to your door on Friday.
          </p>
        </div>

        {/* Scarcity Gauge Banner */}
        <div className="mt-8 rounded-xl border border-amber-500/40 bg-stone-950 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold">
                  Live Production Batch Meter
                </span>
                <span className="text-stone-600">·</span>
                <span className="text-xs text-stone-400">Strict Cap of {activeDrop.totalKitCap} Kits</span>
              </div>
              <div className="mt-1 text-lg sm:text-xl font-serif text-stone-100">
                Only <strong className="text-amber-400 font-mono">{remainingKits} kits left</strong> for Friday Delivery
              </div>
            </div>

            {/* Cutoff Clock Indicator */}
            <div className="rounded-lg border border-stone-800 bg-stone-900/80 px-4 py-2.5 text-right shrink-0">
              <span className="text-[11px] font-mono text-stone-400 block">Pre-Order Cutoff:</span>
              <span className="text-xs font-bold text-rose-400 flex items-center justify-end gap-1.5 mt-0.5">
                <Clock className="h-3.5 w-3.5" />
                <span>{activeDrop.cutoffLabel}</span>
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-3 w-full rounded-full bg-stone-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-500"
                style={{ width: `${percentClaimed}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-stone-400 font-mono">
              <span>{activeDrop.kitsBooked} Pre-Paid & Locked</span>
              <span>{percentClaimed}% of Kitchen Capacity Claimed</span>
            </div>
          </div>
        </div>

        {/* Main Product Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Visual Asset & Inclusions (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Visual Photo Card */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 overflow-hidden shadow-2xl relative">
              <div className="aspect-[4/3] w-full relative bg-stone-900">
                <img
                  src={activeDrop.heroImage}
                  alt={activeDrop.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-stone-950 shadow-md">
                  ★ Active Weekly Drop
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs font-mono text-amber-400 font-semibold">
                    UK-Wide DHL Next Day Tracked 24 Included
                  </div>
                  <h2 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
                    {activeDrop.title}
                  </h2>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm text-stone-300 leading-relaxed">
                  {activeDrop.description}
                </p>

                <div className="mt-4 rounded-lg border border-stone-800 bg-stone-900/60 p-3.5 text-xs text-stone-400 flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Why it's zero-waste:</strong> {activeDrop.chefNotes}
                  </span>
                </div>
              </div>
            </div>

            {/* What's Inside the Box Card */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-6 shadow-xl">
              <div className="flex items-center gap-2 border-b border-stone-800 pb-3 mb-4">
                <Package className="h-4 w-4 text-amber-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  What Comes in Your Chilled Parcel
                </h3>
              </div>

              <div className="space-y-3">
                {activeDrop.whatIsInside.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-stone-800 bg-stone-950 p-3.5 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-stone-200">{item.item}</span>
                      <span className="text-[11px] text-stone-400 block mt-0.5">{item.packaging}</span>
                    </div>
                    <span className="rounded bg-amber-500/10 px-2 py-0.5 text-amber-400 font-mono text-[11px] self-start sm:self-center shrink-0">
                      {item.qty}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Finishing Steps (8 Min Kitchen Prep) */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-6 shadow-xl">
              <div className="flex items-center gap-2 border-b border-stone-800 pb-3 mb-4">
                <Flame className="h-4 w-4 text-rose-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  Simple 8-Minute Finishing Instructions
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                {activeDrop.finishingSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 rounded border border-stone-800 bg-stone-950 p-3">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 font-mono text-[11px] font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-stone-300 leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Pre-Order Pricing, DHL Logistics & PayPal 1-Click (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Pricing & 1-Click Action Card */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-2xl">
              <div className="flex items-baseline justify-between border-b border-stone-800 pb-4">
                <div>
                  <div className="text-xs text-stone-400">Pre-Order Price Per Kit:</div>
                  <div className="font-mono text-3xl font-bold text-stone-100">
                    £{activeDrop.priceGbp.toFixed(2)}
                  </div>
                </div>
                <span className="text-xs text-amber-400 font-medium">
                  {activeDrop.servesDescription}
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>DHL Next Day Delivery included across UK mainland</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Woolcool 48h thermal liner & sub-zero ice packs (&lt;4°C guarantee)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Pre-orders close Wednesday 23:59 (no food wasted)</span>
                </div>
              </div>

              {/* 1-Click PayPal Express Button */}
              <div className="mt-6 pt-4 border-t border-stone-800">
                <button
                  onClick={() => {
                    kitchenAudio.playActionNotice();
                    onOpenCheckout();
                  }}
                  className="w-full rounded-xl bg-[#ffc439] hover:bg-[#f4bb34] text-[#003087] font-bold py-3.5 px-4 text-sm shadow-lg flex items-center justify-center gap-2.5 transition-transform active:scale-[0.98] cursor-pointer"
                >
                  <CreditCard className="h-4 w-4" />
                  <span>1-Click PayPal Pre-Book (£{activeDrop.priceGbp.toFixed(2)})</span>
                </button>
                <div className="text-center text-[11px] text-stone-400 mt-2 flex items-center justify-center gap-1">
                  <Lock className="h-3 w-3 text-stone-500" />
                  <span>Biometric FaceID / 1-Tap checkout · Verified UK Address Pulled</span>
                </div>
              </div>

              {/* Natasha's Law Allergen Transparency */}
              <div className="mt-5 rounded-lg border border-stone-800 bg-stone-950 p-3 text-[11px]">
                <span className="text-stone-400 block mb-1">Declared UK Allergens:</span>
                <div className="flex flex-wrap gap-1">
                  {activeDrop.declaredAllergens.map((alg, i) => (
                    <span key={i} className="rounded bg-rose-500/10 px-2 py-0.5 text-rose-300 font-medium border border-rose-500/20">
                      {alg}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Courier Timeline Card */}
            <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-5 shadow-xl text-xs space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-mono uppercase tracking-wider text-[11px]">
                <Truck className="h-4 w-4" />
                <span>Nationwide Transit Timeline</span>
              </div>

              <div className="space-y-2.5 text-stone-300">
                <div className="border-l-2 border-amber-500 pl-3">
                  <span className="text-stone-400 block text-[10px] font-mono">WEDNESDAY 23:59</span>
                  <span className="font-semibold text-stone-200">Pre-Order Window Closes</span>
                  <p className="text-[11px] text-stone-400 mt-0.5">Exact ingredient batching generated; zero surplus purchased.</p>
                </div>
                <div className="border-l-2 border-blue-500 pl-3">
                  <span className="text-stone-400 block text-[10px] font-mono">THURSDAY 14:00</span>
                  <span className="font-semibold text-stone-200">Batch Cook, Blast Chill & DHL Handover</span>
                  <p className="text-[11px] text-stone-400 mt-0.5">Chilled to 2°C, packed in insulated wool, DHL courier collects from kitchen.</p>
                </div>
                <div className="border-l-2 border-emerald-500 pl-3">
                  <span className="text-stone-400 block text-[10px] font-mono">FRIDAY DAYTIME</span>
                  <span className="font-semibold text-stone-200">Delivered Across Mainland UK</span>
                  <p className="text-[11px] text-stone-400 mt-0.5">DHL Next Day delivery with real-time SMS/WhatsApp tracking link.</p>
                </div>
              </div>
            </div>

            {/* Sneak Peek Next Week Drop */}
            {nextWeekDrop && (
              <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 shadow-lg">
                <div className="flex items-center justify-between text-xs text-stone-400 mb-2">
                  <span className="font-mono uppercase tracking-wider text-amber-400">Next Week's Menu Drop</span>
                  <span className="text-[11px]">Opens Sunday 18:00</span>
                </div>
                <h4 className="font-serif text-base font-semibold text-stone-100">
                  {nextWeekDrop.title}
                </h4>
                <p className="mt-1 text-xs text-stone-400 leading-snug">
                  {nextWeekDrop.subtitle}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-stone-800">
                  <span className="font-mono text-stone-300 font-medium">£{nextWeekDrop.priceGbp.toFixed(2)} per kit</span>
                  <span className="text-amber-400 text-[11px]">Strict 35-kit limit</span>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* 1-Click PayPal Express Pre-Book Modal */}
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <div className="w-full max-w-lg rounded-2xl border border-stone-800 bg-stone-950 p-6 sm:p-7 shadow-2xl relative">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="rounded bg-[#0070ba] px-2 py-0.5 text-xs font-bold text-white">
                    PayPal
                  </div>
                  <span className="text-xs font-semibold text-stone-200">
                    Express 1-Click Pre-Booking
                  </span>
                </div>
                <button
                  onClick={onCloseCheckout}
                  className="text-stone-400 hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              {paypalSuccessNotice ? (
                <div className="my-8 text-center space-y-3">
                  <CheckCircle2 className="h-12 w-12 text-emerald-400 mx-auto animate-bounce" />
                  <h3 className="font-serif text-xl font-medium text-stone-100">
                    Pre-Order Confirmed & Paid!
                  </h3>
                  <p className="text-xs text-stone-300 max-w-md mx-auto">
                    {paypalSuccessNotice}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleExecutePayPalOneClick} className="mt-4 space-y-4 text-xs">
                  
                  {/* Order Summary */}
                  <div className="rounded-lg border border-stone-800 bg-stone-900/80 p-3.5">
                    <div className="flex justify-between font-medium text-stone-200">
                      <span>{activeDrop.title}</span>
                      <span className="font-mono">£{activeDrop.priceGbp.toFixed(2)}</span>
                    </div>
                    <div className="text-[11px] text-stone-400 mt-1">
                      Nationwide DHL Next Day Tracked 24 · Delivery Friday
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-between">
                    <span className="text-stone-300 font-medium">Quantity of Meal Kits:</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="h-7 w-7 rounded bg-stone-800 text-stone-200 hover:bg-stone-700 flex items-center justify-center font-mono"
                      >
                        -
                      </button>
                      <span className="font-mono text-sm font-bold text-stone-100 px-2">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.min(remainingKits, quantity + 1))}
                        className="h-7 w-7 rounded bg-stone-800 text-stone-200 hover:bg-stone-700 flex items-center justify-center font-mono"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Customer Information (Simulated Biometric Address Fetch) */}
                  <div className="rounded-lg border border-stone-800 bg-stone-900/50 p-3.5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-stone-400">
                      <span className="font-medium text-stone-300">PayPal Verified Shipping Address:</span>
                      <span className="text-amber-400 font-mono">1-Tap Synced</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-0.5">Name</label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-0.5">Mobile Phone (for DHL SMS)</label>
                        <input
                          type="text"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] text-stone-400 mb-0.5">Address Line</label>
                      <input
                        type="text"
                        value={addressLine}
                        onChange={(e) => setAddressLine(e.target.value)}
                        className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-stone-400 mb-0.5">UK Delivery Postcode</label>
                      <input
                        type="text"
                        value={postcode}
                        onChange={(e) => setPostcode(e.target.value)}
                        placeholder="e.g. BS8 4HG, M3 2NW, SW1A 1AA"
                        className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs font-mono uppercase text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    {/* Instant DHL Zone Validation Feedback */}
                    <div className={`p-2.5 rounded text-[11px] leading-relaxed border ${
                      dhlCheck.nextDayEligible
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}>
                      <div className="font-semibold flex items-center gap-1.5">
                        <Truck className="h-3.5 w-3.5" />
                        <span>{dhlCheck.zone}</span>
                      </div>
                      <div className="mt-0.5 text-stone-300">
                        {dhlCheck.thermalAdvice}
                      </div>
                    </div>
                  </div>

                  {/* Total & Biometric Pay Button */}
                  <div className="pt-2">
                    <div className="flex justify-between items-center text-sm font-bold text-stone-100 mb-3">
                      <span>Total Pre-Booking Amount:</span>
                      <span className="font-mono text-base text-amber-400">
                        £{(activeDrop.priceGbp * quantity).toFixed(2)}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessingPayment || !dhlCheck.nextDayEligible}
                      className="w-full rounded-xl bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold py-3.5 px-4 text-xs shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {isProcessingPayment ? (
                        <span>Processing PayPal One-Touch...</span>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" />
                          <span>Pay with 1-Click PayPal (£{(activeDrop.priceGbp * quantity).toFixed(2)})</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
