import React, { useState } from 'react';
import { 
  GitBranch, 
  MessageSquare, 
  Cpu, 
  Database, 
  CreditCard, 
  ArrowRight, 
  CheckCircle2, 
  Copy, 
  Code2, 
  Sparkles,
  Zap,
  Lock
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

export const ArchitectureBlueprint: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, sectionKey: string) => {
    kitchenAudio.playStepComplete();
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionKey);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const samplePromptTemplate = `SYSTEM PROMPT: Conversational Micro-Catering Spec Extractor

You are the Batch & Hearth Intake Bot. The user is a buyer inquiring about food catering or custom baking.
Extract the following fields into valid JSON:
- event_date (ISO 8601 or natural text)
- portion_count (integer)
- food_category ("custom_cake" | "feast_platter" | "grazing_table" | "savory_catering")
- theme_or_notes (string)
- target_budget_gbp (number)
- declared_allergens (array of UK statutory allergens)
- fulfillment ("collection" | "delivery")

If any critical detail (portions, date) is missing, generate a friendly clarifying question.
Never confirm an order without calculating a 50% escrow deposit.`;

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>Engineering Blueprint</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Make.com, WhatsApp Cloud API & Escrow Architecture</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            System Architecture & Automation Blueprint
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            How to assemble the end-to-end micro-catering marketplace using lightweight modern tools: WhatsApp Cloud API for mobile-first chef response, Make.com / n8n for orchestration, and Stripe Escrow for 50% deposit security.
          </p>
        </div>

        {/* Visual Architecture Diagram (The exact ASCII flow from prompt brought to life) */}
        <div className="mt-8 rounded-xl border border-stone-800 bg-stone-950 p-6 sm:p-8 shadow-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-6">
            Dual-Sided Data & Messaging Flow
          </span>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            
            {/* Stage 1: Public & Chef Messaging */}
            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-200 mb-2">
                <MessageSquare className="h-4 w-4 text-emerald-400" />
                <span>1. Touchpoints</span>
              </div>
              <div className="space-y-1.5 text-xs text-stone-300">
                <div className="bg-stone-950 p-2 rounded border border-stone-800 font-mono text-[11px]">
                  <strong>Public:</strong> Web App / WhatsApp Intake
                </div>
                <div className="bg-stone-950 p-2 rounded border border-stone-800 font-mono text-[11px]">
                  <strong>Chef:</strong> WhatsApp Cloud API (Mobile line)
                </div>
              </div>
            </div>

            {/* Stage 2: Automation Router */}
            <div className="rounded-lg border border-amber-500/40 bg-stone-900/90 p-4 relative">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-2">
                <Zap className="h-4 w-4" />
                <span>2. Make / n8n Router</span>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                Webhook listener routes buyer messages, triggers LLM parsing, verifies chef capacity slots, and generates Stripe payment links.
              </p>
            </div>

            {/* Stage 3: LLM Parsing Engine */}
            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 mb-2">
                <Cpu className="h-4 w-4" />
                <span>3. Spec Parser</span>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                Transforms messy human chat into structured JSON tickets: date, portion counts, 14 statutory allergens, and financial quote.
              </p>
            </div>

            {/* Stage 4: Stripe Escrow & Database */}
            <div className="rounded-lg border border-stone-800 bg-stone-900/90 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 mb-2">
                <Lock className="h-4 w-4" />
                <span>4. Escrow & State</span>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                Stripe holds 50% non-refundable deposit. Kitchen slots decrement in real-time, auto-hiding fully booked home bakers.
              </p>
            </div>

          </div>
        </div>

        {/* Step-by-Step Implementation Recipes */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Recipe 1: Make.com / n8n Webhook Workflow */}
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-amber-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  Make.com Webhook Scenario Blueprint
                </h3>
              </div>
              <button
                onClick={() => copyToClipboard(`// Webhook router logic for Make.com\n// Step 1: Webhook received from WhatsApp Cloud API\n// Step 2: Router (If Buyer -> Match Chef & Prompt Deposit; If Chef -> Confirm Slot)`, 'make')}
                className="text-xs text-stone-400 hover:text-white flex items-center gap-1 font-mono"
              >
                <Copy className="h-3 w-3" />
                <span>{copiedSection === 'make' ? 'Copied!' : 'Copy Logic'}</span>
              </button>
            </div>

            <div className="space-y-3 text-xs text-stone-300">
              <div className="rounded bg-stone-950 p-3 border border-stone-800">
                <strong className="text-amber-400 block mb-1">Route 1: Buyer Inbound Message</strong>
                <span>Calls LLM module with system prompt &rarr; Queries active chef slots &rarr; Generates matching card & Stripe 50% escrow payment link &rarr; Replies on WhatsApp.</span>
              </div>

              <div className="rounded bg-stone-950 p-3 border border-stone-800">
                <strong className="text-emerald-400 block mb-1">Route 2: Stripe Escrow Deposit Paid</strong>
                <span>Triggers immediate WhatsApp ping to chef: <em>"Hey Maria, £32.50 deposit paid for space cake. You have 2 slots left. Accept/Decline?"</em></span>
              </div>

              <div className="rounded bg-stone-950 p-3 border border-stone-800">
                <strong className="text-blue-400 block mb-1">Route 3: Chef Taps "Accept"</strong>
                <span>Deducts 1 slot from database &rarr; If slots == 0, sets <code>is_visible = false</code> in directory &rarr; Dispatches Kitchen Prep Checklist PDF to chef.</span>
              </div>
            </div>
          </div>

          {/* Recipe 2: Conversational Extraction Prompt */}
          <div className="rounded-xl border border-stone-800 bg-stone-900/95 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  LLM Extraction Prompt Template
                </h3>
              </div>
              <button
                onClick={() => copyToClipboard(samplePromptTemplate, 'prompt')}
                className="text-xs text-stone-400 hover:text-white flex items-center gap-1 font-mono"
              >
                <Copy className="h-3 w-3" />
                <span>{copiedSection === 'prompt' ? 'Copied!' : 'Copy Prompt'}</span>
              </button>
            </div>

            <div className="rounded-lg bg-black/70 p-4 border border-stone-800 text-[11px] font-mono text-stone-300 leading-relaxed overflow-x-auto max-h-60">
              <pre>{samplePromptTemplate}</pre>
            </div>

            <div className="text-[11px] text-stone-400 leading-relaxed">
              This prompt guarantees that vague client requests are turned into strict database records before the home chef ever receives the notification.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
