import React, { useState } from 'react';
import { 
  GitBranch, 
  Clock, 
  Zap, 
  CreditCard, 
  Truck, 
  MessageSquare, 
  FileSpreadsheet, 
  Copy, 
  CheckCircle2, 
  Code2,
  Lock,
  Sparkles
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

export const DropArchitectureGuide: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copySnippet = (text: string, key: string) => {
    kitchenAudio.playStepComplete();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const dhlWebhookSchema = `{
  "event": "dhl.shipment.create",
  "service_type": "DHL_PARCEL_UK_NEXT_DAY_24",
  "consignee": {
    "name": "Alex Thorne",
    "phone": "+44 7700 900224",
    "postcode": "SW1A 1AA",
    "country_code": "GB"
  },
  "package": {
    "weight_kg": 2.4,
    "dimensions_cm": { "l": 30, "w": 25, "h": 20 },
    "perishable": true,
    "thermal_grade": "Woolcool_48h"
  },
  "collection": {
    "date": "2026-10-08T14:00:00Z",
    "kitchen_ref": "KITCHEN_COMMERCIAL_01"
  }
}`;

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>Engineering Blueprint</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Zero-Waste Drop Pipeline</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Make.com, PayPal & DHL APIs</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            The UK-Wide Drop Automation Architecture
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            By shifting from on-demand cooking to a pre-order drop cycle, every step of your business can be scheduled and automated using Make.com / n8n, PayPal Smart Buttons, and DHL Shipping APIs.
          </p>
        </div>

        {/* The 4-Day Operational Drop Timeline Visual */}
        <div className="mt-8 rounded-xl border border-stone-800 bg-stone-950 p-6 sm:p-8 shadow-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-6">
            The Zero-Waste Operational Timeline
          </span>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-4 relative">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-1">
                <Clock className="h-4 w-4" />
                <span>MON 09:00 · The Drop</span>
              </div>
              <h4 className="text-sm font-semibold text-stone-100 mt-1">Menu Announcement</h4>
              <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
                Automated broadcast blasts this week's gourmet kit menu to past customers with a strict kit cap (e.g. 40 kits max).
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-4 relative">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-400 mb-1">
                <Lock className="h-4 w-4" />
                <span>WED 23:59 · The Lock</span>
              </div>
              <h4 className="text-sm font-semibold text-stone-100 mt-1">Order Cutoff Closes</h4>
              <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
                Pre-booking closes. System aggregates 1-Click PayPal payments and outputs the exact Thursday wholesale prep sheet.
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-4 relative">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-1">
                <Truck className="h-4 w-4" />
                <span>THU 14:00 · Production</span>
              </div>
              <h4 className="text-sm font-semibold text-stone-100 mt-1">Cook & DHL Handover</h4>
              <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
                Batch cook, blast chill to 2°C, pack in Woolcool thermal liners with ice packs. DHL courier collects parcel lot.
              </p>
            </div>

            <div className="rounded-lg border border-emerald-500/40 bg-stone-900/90 p-4 relative">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1">
                <CheckCircle2 className="h-4 w-4" />
                <span>FRI DAYTIME · Delivery</span>
              </div>
              <h4 className="text-sm font-semibold text-stone-100 mt-1">Nationwide Arrival</h4>
              <p className="text-[11px] text-stone-400 mt-1 leading-relaxed">
                Parcels arrive chilled across UK mainland. Automated SMS/WhatsApp pings customers with live tracking links.
              </p>
            </div>

          </div>
        </div>

        {/* Integration Stack Table & Webhook Blueprints */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Tech Stack Components */}
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <h3 className="font-serif text-lg font-medium text-stone-100 border-b border-stone-800 pb-3">
              Automated Tech Stack Architecture
            </h3>

            <div className="space-y-3 text-xs text-stone-300">
              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <div className="flex items-center justify-between text-amber-400 font-semibold mb-1">
                  <span>1. User Interface & Scarcity Gauge</span>
                  <span className="font-mono text-[10px]">Web App / WhatsApp</span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Displays live countdown to Wednesday 23:59 and real-time remaining kit inventory counter.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <div className="flex items-center justify-between text-[#0070ba] font-semibold mb-1">
                  <span>2. PayPal Express Checkout API</span>
                  <span className="font-mono text-[10px]">1-Click Smart Buttons</span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Executes instant biometric payment and passes verified UK shipping address without typing.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <div className="flex items-center justify-between text-rose-400 font-semibold mb-1">
                  <span>3. DHL Shipping API / DHL24</span>
                  <span className="font-mono text-[10px]">Tracked 24 Perishables</span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Validates mainland postcode, generates thermal barcode labels, and books Thursday 14:00 courier pickup.
                </p>
              </div>

              <div className="rounded-lg border border-stone-800 bg-stone-950 p-3.5">
                <div className="flex items-center justify-between text-emerald-400 font-semibold mb-1">
                  <span>4. Make.com / n8n Orchestrator</span>
                  <span className="font-mono text-[10px]">Webhook Router</span>
                </div>
                <p className="text-[11px] text-stone-400">
                  Aggregates pre-orders on Wednesday midnight and formats the zero-waste kitchen batching sheet.
                </p>
              </div>
            </div>
          </div>

          {/* Webhook JSON Schema Box */}
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-emerald-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  DHL Shipment Webhook Payload
                </h3>
              </div>
              <button
                onClick={() => copySnippet(dhlWebhookSchema, 'dhl')}
                className="text-xs text-stone-400 hover:text-white flex items-center gap-1 font-mono cursor-pointer"
              >
                <Copy className="h-3 w-3" />
                <span>{copiedKey === 'dhl' ? 'Copied!' : 'Copy Schema'}</span>
              </button>
            </div>

            <div className="rounded-lg bg-black/70 p-4 border border-stone-800 text-[11px] font-mono text-emerald-400 leading-relaxed overflow-x-auto max-h-72">
              <pre>{dhlWebhookSchema}</pre>
            </div>

            <div className="text-[11px] text-stone-400 leading-relaxed">
              This automated payload triggers on Wednesday at midnight, printing labels and dispatching tracking links to all paying customers before cooking begins.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
