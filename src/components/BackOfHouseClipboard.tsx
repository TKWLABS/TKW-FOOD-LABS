import React, { useState } from 'react';
import { MealKitDrop, PreOrderBooking } from '../types/soupDrop';
import { kitchenAudio } from '../services/audioChimes';
import { 
  ClipboardList, 
  Printer, 
  CheckCircle2, 
  Truck, 
  Scale, 
  Flame, 
  Sparkles, 
  Download, 
  Lock,
  Barcode,
  Package,
  Copy,
  ShieldCheck,
  AlertTriangle,
  FileText,
  QrCode
} from 'lucide-react';

interface BackOfHouseClipboardProps {
  activeDrop: MealKitDrop;
  bookings: PreOrderBooking[];
  soldCount: number;
  totalCap: number;
  onOpenStartupProcurement?: () => void;
}

// Barcode visual generator helper component
const BarcodeVisual: React.FC<{ code: string; height?: number }> = ({ code, height = 48 }) => {
  // Deterministic pseudo-pattern based on string characters
  const barPattern = code.split('').map((char, i) => {
    const val = char.charCodeAt(0) + i;
    return (val % 4) + 1;
  });

  // Ensure reasonable bar count
  const bars: number[] = [];
  while (bars.length < 52) {
    bars.push(...barPattern);
  }
  const finalBars = bars.slice(0, 52);

  return (
    <div className="flex flex-col items-center justify-center space-y-1">
      <svg className="w-full h-12" viewBox="0 0 320 48" preserveAspectRatio="none">
        {finalBars.map((width, idx) => (
          <rect
            key={idx}
            x={idx * 6}
            y="0"
            width={width}
            height={height}
            fill="black"
          />
        ))}
      </svg>
      <span className="font-mono text-[11px] font-bold tracking-widest text-black">
        {code}
      </span>
    </div>
  );
};

export const BackOfHouseClipboard: React.FC<BackOfHouseClipboardProps> = ({
  activeDrop,
  bookings: initialBookings,
  soldCount,
  totalCap,
  onOpenStartupProcurement
}) => {
  const [localBookings, setLocalBookings] = useState<PreOrderBooking[]>(initialBookings);
  const [isLabelsModalOpen, setIsLabelsModalOpen] = useState<boolean>(false);
  const [printAlert, setPrintAlert] = useState<boolean>(false);
  const [singlePrintSuccessId, setSinglePrintSuccessId] = useState<string | null>(null);
  const [copiedMarketList, setCopiedMarketList] = useState<boolean>(false);
  const [selectedLabelIndex, setSelectedLabelIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'prep' | 'eho' | 'dispatch'>('prep');
  const [labelFilter, setLabelFilter] = useState<string>('');

  // Keep localBookings in sync if initial bookings length changes
  React.useEffect(() => {
    setLocalBookings(initialBookings);
  }, [initialBookings]);

  // EHO HACCP checklist state
  const [ehoChecks, setEhoChecks] = useState<{
    fridgeTemp: boolean;
    freezerTemp: boolean;
    coreProbeCook: boolean;
    blastChill90Min: boolean;
    natashasLawLabel: boolean;
    surfaceSanitized: boolean;
  }>({
    fridgeTemp: true,
    freezerTemp: true,
    coreProbeCook: true,
    blastChill90Min: true,
    natashasLawLabel: true,
    surfaceSanitized: true
  });

  const totalCashCollected = soldCount * activeDrop.priceGbp;

  const handlePrintLabels = () => {
    kitchenAudio.playTimerBell();
    setIsLabelsModalOpen(true);
  };

  const handleSimulateSendToPrinter = () => {
    kitchenAudio.playStepComplete();
    setPrintAlert(true);
    setTimeout(() => {
      setPrintAlert(false);
      setIsLabelsModalOpen(false);
    }, 2000);
  };

  const handleCopyMarketList = () => {
    kitchenAudio.playStepComplete();
    let text = `*GOURMET SOUP LAB — THURSDAY MARKET PULL SHEET*\nDrop: ${activeDrop.title}\nSold: ${soldCount} Pre-Paid Kits\n\n*EXACT INGREDIENT TOTALS:*\n`;
    activeDrop.ingredientFormula.forEach((item) => {
      const totalGrams = item.qtyPerKitGrams * soldCount;
      let formatted = '';
      if (item.unit === 'g' && totalGrams >= 1000) {
        formatted = `${(totalGrams / 1000).toFixed(2)} kg`;
      } else if (item.unit === 'ml' && totalGrams >= 1000) {
        formatted = `${(totalGrams / 1000).toFixed(2)} Litres`;
      } else {
        formatted = `${totalGrams} ${item.unit}`;
      }
      text += `• ${item.ingredient}: ${formatted} [${item.supplierType}]\n`;
    });
    text += `\n*PACKAGING:*\n• Woolcool Insulated Liners: ${soldCount} units\n• Cryo-Gel Ice Sheets (-18°C): ${soldCount * 2} sheets\n• Courier: DHL Parcel UK 24 Next-Day Tracked`;

    navigator.clipboard.writeText(text);
    setCopiedMarketList(true);
    setTimeout(() => setCopiedMarketList(false), 2500);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Chef-to-Chef Introduction Banner */}
        <div className="rounded-xl border border-stone-800 bg-stone-950 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                <span>Back of House</span>
                <span className="text-stone-600">·</span>
                <span>The Master Kitchen Clipboard</span>
                <span className="text-stone-600">·</span>
                <span>Zero Surplus Waste</span>
              </div>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
                Kitchen Prep Sheet, EHO Compliance & DHL Dispatch
              </h1>
              <p className="mt-1.5 text-xs text-stone-300 max-w-2xl leading-relaxed">
                Wednesday midnight hits, the lock clicks, and this sheet spits out your exact Thursday morning market run. You cook for {soldCount} paying customers, slap on the DHL labels, and never throw a penny of food in the bin.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="shrink-0 flex items-center gap-2 flex-wrap">
              {onOpenStartupProcurement && (
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    onOpenStartupProcurement();
                  }}
                  className="rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-2.5 px-3.5 text-xs flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
                >
                  <Package className="h-4 w-4" />
                  <span>50-Kit Luxury Packaging & Costs</span>
                </button>
              )}

              <button
                onClick={handleCopyMarketList}
                className="rounded-lg border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200 font-semibold py-2.5 px-3.5 text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Copy className="h-4 w-4 text-amber-400" />
                <span>{copiedMarketList ? 'Copied to WhatsApp!' : 'Copy Wholesale Pull List'}</span>
              </button>

              <button
                onClick={handlePrintLabels}
                className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 text-xs shadow-md flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Printer className="h-4 w-4" />
                <span>Print {soldCount} DHL 4×6 Labels</span>
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="mt-6 pt-4 border-t border-stone-800 flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('prep');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'prep'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>Thursday Market Pull List ({soldCount} Kits)</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('dispatch');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'dispatch'
                  ? 'bg-amber-500 text-stone-950 font-bold'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200'
              }`}
            >
              <Truck className="h-3.5 w-3.5" />
              <span>DHL Packing Roster & Courier Slips</span>
            </button>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveTab('eho');
              }}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'eho'
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>EHO 5-Star HACCP Food Safety Log</span>
            </button>
          </div>
        </div>

        {/* 3 Metric Summary Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-5 shadow-lg">
            <span className="text-xs font-mono text-stone-400 uppercase tracking-wider block">Total Kits Sold</span>
            <div className="font-mono text-3xl font-bold text-amber-400 mt-1">
              {soldCount} / {totalCap}
            </div>
            <div className="text-[11px] text-stone-400 mt-1 font-mono">
              Oven capacity locked · Zero unsold kits
            </div>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-5 shadow-lg">
            <span className="text-xs font-mono text-stone-400 uppercase tracking-wider block">Cash Already in Bank</span>
            <div className="font-mono text-3xl font-bold text-emerald-400 mt-1">
              £{totalCashCollected.toFixed(2)}
            </div>
            <div className="text-[11px] text-stone-400 mt-1 font-mono">
              100% pre-paid via 1-Click PayPal
            </div>
          </div>

          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-5 shadow-lg">
            <span className="text-xs font-mono text-stone-400 uppercase tracking-wider block">Food Thrown in Bin</span>
            <div className="font-mono text-3xl font-bold text-emerald-400 mt-1">
              0 kg (0%)
            </div>
            <div className="text-[11px] text-stone-400 mt-1 font-mono">
              Cooked only what was paid for
            </div>
          </div>
        </div>

        {/* TAB 1: PREP & MARKET LIST */}
        {activeTab === 'prep' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Exact Market Prep List (Left 7 cols) */}
            <div className="lg:col-span-7 rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <Scale className="h-4 w-4 text-amber-400" />
                  <h3 className="font-serif text-lg font-medium text-stone-100">
                    Thursday 6:00 AM Wholesale Buy List
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-amber-400 font-bold">
                  For {soldCount} Kits Exactly
                </span>
              </div>

              <p className="text-xs text-stone-300 leading-relaxed">
                Take this list to your market wholesaler Thursday morning. Not one gram more, not one gram less:
              </p>

              <div className="space-y-2.5 text-xs font-mono">
                {activeDrop.ingredientFormula.map((item, i) => {
                  const totalGrams = item.qtyPerKitGrams * soldCount;
                  let formatted = '';
                  if (item.unit === 'g' && totalGrams >= 1000) {
                    formatted = `${(totalGrams / 1000).toFixed(2)} kg`;
                  } else if (item.unit === 'ml' && totalGrams >= 1000) {
                    formatted = `${(totalGrams / 1000).toFixed(2)} Litres`;
                  } else {
                    formatted = `${totalGrams} ${item.unit}`;
                  }

                  return (
                    <div key={i} className="flex items-center justify-between rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                      <div>
                        <span className="font-sans text-stone-200 block font-medium">{item.ingredient}</span>
                        <span className="text-[10px] text-stone-500 font-sans">{item.supplierType}</span>
                      </div>
                      <span className="font-bold text-amber-300 text-sm">{formatted}</span>
                    </div>
                  );
                })}
              </div>

              {/* Packaging Checklist */}
              <div className="pt-3 border-t border-stone-800 space-y-2 text-xs">
                <div className="font-semibold text-stone-200 flex items-center gap-1.5 font-sans">
                  <Package className="h-3.5 w-3.5 text-blue-400" />
                  <span>Chilled Thermal Packaging Staging:</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-300 font-mono">
                  <div className="rounded bg-stone-950 p-2.5 border border-stone-800">
                    Woolcool Liners: <strong className="text-stone-100">{soldCount} units</strong>
                  </div>
                  <div className="rounded bg-stone-950 p-2.5 border border-stone-800">
                    Frozen Ice Packs (-18°C): <strong className="text-stone-100">{soldCount * 2} packs</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Production Timeline (Right 5 cols) */}
            <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4 text-xs">
              <div className="border-b border-stone-800 pb-3 flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  Thursday Kitchen Run-Sheet
                </h3>
              </div>

              <div className="space-y-3">
                <div className="rounded-lg bg-stone-950 p-3 border border-stone-800 space-y-1">
                  <div className="flex justify-between font-mono text-[11px] text-amber-400 font-bold">
                    <span>06:00 – 07:30</span>
                    <span>Wholesale Run</span>
                  </div>
                  <p className="text-stone-400 text-[11px]">
                    Collect pre-ordered ingredients from greengrocer and creamery. Zero surplus stock purchased.
                  </p>
                </div>

                <div className="rounded-lg bg-stone-950 p-3 border border-stone-800 space-y-1">
                  <div className="flex justify-between font-mono text-[11px] text-emerald-400 font-bold">
                    <span>08:00 – 11:30</span>
                    <span>Cook & Emulsion</span>
                  </div>
                  <p className="text-stone-400 text-[11px]">
                    Simmer core soup in stockpots. Temperature probe verifying core heat &gt;75°C.
                  </p>
                </div>

                <div className="rounded-lg bg-stone-950 p-3 border border-stone-800 space-y-1">
                  <div className="flex justify-between font-mono text-[11px] text-blue-400 font-bold">
                    <span>11:30 – 13:00</span>
                    <span>Thermodynamic Blast Chill</span>
                  </div>
                  <p className="text-stone-400 text-[11px]">
                    Split soup into -18°C pre-frozen Gastronorms. Core temp drops below 5°C in &lt;90 minutes.
                  </p>
                </div>

                <div className="rounded-lg bg-stone-950 p-3 border border-stone-800 space-y-1">
                  <div className="flex justify-between font-mono text-[11px] text-amber-400 font-bold">
                    <span>13:00 – 14:00</span>
                    <span>Box, Woolcool & Courier Slap</span>
                  </div>
                  <p className="text-stone-400 text-[11px]">
                    Pack pouches with frozen gel packs inside Woolcool liners. Slap printed DHL labels on top. DHL driver collects at 14:00.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: DHL PACKING ROSTER & COURIER SLIPS */}
        {activeTab === 'dispatch' && (
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                  <Truck className="h-4 w-4" />
                  <span>DHL Express UK Next-Day 24 Dispatch Matrix</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-stone-100 mt-1">
                  Individual Customer Shipping Labels (Pre-Booked & PayPal Verified)
                </h3>
                <p className="text-stone-400 text-xs mt-1">
                  Each order dynamically generates a live 4×6 courier card ready for instant printing with authentic barcode routing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    const newTestBooking: PreOrderBooking = {
                      id: `SOUP-${Date.now().toString().slice(-4)}`,
                      dropId: activeDrop.id,
                      customerName: `Chef VIP ${Math.floor(Math.random() * 900 + 100)}`,
                      customerEmail: `order${Math.floor(Math.random() * 900 + 100)}@icloud.com`,
                      customerPhone: `+44 79${Math.floor(Math.random() * 90000000 + 10000000)}`,
                      shippingAddress: {
                        line1: `${Math.floor(Math.random() * 120 + 1)} High Street, Apt ${Math.floor(Math.random() * 20 + 1)}`,
                        city: ['Manchester', 'Bristol', 'Edinburgh', 'Leeds', 'Oxford', 'Birmingham'][Math.floor(Math.random() * 6)],
                        ukPostcode: ['M1 4BT', 'BS1 5AH', 'EH1 1YZ', 'LS1 2UR', 'OX1 2JD', 'B2 4QA'][Math.floor(Math.random() * 6)]
                      },
                      quantityKits: 1,
                      totalGbp: activeDrop.priceGbp,
                      paymentMethod: 'PayPal 1-Click Express',
                      paypalTransactionId: `PP-TEST-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
                      bookingTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      dhlTrackingNumber: `JJD014999${Math.floor(Math.random() * 899999 + 100000)}`,
                      dhlCourierStatus: 'Manifest Created',
                      temperatureCompliance: 'Woolcool Chilled 48h (Target <4°C)'
                    };
                    setLocalBookings(prev => [newTestBooking, ...prev]);
                  }}
                  className="rounded-lg border border-stone-700 bg-stone-950 hover:bg-stone-800 text-stone-300 font-mono py-2 px-3 text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  title="Simulate a new incoming pre-order booking"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>+ Simulate New Order</span>
                </button>

                <button
                  onClick={handlePrintLabels}
                  className="rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-4 text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <Printer className="h-4 w-4" />
                  <span>Batch Print All ({localBookings.length}) Labels</span>
                </button>
              </div>
            </div>

            {/* Filter / Search input */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-stone-950 p-3 rounded-lg border border-stone-800">
              <div className="flex items-center gap-2 text-stone-400 w-full sm:w-auto">
                <Barcode className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-stone-300">
                  Showing <strong>{localBookings.filter(b => 
                    b.customerName.toLowerCase().includes(labelFilter.toLowerCase()) || 
                    b.shippingAddress.ukPostcode.toLowerCase().includes(labelFilter.toLowerCase()) ||
                    b.dhlTrackingNumber.toLowerCase().includes(labelFilter.toLowerCase())
                  ).length}</strong> of {localBookings.length} Generated Cards
                </span>
              </div>
              <input
                type="text"
                placeholder="Search by customer, city, postcode or tracking #..."
                value={labelFilter}
                onChange={(e) => setLabelFilter(e.target.value)}
                className="w-full sm:w-80 rounded border border-stone-700 bg-stone-900 px-3 py-1.5 text-stone-200 placeholder-stone-500 font-mono text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Notice banner if single print success was triggered */}
            {singlePrintSuccessId && (
              <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-xs text-emerald-300 flex items-center justify-between animate-fadeIn">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>
                    Simulated Print Job Sent to 4×6 Zebra/Brother Thermal Printer for Order{' '}
                    <strong className="font-mono text-white">#{singlePrintSuccessId}</strong>!
                  </span>
                </div>
                <span className="font-mono text-[10px] bg-emerald-900/60 text-emerald-200 px-2 py-0.5 rounded">
                  203 DPI · PEEL & STICK READY
                </span>
              </div>
            )}

            {/* Generated DHL Label Cards Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {localBookings
                .filter(b => 
                  b.customerName.toLowerCase().includes(labelFilter.toLowerCase()) || 
                  b.shippingAddress.ukPostcode.toLowerCase().includes(labelFilter.toLowerCase()) ||
                  b.dhlTrackingNumber.toLowerCase().includes(labelFilter.toLowerCase())
                )
                .map((booking, idx) => {
                  return (
                    <div
                      key={booking.id}
                      className="rounded-xl border border-stone-800 bg-stone-950 shadow-xl overflow-hidden flex flex-col justify-between hover:border-stone-700 transition-all duration-200"
                    >
                      {/* Top Bar for Kitchen Admin */}
                      <div className="bg-stone-900 px-4 py-2.5 border-b border-stone-800 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 font-mono">
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold text-[10px]">
                            ORDER #{booking.id}
                          </span>
                          <span className="text-stone-300 font-bold">{booking.customerName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-stone-400">
                          <span className="text-emerald-400 font-semibold">£{booking.totalGbp.toFixed(2)} Paid</span>
                          <span>·</span>
                          <span className="text-stone-500">{booking.bookingTimestamp}</span>
                        </div>
                      </div>

                      {/* The Simulated Physical DHL 4x6 Label Card */}
                      <div className="p-4 bg-stone-950">
                        <div className="rounded-lg bg-white text-black p-4 font-mono border-2 border-black space-y-3 shadow-inner">
                          
                          {/* Header: DHL Parcel UK 24 */}
                          <div className="flex justify-between items-start border-b-2 border-black pb-2 text-xs">
                            <div>
                              <div className="font-black text-base tracking-tight leading-none text-red-600 flex items-center gap-1.5">
                                <span className="text-black font-extrabold text-lg">DHL</span> PARCEL UK 24
                              </div>
                              <span className="text-[9px] font-bold text-gray-700 block mt-0.5">
                                DOMESTIC TIME CRITICAL EXPRESS
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="font-black text-xs block bg-black text-white px-1.5 py-0.5 rounded-sm">
                                NEXT DAY BY 16:00
                              </span>
                              <span className="text-[9px] font-bold text-gray-600 block mt-0.5">
                                GUARANTEED COLD-CHAIN
                              </span>
                            </div>
                          </div>

                          {/* Perishable Chilled Food Caution Ribbon */}
                          <div className="bg-amber-400 text-black px-2 py-0.5 text-center font-black text-[10px] tracking-wider uppercase border border-black flex items-center justify-center gap-1">
                            <AlertTriangle className="h-3 w-3 inline text-black" />
                            <span>PERISHABLE CHILLED FOOD (&lt;4°C) · WOOLCOOL 48H · KEEP UPRIGHT</span>
                          </div>

                          {/* Address Grid: Shipper vs Recipient */}
                          <div className="grid grid-cols-2 gap-3 text-xs pt-1 border-b border-black pb-2.5">
                            <div className="pr-2 border-r border-gray-300">
                              <span className="text-[8px] text-gray-500 font-bold block uppercase tracking-wider">
                                SHIPPER (RETURN):
                              </span>
                              <div className="font-bold text-[11px] text-gray-900 leading-tight">Chef TKW · Gourmet Soup Lab</div>
                              <div className="text-[10px] text-gray-700 leading-tight">Gourmet Soup Lab Prep Hub · Direct Courier Dispatch</div>
                              <div className="text-[10px] text-gray-700 leading-tight">London UK Mainland</div>
                              <div className="text-[9px] text-gray-500 font-mono mt-1">EHO Reg: Registered Food Business</div>
                            </div>
                            
                            <div>
                              <span className="text-[8px] text-gray-500 font-bold block uppercase tracking-wider">
                                DELIVER TO (RECIPIENT):
                              </span>
                              <div className="font-black text-xs text-black leading-tight">{booking.customerName}</div>
                              <div className="text-[11px] text-gray-900 leading-tight">{booking.shippingAddress.line1}</div>
                              <div className="text-sm font-black text-black tracking-tight leading-snug mt-0.5">
                                {booking.shippingAddress.city}{' '}
                                <span className="bg-black text-white px-1 py-0.2 rounded font-mono">
                                  {booking.shippingAddress.ukPostcode}
                                </span>
                              </div>
                              <div className="text-[9px] text-gray-600 mt-1 font-mono">
                                Tel: {booking.customerPhone}
                              </div>
                            </div>
                          </div>

                          {/* Routing Details */}
                          <div className="flex justify-between items-center text-xs py-0.5 bg-gray-50 px-2 rounded border border-gray-200">
                            <div>
                              <span className="text-[8px] text-gray-500 block uppercase font-bold">ROUTING SORT HUB</span>
                              <span className="text-sm font-black text-black">
                                {booking.shippingAddress.ukPostcode.split(' ')[0] || 'UK'}-SORT-DEPOT
                              </span>
                            </div>
                            <div className="text-right">
                              <span className="text-[8px] text-gray-500 block uppercase font-bold">DISPATCH WINDOW</span>
                              <span className="text-[11px] font-black text-emerald-800">THU 14:00 COURIER SCAN</span>
                            </div>
                          </div>

                          {/* Dynamic Barcode Visual */}
                          <div className="pt-1 border-t border-black">
                            <BarcodeVisual code={booking.dhlTrackingNumber} height={42} />
                          </div>

                          {/* Label Footer */}
                          <div className="border-t border-black pt-1 flex justify-between text-[8px] text-gray-600 font-bold">
                            <span>WEIGHT: 2.85 KG</span>
                            <span>ITEM: 1x {activeDrop.title.slice(0, 24)}</span>
                            <span>PAYPAL SECURED</span>
                          </div>

                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="bg-stone-900/90 px-4 py-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-1.5 text-stone-400 font-mono text-[11px]">
                          <Truck className="h-3.5 w-3.5 text-amber-400" />
                          <span>Status: </span>
                          <span className="text-amber-300 font-semibold">{booking.dhlCourierStatus}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              kitchenAudio.playActionNotice();
                              const text = `*DHL PARCEL UK 24 DISPATCH SLIP*\nRef: ${booking.id}\nRecipient: ${booking.customerName}\nAddress: ${booking.shippingAddress.line1}, ${booking.shippingAddress.city} ${booking.shippingAddress.ukPostcode}\nTracking: ${booking.dhlTrackingNumber}\nCourier: DHL Next-Day (By 16:00)\nTemperature: ${booking.temperatureCompliance}`;
                              navigator.clipboard.writeText(text);
                            }}
                            className="rounded border border-stone-700 bg-stone-950 hover:bg-stone-800 px-2.5 py-1.5 text-[11px] font-mono text-stone-300 transition-colors cursor-pointer flex items-center gap-1"
                            title="Copy address & tracking info for courier portal"
                          >
                            <Copy className="h-3 w-3 text-stone-400" />
                            <span>Copy Slip</span>
                          </button>

                          <button
                            onClick={() => {
                              kitchenAudio.playStepComplete();
                              setSinglePrintSuccessId(booking.id);
                              setTimeout(() => setSinglePrintSuccessId(null), 3000);
                            }}
                            className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-[11px] font-bold text-white transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                          >
                            <Printer className="h-3.5 w-3.5" />
                            <span>Print DHL Label</span>
                          </button>

                          <button
                            onClick={() => {
                              const foundIdx = localBookings.findIndex(b => b.id === booking.id);
                              setSelectedLabelIndex(foundIdx >= 0 ? foundIdx : 0);
                              setIsLabelsModalOpen(true);
                            }}
                            className="rounded border border-stone-700 bg-stone-950 hover:bg-stone-800 px-2.5 py-1.5 text-[11px] font-mono text-stone-300 transition-colors cursor-pointer flex items-center gap-1"
                            title="Full screen thermal inspect"
                          >
                            <Barcode className="h-3 w-3 text-amber-400" />
                            <span>Inspect 4×6</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* TAB 3: EHO 5-STAR HACCP FOOD SAFETY LOG */}
        {activeTab === 'eho' && (
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="border-b border-stone-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Statutory Environmental Health Officer (EHO) Inspection Protocol</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100 mt-1">
                  5-Star Safer Food, Better Business (SFBB) Daily Log
                </h3>
              </div>
              <span className="rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-mono font-bold">
                EHO Inspection Ready
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-amber-400 font-bold">01. Cold Storage Check (&lt;4°C)</span>
                  <input
                    type="checkbox"
                    checked={ehoChecks.fridgeTemp}
                    onChange={(e) => setEhoChecks((prev) => ({ ...prev, fridgeTemp: e.target.checked }))}
                    className="accent-emerald-500 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Domestic prep fridge verified with calibrated probe thermometer at <strong>2.8°C</strong>. Digital log stamped.
                </p>
              </div>

              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-amber-400 font-bold">02. Blast-Freezer Chilling (&lt;-18°C)</span>
                  <input
                    type="checkbox"
                    checked={ehoChecks.freezerTemp}
                    onChange={(e) => setEhoChecks((prev) => ({ ...prev, freezerTemp: e.target.checked }))}
                    className="accent-emerald-500 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Freezer holding gel packs and stainless Gastronorms at <strong>-21.4°C</strong>.
                </p>
              </div>

              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-amber-400 font-bold">03. Core Cooking Temp (&gt;75°C)</span>
                  <input
                    type="checkbox"
                    checked={ehoChecks.coreProbeCook}
                    onChange={(e) => setEhoChecks((prev) => ({ ...prev, coreProbeCook: e.target.checked }))}
                    className="accent-emerald-500 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Soup core temperature verified above 85°C for &gt;2 minutes. Pathogens completely eradicated.
                </p>
              </div>

              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-amber-400 font-bold">04. Rapid Thermal Chill (&lt;5°C in 90 Mins)</span>
                  <input
                    type="checkbox"
                    checked={ehoChecks.blastChill90Min}
                    onChange={(e) => setEhoChecks((prev) => ({ ...prev, blastChill90Min: e.target.checked }))}
                    className="accent-emerald-500 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Twin Gastronorm transfer dropped core heat from 85°C to 4.2°C in <strong>78 minutes</strong>. Meets UK Food Safety.
                </p>
              </div>

              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-amber-400 font-bold">05. Natasha's Law 14-Allergen Notice</span>
                  <input
                    type="checkbox"
                    checked={ehoChecks.natashasLawLabel}
                    onChange={(e) => setEhoChecks((prev) => ({ ...prev, natashasLawLabel: e.target.checked }))}
                    className="accent-emerald-500 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Every food pouch and side tub clearly displays ingredients with allergens printed in <strong>BOLD CAPITALS</strong>.
                </p>
              </div>

              <div className="rounded-xl bg-stone-950 p-4 border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-amber-400 font-bold">06. Food Probe & Prep Counter Sanitization</span>
                  <input
                    type="checkbox"
                    checked={ehoChecks.surfaceSanitized}
                    onChange={(e) => setEhoChecks((prev) => ({ ...prev, surfaceSanitized: e.target.checked }))}
                    className="accent-emerald-500 h-4 w-4 cursor-pointer"
                  />
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Food-safe D10 disinfectant applied to all worktops. Digital probe sterilized with antibacterial alcohol wipe before each test.
                </p>
              </div>
            </div>

            {/* Natasha's Law Allergen Declaration for Active Drop */}
            <div className="rounded-xl border border-amber-500/30 bg-stone-950 p-4 text-xs space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Declared Allergens for Current Drop ({activeDrop.title}):
              </span>
              <div className="flex flex-wrap gap-2">
                {activeDrop.declaredAllergens.map((alg) => (
                  <span key={alg} className="rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-1 text-xs font-bold">
                    CONTAINS: {alg.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Printable DHL Labels Modal */}
        {isLabelsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <div className="w-full max-w-2xl rounded-2xl border border-stone-800 bg-stone-950 p-6 shadow-2xl relative text-xs">
              
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <Printer className="h-4 w-4 text-emerald-400" />
                  <span className="font-serif text-base font-semibold text-stone-100">
                    Official DHL Express UK 4×6 Thermal Shipping Label
                  </span>
                </div>
                <button
                  onClick={() => setIsLabelsModalOpen(false)}
                  className="text-stone-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {printAlert ? (
                <div className="my-8 text-center space-y-2">
                  <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto animate-bounce" />
                  <h4 className="font-serif text-base font-medium text-stone-100">
                    Sent to Thermal Label Printer!
                  </h4>
                  <p className="text-stone-400 text-xs">
                    Slap labels on Woolcool boxes. DHL courier collection scheduled for Thursday 14:00.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  
                  {/* Selector for which label to inspect */}
                  <div className="flex items-center justify-between text-xs font-mono text-stone-400">
                    <span>Label {selectedLabelIndex + 1} of {localBookings.length} in Batch</span>
                    <div className="flex gap-1.5 overflow-x-auto max-w-[65%] py-1">
                      {localBookings.map((b, idx) => (
                        <button
                          key={b.id}
                          onClick={() => setSelectedLabelIndex(idx)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer shrink-0 ${
                            selectedLabelIndex === idx
                              ? 'bg-amber-500 text-stone-950'
                              : 'bg-stone-900 text-stone-400 hover:text-stone-200'
                          }`}
                        >
                          #{idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4x6 Realistic Thermal Label Container */}
                  {localBookings[selectedLabelIndex] && (() => {
                    const b = localBookings[selectedLabelIndex];
                    return (
                      <div className="rounded-lg bg-white text-black p-5 font-mono border-4 border-black space-y-3 shadow-2xl">
                        
                        {/* Label Top Bar */}
                        <div className="flex justify-between items-center border-b-4 border-black pb-2 text-xs">
                          <div className="font-black text-lg tracking-tighter">DHL PARCEL UK 24</div>
                          <div className="text-right">
                            <span className="font-black text-sm block">NEXT DAY TRACKED</span>
                            <span className="text-[10px] font-bold">BY 16:00 GUARANTEED</span>
                          </div>
                        </div>

                        {/* Perishable Warning Banner */}
                        <div className="bg-black text-white p-1 text-center font-black text-xs tracking-wider uppercase">
                          ⚠️ PERISHABLE CHILLED FOOD (&lt;4°C) · WOOLCOOL 48H · KEEP UPRIGHT
                        </div>

                        {/* From & To Addresses */}
                        <div className="grid grid-cols-2 gap-4 text-xs pt-1 border-b-2 border-black pb-3">
                          <div>
                            <span className="text-[9px] text-gray-500 block uppercase">FROM (SHIPPER):</span>
                            <div className="font-bold text-xs">Chef TKW · Gourmet Soup Lab</div>
                            <div className="text-[10px]">Gourmet Soup Lab Prep Hub · Direct Courier Dispatch</div>
                            <div className="text-[10px]">London UK Mainland</div>
                          </div>
                          <div>
                            <span className="text-[9px] text-gray-500 block uppercase">DELIVER TO (RECIPIENT):</span>
                            <div className="font-bold text-sm">{b.customerName}</div>
                            <div className="text-xs">{b.shippingAddress.line1}</div>
                            <div className="text-base font-black tracking-tight">
                              {b.shippingAddress.city} {b.shippingAddress.ukPostcode}
                            </div>
                            <div className="text-[10px] text-gray-600 mt-0.5">Phone: {b.customerPhone}</div>
                          </div>
                        </div>

                        {/* Mid Section: Routing Hub & Service */}
                        <div className="flex justify-between items-center text-xs py-1">
                          <div>
                            <span className="text-[10px] text-gray-600 block">ROUTING HUB:</span>
                            <span className="text-xl font-black">{b.shippingAddress.ukPostcode.slice(0, 3)}-HUB-01</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-gray-600 block">COLLECTION CUT-OFF:</span>
                            <span className="font-bold">THU 14:00 (DEPOT SCAN)</span>
                          </div>
                        </div>

                        {/* Barcode Graphic */}
                        <div className="border-t-2 border-black pt-3">
                          <BarcodeVisual code={b.dhlTrackingNumber} height={48} />
                        </div>

                        {/* Footer Notes */}
                        <div className="border-t-2 border-black pt-1.5 flex justify-between text-[9px] text-gray-700 font-bold">
                          <span>PACKAGE REF: {b.id}</span>
                          <span>WEIGHT: 2.85 KG</span>
                          <span>CONTENTS: CHILLED MEAL KIT</span>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="pt-3 border-t border-stone-800 flex justify-end gap-3">
                    <button
                      onClick={() => setIsLabelsModalOpen(false)}
                      className="px-4 py-2 rounded text-stone-400 hover:text-stone-200 text-xs cursor-pointer"
                    >
                      Close Preview
                    </button>
                    <button
                      onClick={handleSimulateSendToPrinter}
                      className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-semibold text-white text-xs flex items-center gap-2 cursor-pointer shadow-md"
                    >
                      <Printer className="h-4 w-4" />
                      <span>Print All {localBookings.length} Labels (Thermal 4×6)</span>
                    </button>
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
