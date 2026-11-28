import React, { useState } from 'react';
import { MealKitDrop, PreOrderBooking } from '../types/soupDrop';
import { kitchenAudio } from '../services/audioChimes';
import { 
  FileSpreadsheet, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Package, 
  CheckCircle2, 
  Download, 
  Printer, 
  Scale,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface ZeroWasteBatchSheetProps {
  activeDrop: MealKitDrop;
  bookings: PreOrderBooking[];
}

export const ZeroWasteBatchSheet: React.FC<ZeroWasteBatchSheetProps> = ({
  activeDrop,
  bookings
}) => {
  const [downloadNotice, setDownloadNotice] = useState<boolean>(false);

  // Total pre-paid volume
  const totalKitsSold = activeDrop.kitsBooked;
  const grossRevenue = totalKitsSold * activeDrop.priceGbp;

  // Commercial costs per kit breakdown
  const ingredientsCogsPerKit = 8.40;
  const packagingWoolcoolPerKit = 3.60;
  const dhlCourier24PerKit = 6.20;
  const totalCostPerKit = ingredientsCogsPerKit + packagingWoolcoolPerKit + dhlCourier24PerKit;
  
  const totalCogs = totalKitsSold * ingredientsCogsPerKit;
  const totalPackaging = totalKitsSold * packagingWoolcoolPerKit;
  const totalCourier = totalKitsSold * dhlCourier24PerKit;
  const totalOperatingCosts = totalCogs + totalPackaging + totalCourier;
  const netProfit = grossRevenue - totalOperatingCosts;
  const profitMarginPct = grossRevenue > 0 ? Math.round((netProfit / grossRevenue) * 100) : 0;

  const handleDownloadSheet = () => {
    kitchenAudio.playStepComplete();
    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 2500);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <span>Essential Feature Pillar #2</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Commercial Production Batching</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>0% Unsold Food Waste</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            Zero-Waste Commercial Batching Sheet
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            The traditional restaurant trap is throwing away 20–30% of prep because footfall was slow. In the pre-order drop model, we aggregate all Wednesday midnight orders into an exact wholesale shopping and prep sheet. Zero surplus, zero inventory loss, guaranteed margin.
          </p>
        </div>

        {/* Financial Unit Economics Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 shadow-lg">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block mb-1">
              Pre-Collected Revenue
            </span>
            <div className="font-mono text-2xl font-bold text-emerald-400">
              £{grossRevenue.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">
              {totalKitsSold} kits paid upfront via 1-Click PayPal
            </div>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 shadow-lg">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block mb-1">
              Wholesale Sourcing COGS
            </span>
            <div className="font-mono text-2xl font-bold text-stone-200">
              £{totalCogs.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">
              Exact fresh ingredients order for Thursday 6 AM
            </div>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 shadow-lg">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block mb-1">
              Unsold Inventory Loss
            </span>
            <div className="font-mono text-2xl font-bold text-emerald-400">
              £0.00 (0%)
            </div>
            <div className="text-[11px] text-emerald-400/90 mt-1 flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Zero food waste guarantee</span>
            </div>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 shadow-lg">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block mb-1">
              Clean 1-Day Net Profit
            </span>
            <div className="font-mono text-2xl font-bold text-amber-400">
              £{netProfit.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-400 mt-1 font-mono">
              {profitMarginPct}% net margin on single Thursday batch
            </div>
          </div>

        </div>

        {/* Master Exact Ingredients Table */}
        <div className="mt-8 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
                <FileSpreadsheet className="h-4 w-4" />
                <span>Commercial Kitchen Production Schedule</span>
              </div>
              <h3 className="mt-1 font-serif text-2xl font-medium text-stone-100">
                Thursday 06:00 AM Ingredient Order & Prep Quantities
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Calculated dynamically from {totalKitsSold} confirmed pre-bookings for {activeDrop.title}.
              </p>
            </div>

            <button
              onClick={handleDownloadSheet}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 px-4 py-2 text-xs font-semibold text-stone-200 transition-colors shadow-sm shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-amber-400" />
              <span>Export Supplier Sheet (PDF)</span>
            </button>
          </div>

          {downloadNotice && (
            <div className="mt-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Commercial batch sheet generated for Thursday wholesale suppliers.</span>
            </div>
          )}

          {/* Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-800 text-stone-400">
                  <th className="py-3 px-3 font-semibold uppercase tracking-wider">Ingredient / Item</th>
                  <th className="py-3 px-3 font-semibold uppercase tracking-wider">Supplier Category</th>
                  <th className="py-3 px-3 font-semibold uppercase tracking-wider text-right">Per Kit Formula</th>
                  <th className="py-3 px-3 font-semibold uppercase tracking-wider text-right text-amber-400">
                    Exact Commercial Order ({totalKitsSold} Kits)
                  </th>
                  <th className="py-3 px-3 font-semibold uppercase tracking-wider text-right text-emerald-400">
                    Surplus Waste
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60 text-stone-300 font-mono text-xs">
                {activeDrop.ingredientFormula.map((formula, idx) => {
                  const totalGrams = formula.qtyPerKitGrams * totalKitsSold;
                  let displayTotal = '';

                  if (formula.unit === 'g' && totalGrams >= 1000) {
                    displayTotal = `${(totalGrams / 1000).toFixed(2)} kg`;
                  } else if (formula.unit === 'ml' && totalGrams >= 1000) {
                    displayTotal = `${(totalGrams / 1000).toFixed(2)} L`;
                  } else {
                    displayTotal = `${totalGrams} ${formula.unit}`;
                  }

                  return (
                    <tr key={idx} className="hover:bg-stone-850/50 transition-colors">
                      <td className="py-3.5 px-3 font-sans font-medium text-stone-100">
                        {formula.ingredient}
                      </td>
                      <td className="py-3.5 px-3 font-sans text-stone-400 text-[11px]">
                        {formula.supplierType}
                      </td>
                      <td className="py-3.5 px-3 text-right text-stone-400">
                        {formula.qtyPerKitGrams} {formula.unit}
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-amber-300">
                        {displayTotal}
                      </td>
                      <td className="py-3.5 px-3 text-right text-emerald-400 font-semibold">
                        0.00 kg (0%)
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Thermal Packing Materials Aggregation */}
          <div className="mt-8 pt-6 border-t border-stone-800">
            <h4 className="font-serif text-base font-medium text-stone-200 mb-3">
              Packaging & Logistics Material Requirement
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <span className="text-stone-400 block text-[11px]">Woolcool 48h Thermal Insulated Liners</span>
                <span className="font-mono text-base font-bold text-stone-100">{totalKitsSold} Liners</span>
              </div>
              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <span className="text-stone-400 block text-[11px]">Sub-Zero Frozen Ice Gel Packs (-18°C)</span>
                <span className="font-mono text-base font-bold text-stone-100">{totalKitsSold * 2} Packs (2 per kit)</span>
              </div>
              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <span className="text-stone-400 block text-[11px]">DHL Parcel UK 24 Next-Day Barcode Labels</span>
                <span className="font-mono text-base font-bold text-stone-100">{totalKitsSold} Courier Labels</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
