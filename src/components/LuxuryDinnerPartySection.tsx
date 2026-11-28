import React, { useState } from 'react';
import {
  CheckCircle2,
  UtensilsCrossed,
  ArrowRight,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  Truck,
  ThumbsUp
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';
import { LUXURY_DINNER_PARTY_6 } from '../data/labCatalogData';
import type { CustomerVoteChoice } from '../services/demandVoteService';

interface LuxuryDinnerPartySectionProps {
  onPreOrder: (title: string, price: number) => void;
  wouldBuyCount?: number;
  userVote?: CustomerVoteChoice;
  onVoteWouldBuy?: () => void;
}

export const LuxuryDinnerPartySection: React.FC<LuxuryDinnerPartySectionProps> = ({
  onPreOrder,
  wouldBuyCount = 0,
  userVote = null,
  onVoteWouldBuy
}) => {
  const [guestCount, setGuestCount] = useState<number>(6);
  const [showFullDetails, setShowFullDetails] = useState<boolean>(false);
  const [isCustomSubmitted, setIsCustomSubmitted] = useState<boolean>(false);
  const [customRequestNotes, setCustomRequestNotes] = useState<string>('');
  const [hostName, setHostName] = useState<string>('');
  const [hostPhone, setHostPhone] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');

  const base6Price = LUXURY_DINNER_PARTY_6.basePriceGbp;
  const perPersonPrice = base6Price / 6;
  const dynamicTotal = guestCount === 6 ? base6Price : Math.round(guestCount * perPersonPrice);

  const handleGuestChange = (delta: number) => {
    kitchenAudio.playStepComplete();
    setGuestCount((prev) => Math.max(4, Math.min(30, prev + delta)));
  };

  const handleBookParty = () => {
    kitchenAudio.playTimerBell();
    onPreOrder(
      `Plan A: Luxury Dinner Party for ${guestCount} Guests (${guestCount} Complete Dining Crates)`,
      dynamicTotal
    );
  };

  const handleCustomRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    kitchenAudio.playTimerBell();
    setIsCustomSubmitted(true);
    setTimeout(() => {
      setIsCustomSubmitted(false);
      setCustomRequestNotes('');
      setHostName('');
      setHostPhone('');
      setEventDate('');
    }, 5000);
  };

  return (
    <div className="rounded-3xl border border-stone-800 overflow-hidden bg-stone-950 text-stone-100 shadow-2xl">
      {/* Compact 2-Column Editorial Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Clean Unobstructed Photography Left */}
        <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-stone-900">
          <img
            src={LUXURY_DINNER_PARTY_6.backdropImage}
            alt="Luxury dinner table prepared for six guests"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
          <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-stone-950/80 to-transparent" />
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-stone-950 to-transparent" />
        </div>

        {/* Curated Menu & Reservation Right */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-400">
              <span>Plan A · Private Dining</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-300">Ready in 12 Minutes</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-400">Serves 4–30 Guests</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-50 tracking-tight leading-tight text-balance">
              The Luxury Dinner Party for 6
            </h2>

            <p className="text-sm text-stone-300 leading-relaxed font-sans">
              Six individually chilled three-course dining crates crafted by Chef TKW—complete with 12-minute finishing schedule, table-side flavour pipettes, and bespoke place cards.
            </p>
          </div>

          {/* Clean Guest Stepper & Price Summary */}
          <div className="space-y-4 pt-2 border-t border-stone-800/80">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-serif text-3xl font-bold text-amber-300 tabular-nums">
                  £{dynamicTotal}.00
                </div>
                <div className="text-xs text-stone-400 tabular-nums">
                  £{(dynamicTotal / guestCount).toFixed(2)} per guest · Includes chilled UK courier
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-stone-800 bg-stone-900 p-1.5">
                <button
                  type="button"
                  onClick={() => handleGuestChange(-1)}
                  disabled={guestCount <= 4}
                  aria-label="Decrease guest count"
                  className="h-8 w-8 rounded-lg bg-stone-950 hover:bg-stone-800 disabled:opacity-40 text-stone-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-3 text-sm font-semibold text-stone-100 tabular-nums whitespace-nowrap">
                  {guestCount} Guests
                </span>
                <button
                  type="button"
                  onClick={() => handleGuestChange(1)}
                  disabled={guestCount >= 30}
                  aria-label="Increase guest count"
                  className="h-8 w-8 rounded-lg bg-stone-950 hover:bg-stone-800 disabled:opacity-40 text-stone-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleBookParty}
                className="flex-1 py-3 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Reserve Plan A ({guestCount} Guests)</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setShowFullDetails((prev) => !prev);
                }}
                className="py-3 px-4 rounded-xl border border-stone-700 hover:border-amber-400/60 bg-stone-900 hover:bg-stone-800 text-stone-200 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{showFullDetails ? 'Hide Menu & Host Guide' : 'View 3-Course Menu'}</span>
                {showFullDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {onVoteWouldBuy && (
                <button
                  type="button"
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    onVoteWouldBuy();
                  }}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums border ${
                    userVote === 'would_buy'
                      ? 'bg-emerald-500 border-emerald-400 text-stone-950'
                      : 'bg-emerald-600/15 hover:bg-emerald-600/25 border-emerald-500/40 text-emerald-300'
                  }`}
                >
                  <ThumbsUp className="h-4 w-4" />
                  <span>{userVote === 'would_buy' ? `Registered (${wouldBuyCount})` : `I Would Buy · ${wouldBuyCount}`}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Expandable 3-Course Menu, Host Kit & Bespoke Multi-Host Request */}
      {showFullDetails && (
        <div className="border-t border-stone-800 p-6 sm:p-10 space-y-8 bg-stone-950">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-stone-100">
                Effortless Table-Side Hosting
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">
                Chef TKW completes the 24-hour brine, double-sieved Scottish veloutés, pancetta trussing, and reduction glazes in advance. Each guest receives a numbered chilled crate with bespoke place cards and molecular finishing pipettes ready in 12 minutes.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-stone-300">
              {LUXURY_DINNER_PARTY_6.hostCateringKitIncluded.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h3 className="font-serif text-xl font-semibold text-stone-100">
                The Three-Course Dining Spread
              </h3>
              <span className="text-xs text-stone-400 flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-emerald-400" />
                Woolcool Chilled Delivery Included
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LUXURY_DINNER_PARTY_6.courseSpread.map((course, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-amber-400 block">
                      {course.courseNumber}
                    </span>
                    <h4 className="font-serif text-lg font-semibold text-stone-100">
                      {course.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <p className="text-xs text-stone-400 border-t border-stone-800 pt-3">
                    <strong className="text-emerald-400 font-medium">Table-Side Finish:</strong>{' '}
                    {course.chefFinishingTouch}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bespoke Event Form */}
          <div className="rounded-2xl border border-stone-800 bg-stone-900/40 p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-stone-800 pb-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-stone-100 flex items-center gap-2">
                  <UtensilsCrossed className="h-4 w-4 text-amber-400" />
                  <span>Catering for 8, 12, 20 or Bespoke Numbers?</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-400 mt-1">
                  Submit your preferred date and guest count for a tailored multi-crate schedule.
                </p>
              </div>
              <span className="text-xs font-medium text-emerald-400">Direct to Chef TKW</span>
            </div>

            {isCustomSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-950/70 border border-emerald-600/50 text-emerald-200 text-sm flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                <span>Thank you—Chef TKW has received your bespoke dinner request and will confirm date availability.</span>
              </div>
            ) : (
              <form onSubmit={handleCustomRequestSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs text-stone-400 block mb-1">Host Name</label>
                  <input
                    type="text"
                    required
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200 focus:outline-none focus:border-amber-500/60"
                  />
                </div>
                <div>
                  <label className="text-xs text-stone-400 block mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={hostPhone}
                    onChange={(e) => setHostPhone(e.target.value)}
                    placeholder="+44 7911 123456"
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200 focus:outline-none focus:border-amber-500/60"
                  />
                </div>
                <div>
                  <label className="text-xs text-stone-400 block mb-1">Target Date</label>
                  <input
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200 focus:outline-none focus:border-amber-500/60"
                  />
                </div>
                <div>
                  <label className="text-xs text-stone-400 block mb-1">Guest Count &amp; Dietary Notes</label>
                  <input
                    type="text"
                    value={customRequestNotes}
                    onChange={(e) => setCustomRequestNotes(e.target.value)}
                    placeholder="e.g. 10 guests, 2 gluten-free"
                    className="w-full px-3 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200 focus:outline-none focus:border-amber-500/60"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-4 flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
                  >
                    Submit Custom Guest Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
