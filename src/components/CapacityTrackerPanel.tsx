import React from 'react';
import { ChefProfile } from '../types/microCatering';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Layers, 
  Flame, 
  CheckCircle2, 
  EyeOff, 
  Eye, 
  AlertTriangle, 
  Calendar,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface CapacityTrackerPanelProps {
  chefs: ChefProfile[];
  onUpdateChefSlots: (chefId: string, newBookedCount: number) => void;
}

export const CapacityTrackerPanel: React.FC<CapacityTrackerPanelProps> = ({
  chefs,
  onUpdateChefSlots
}) => {
  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>Essential Feature Pillar #1</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Micro-Kitchen Physical Constraints</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            Automatic Kitchen Capacity Tracker
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Home kitchens are not commercial factories. A passionate baker has a standard 60cm domestic oven and a fridge with finite cubic liters. They can only handle 3–4 complex orders per weekend without burning out. Our bot actively tracks each creator's active slots and automatically hides them from public discovery the instant their capacity is booked.
          </p>
        </div>

        {/* Live Capacity Grid across all Home Chefs */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {chefs.map((chef) => {
            const slotsLeft = chef.weeklySlotCapacity - chef.bookedSlotsThisWeek;
            const isFull = slotsLeft <= 0;
            const utilizationPct = Math.round((chef.bookedSlotsThisWeek / chef.weeklySlotCapacity) * 100);

            return (
              <div
                key={chef.id}
                className={`rounded-xl border p-6 transition-all ${
                  isFull
                    ? 'border-rose-900/60 bg-stone-950/80 shadow-md ring-1 ring-rose-500/20'
                    : 'border-stone-800 bg-stone-900/95 shadow-lg'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full overflow-hidden border border-amber-500/30 bg-stone-800 shrink-0">
                      <img
                        src={chef.avatar}
                        alt={chef.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-stone-100">
                        {chef.brandName}
                      </h3>
                      <div className="text-xs text-stone-400">
                        {chef.name} · {chef.area}
                      </div>
                    </div>
                  </div>

                  {/* Auto-Hiding Status Indicator */}
                  <div>
                    {isFull ? (
                      <span className="inline-flex items-center gap-1.5 rounded bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-400 border border-rose-500/30">
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hidden From Search</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
                        <Eye className="h-3.5 w-3.5" />
                        <span>Active in Search</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Slot Meter & Visual Fill Bar */}
                <div className="mt-5 rounded-lg border border-stone-800 bg-stone-950 p-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-stone-300 font-medium">Oven & Refrigerator Slots This Week</span>
                    <span className="font-mono font-bold text-amber-400">
                      {chef.bookedSlotsThisWeek} of {chef.weeklySlotCapacity} Booked ({utilizationPct}%)
                    </span>
                  </div>

                  <div className="h-2.5 w-full rounded-full bg-stone-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isFull ? 'bg-rose-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${utilizationPct}%` }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-stone-400">
                    <span>
                      {slotsLeft > 0 ? (
                        <span className="text-emerald-400 font-medium">
                          {slotsLeft} slots remaining for customer orders
                        </span>
                      ) : (
                        <span className="text-rose-400 font-medium">
                          0 slots left — bot automatically rejects new requests
                        </span>
                      )}
                    </span>

                    {/* Interactive Slot Increment / Decrement */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          kitchenAudio.playStepComplete();
                          onUpdateChefSlots(chef.id, Math.max(0, chef.bookedSlotsThisWeek - 1));
                        }}
                        className="h-6 w-6 rounded bg-stone-800 text-stone-300 hover:bg-stone-700 flex items-center justify-center font-mono text-xs cursor-pointer"
                        title="Free up a slot"
                      >
                        -
                      </button>
                      <button
                        onClick={() => {
                          kitchenAudio.playStepComplete();
                          onUpdateChefSlots(chef.id, Math.min(chef.weeklySlotCapacity, chef.bookedSlotsThisWeek + 1));
                        }}
                        className="h-6 w-6 rounded bg-stone-800 text-stone-300 hover:bg-stone-700 flex items-center justify-center font-mono text-xs cursor-pointer"
                        title="Book a slot"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Specialties & Lead Times */}
                <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-400">
                  <span>Specialty: <strong className="text-stone-300">{chef.cuisineTags[0]}</strong></span>
                  <span className="font-mono">{chef.priceRange}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why Capacity Tracking is Crucial Explainer */}
        <div className="mt-12 rounded-xl border border-stone-800 bg-stone-950 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <Sparkles className="h-4 w-4" />
            <span>The Micro-Catering Economics</span>
          </div>
          <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
            Why Standard Food Delivery Apps Break for Home Cooks
          </h3>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-300">
            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-4">
              <span className="font-semibold text-rose-400 block text-sm mb-1">
                The Deliveroo / UberEats Trap
              </span>
              <p className="text-stone-400 leading-relaxed">
                Traditional delivery apps assume endless fryer throughput. If 20 people order at 6 PM, a home chef is destroyed. Our platform caps intake to strict slot allotments.
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-4">
              <span className="font-semibold text-amber-400 block text-sm mb-1">
                Zero Overbooking Stress
              </span>
              <p className="text-stone-400 leading-relaxed">
                Home cooks don't have to awkwardly tell neighbors "sorry, I'm too tired to bake". The WhatsApp bot handles the boundary enforcement automatically.
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-4">
              <span className="font-semibold text-emerald-400 block text-sm mb-1">
                Predictable High-Ticket Yield
              </span>
              <p className="text-stone-400 leading-relaxed">
                Instead of selling £8 sandwiches with 30% aggregator commissions, home cooks sell 3 × £80 weekend catering spreads, netting £240/weekend from their home oven.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
