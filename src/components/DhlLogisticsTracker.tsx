import React, { useState } from 'react';
import { PreOrderBooking } from '../types/soupDrop';
import { checkDhlZone } from '../data/soupDropData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Truck, 
  MapPin, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Thermometer, 
  Send, 
  MessageSquare,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';

interface DhlLogisticsTrackerProps {
  bookings: PreOrderBooking[];
}

export const DhlLogisticsTracker: React.FC<DhlLogisticsTrackerProps> = ({
  bookings
}) => {
  const [testPostcode, setTestPostcode] = useState<string>('BS8 4HG');
  const [selectedBookingForSms, setSelectedBookingForSms] = useState<PreOrderBooking>(bookings[0]);
  const [smsSentNotice, setSmsSentNotice] = useState<string | null>(null);

  const zoneResult = checkDhlZone(testPostcode);

  const handleTriggerTrackingSms = (b: PreOrderBooking) => {
    kitchenAudio.playTimerBell();
    setSelectedBookingForSms(b);
    setSmsSentNotice(`Automated SMS dispatched to ${b.customerPhone} with live DHL Next-Day tracking link.`);
    setTimeout(() => setSmsSentNotice(null), 3000);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>Essential Feature Pillar #3</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>UK-Wide DHL Next Day Logistics</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Cold-Chain Assurance</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            DHL Logistics, Postcode Validation & Customer Tracking
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Shipping perishable soup and high-end meal kits UK-wide requires zero guesswork. Our system integrates DHL Parcel UK 24 Next-Day API, validates postcodes prior to payment, and dispatches automated SMS/WhatsApp tracking notifications on Friday morning.
          </p>
        </div>

        {/* Postcode Validation Sandbox & Thermal Specs */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Postcode Validator (Left 6 cols) */}
          <div className="lg:col-span-6 rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-amber-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  DHL 24-Hour Routing Validator
                </h3>
              </div>
              <span className="text-[11px] font-mono text-stone-400">
                UK Mainland Perishables Matrix
              </span>
            </div>

            <p className="text-xs text-stone-300">
              Test any UK postcode to verify 24h cold-chain delivery eligibility before accepting a pre-order:
            </p>

            <div className="flex gap-2">
              <input
                type="text"
                value={testPostcode}
                onChange={(e) => setTestPostcode(e.target.value)}
                placeholder="e.g. BS8 4HG, M3 2NW, IV2 3BW"
                className="flex-1 rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-xs font-mono uppercase text-stone-100 focus:outline-none focus:border-amber-500"
              />
              <button
                onClick={() => kitchenAudio.playStepComplete()}
                className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-400 cursor-pointer"
              >
                Validate Postcode
              </button>
            </div>

            {/* Quick Test Links */}
            <div className="flex items-center gap-2 text-[11px] text-stone-400">
              <span>Quick test:</span>
              <button
                onClick={() => setTestPostcode('BS8 4HG')}
                className="text-amber-400 hover:underline font-mono"
              >
                Bristol (BS8)
              </button>
              <span>·</span>
              <button
                onClick={() => setTestPostcode('M3 2NW')}
                className="text-amber-400 hover:underline font-mono"
              >
                Manchester (M3)
              </button>
              <span>·</span>
              <button
                onClick={() => setTestPostcode('EH3 6QG')}
                className="text-amber-400 hover:underline font-mono"
              >
                Edinburgh (EH3)
              </button>
              <span>·</span>
              <button
                onClick={() => setTestPostcode('IV2 3BW')}
                className="text-rose-400 hover:underline font-mono"
              >
                Inverness (Highlands IV)
              </button>
            </div>

            {/* Validation Result Banner */}
            <div className={`mt-4 p-4 rounded-lg border text-xs leading-relaxed ${
              zoneResult.nextDayEligible
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
            }`}>
              <div className="font-semibold text-sm flex items-center gap-2">
                {zoneResult.nextDayEligible ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-rose-400" />
                )}
                <span>{zoneResult.zone}</span>
              </div>
              <p className="mt-1 text-stone-300 text-[11px]">
                {zoneResult.thermalAdvice}
              </p>
              <div className="mt-2 pt-2 border-t border-stone-800/60 font-mono text-[10px] text-stone-400">
                Service API Code: {zoneResult.serviceCode} · Transit Target: {zoneResult.transitHours}h
              </div>
            </div>
          </div>

          {/* Thermal Insulation Packaging Specs (Right 6 cols) */}
          <div className="lg:col-span-6 rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 border-b border-stone-800 pb-3">
              <Thermometer className="h-4 w-4 text-blue-400" />
              <h3 className="font-serif text-lg font-medium text-stone-100">
                Cold-Chain Food Safety Packaging
              </h3>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed">
              To keep fresh velouté, rich bone broth, and cultured butter at restaurant-safe temperatures (&lt;4°C) for 24+ hours nationwide, we use certified high-density thermal insulation:
            </p>

            <div className="space-y-3 text-xs">
              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <span className="font-semibold text-stone-200 block mb-0.5">
                  1. Woolcool Natural Sheep Wool Liner (100% Biodegradable)
                </span>
                <span className="text-stone-400 text-[11px] leading-relaxed">
                  Superior thermal barrier compared to polystyrene. Traps ambient air and maintains chilled pocket for up to 48 hours in summer conditions.
                </span>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <span className="font-semibold text-stone-200 block mb-0.5">
                  2. Dual 500g High-Enthalpy Ice Gel Packs (Pre-Frozen at -18°C)
                </span>
                <span className="text-stone-400 text-[11px] leading-relaxed">
                  Positioned above and below the vacuum-sealed soup pouch. Re-usable by the customer at home for cool bags.
                </span>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <span className="font-semibold text-stone-200 block mb-0.5">
                  3. Digital HACCP Core Probe Temp Log Prior to Sealing
                </span>
                <span className="text-stone-400 text-[11px] leading-relaxed">
                  Every pouch is blast chilled from 85°C down to 2.2°C in under 90 minutes, meeting UK Food Standards Agency critical control points.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Live Parcel Manifest & Customer SMS Tracking Simulator */}
        <div className="mt-8 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
                <Truck className="h-4 w-4" />
                <span>Active Courier Dispatch Manifest</span>
              </div>
              <h3 className="mt-1 font-serif text-2xl font-medium text-stone-100">
                Friday Nationwide Next-Day Shipments
              </h3>
            </div>
            <span className="text-xs font-mono text-stone-400">
              {bookings.length} Tracked Parcels in Transit
            </span>
          </div>

          {smsSentNotice && (
            <div className="mt-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{smsSentNotice}</span>
            </div>
          )}

          {/* Bookings Manifest Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-800 text-stone-400">
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider">Customer & City</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider">DHL Tracking Code</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider">Courier Status</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider">Cold-Chain Spec</th>
                  <th className="py-2.5 px-3 font-semibold uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60 text-stone-300 text-xs">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-stone-850/50 transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-medium text-stone-100">{b.customerName}</div>
                      <div className="text-[11px] text-stone-400">{b.shippingAddress.city} ({b.shippingAddress.ukPostcode})</div>
                    </td>
                    <td className="py-3 px-3 font-mono text-amber-400 font-semibold">
                      {b.dhlTrackingNumber}
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1.5 rounded bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium text-blue-300 border border-blue-500/20">
                        <Truck className="h-3 w-3" />
                        <span>{b.dhlCourierStatus}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 text-[11px] text-stone-400">
                      {b.temperatureCompliance}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={() => handleTriggerTrackingSms(b)}
                        className="rounded bg-stone-800 hover:bg-stone-700 px-3 py-1.5 text-[11px] font-semibold text-stone-200 border border-stone-700 transition-colors cursor-pointer"
                      >
                        Simulate SMS Alert
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Simulated Friday Morning WhatsApp / SMS Message */}
          <div className="mt-8 rounded-xl border border-stone-800 bg-stone-950 p-5">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block mb-2">
              Simulated Customer WhatsApp Alert (Friday 08:30 AM)
            </span>
            <div className="max-w-xl rounded-lg bg-[#202c33] p-4 text-xs text-stone-200 leading-relaxed border-l-4 border-emerald-500 shadow-md">
              <p>
                📦 <strong>Your chef-prepared Ayrshire Leek & Potato Gourmet Velouté Kit is on its way!</strong>
              </p>
              <p className="mt-1 text-stone-300">
                DHL Parcel UK has loaded your insulated parcel onto the delivery van in <strong>{selectedBookingForSms.shippingAddress.city}</strong>. Your estimated 1-hour delivery window is <strong>13:15 – 14:15</strong>.
              </p>
              <div className="mt-2 pt-2 border-t border-stone-700/60 flex items-center justify-between text-[11px]">
                <span className="text-amber-400 font-mono">Tracking #{selectedBookingForSms.dhlTrackingNumber}</span>
                <span className="text-emerald-400 font-medium">Please refrigerate upon arrival</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
