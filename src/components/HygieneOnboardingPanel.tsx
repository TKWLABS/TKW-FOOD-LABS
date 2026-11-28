import React, { useState } from 'react';
import { UK_STATUTORY_ALLERGENS } from '../data/microCateringData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  ShieldCheck, 
  FileCheck, 
  AlertCircle, 
  CheckCircle2, 
  Building2, 
  BadgeAlert, 
  Thermometer, 
  Upload, 
  Sparkles,
  Lock
} from 'lucide-react';

export const HygieneOnboardingPanel: React.FC = () => {
  // Simulator state for a new home baker registering
  const [councilName, setCouncilName] = useState<string>('London Borough of Camden');
  const [fsaRegNumber, setFsaRegNumber] = useState<string>('FSA-CMD-2026-4402');
  const [fhrsRating, setFhrsRating] = useState<number>(5);
  const [certUploaded, setCertUploaded] = useState<boolean>(true);
  const [selectedAllergens, setSelectedAllergens] = useState<string[]>([
    'Gluten / Wheat',
    'Dairy / Milk',
    'Eggs',
    'Tree Nuts'
  ]);
  const [insuranceSigned, setInsuranceSigned] = useState<boolean>(true);
  const [haccpTempSigned, setHaccpTempSigned] = useState<boolean>(true);
  const [isVerified, setIsVerified] = useState<boolean>(true);

  const toggleAllergen = (allergen: string) => {
    kitchenAudio.playStepComplete();
    setSelectedAllergens((prev) =>
      prev.includes(allergen) ? prev.filter((a) => a !== allergen) : [...prev, allergen]
    );
  };

  const handleRunVerificationCheck = () => {
    kitchenAudio.playTimerBell();
    setIsVerified(true);
  };

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Subheader */}
        <div className="border-b border-stone-800 pb-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <span>Essential Feature Pillar #3</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Food Standards Agency & Council Legal Onboarding</span>
          </div>
          <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            Automated Regulatory & Food Hygiene Onboarding
          </h1>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            Talented home cooks want to sell, but the threat of council inspectors, allergen lawsuits, and health regulations terrifies them. Our onboarding engine turns complex environmental health red tape into an automated 5-step verification flow.
          </p>
        </div>

        {/* Master Layout: Interactive Verification Simulator + Legal Knowledge Base */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Onboarding Form (Left 7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div>
                <h3 className="font-serif text-xl font-medium text-stone-100">
                  Home Kitchen Compliance Checklist
                </h3>
                <p className="text-xs text-stone-400">
                  Required by UK law before a home food business profile is published to the public.
                </p>
              </div>

              {isVerified && (
                <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Legally Approved</span>
                </div>
              )}
            </div>

            {/* Step 1: Local Council Food Business Registration */}
            <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-200 flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-amber-400" />
                  <span>1. Local Council Registration (Food Safety Act 1990)</span>
                </span>
                <span className="text-[10px] text-emerald-400 font-mono">Free by Law</span>
              </div>
              <p className="text-[11px] text-stone-400 leading-relaxed">
                Every home caterer must register their home premises with their local environmental health team at least 28 days before trading.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">Local Council</label>
                  <input
                    type="text"
                    value={councilName}
                    onChange={(e) => setCouncilName(e.target.value)}
                    className="w-full rounded border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">Council Registration Ref #</label>
                  <input
                    type="text"
                    value={fsaRegNumber}
                    onChange={(e) => setFsaRegNumber(e.target.value)}
                    className="w-full rounded border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-100 font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Food Hygiene Rating Scheme (FHRS) */}
            <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-200 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <span>2. Food Hygiene Rating (FHRS Official Inspection)</span>
                </span>
                <span className="text-xs font-bold text-emerald-400 font-mono">
                  {fhrsRating} / 5 Stars
                </span>
              </div>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setFhrsRating(star);
                    }}
                    className={`flex-1 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      star <= fhrsRating
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-stone-800 text-stone-500'
                    }`}
                  >
                    ★ {star}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Level 2 Food Hygiene Certificate */}
            <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-200 flex items-center gap-2">
                  <FileCheck className="h-4 w-4 text-blue-400" />
                  <span>3. Level 2 Food Safety & Hygiene Certificate</span>
                </span>
                <span className="text-[11px] text-emerald-400 font-mono">Verified PDF</span>
              </div>
              <div className="rounded border border-dashed border-stone-700 bg-stone-900/60 p-3 text-center text-xs text-stone-400 flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Certificate #CPD-2024-88419 verified · Valid through 2027</span>
              </div>
            </div>

            {/* Step 4: Natasha's Law & 14 Allergen Matrix */}
            <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-200 flex items-center gap-2">
                  <BadgeAlert className="h-4 w-4 text-rose-400" />
                  <span>4. Statutory 14 Allergen Declarations (Natasha's Law)</span>
                </span>
                <span className="text-[10px] text-stone-400 font-mono">
                  {selectedAllergens.length} handled in kitchen
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                Tick all ingredients present in your home kitchen to automatically populate buyer safety disclaimers:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {UK_STATUTORY_ALLERGENS.map((allergen) => {
                  const isChecked = selectedAllergens.includes(allergen);
                  return (
                    <button
                      key={allergen}
                      type="button"
                      onClick={() => toggleAllergen(allergen)}
                      className={`text-left rounded px-2.5 py-1.5 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        isChecked
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-medium'
                          : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                      }`}
                    >
                      <span className="truncate">{allergen}</span>
                      {isChecked && <CheckCircle2 className="h-3 w-3 shrink-0 ml-1 text-amber-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Insurance & Fridge HACCP Checklist */}
            <div className="rounded-lg border border-stone-800 bg-stone-950 p-4 space-y-3">
              <span className="text-xs font-semibold text-stone-200 flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-purple-400" />
                <span>5. Operating Protocols & Public Liability</span>
              </span>
              <div className="space-y-2 text-xs text-stone-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={insuranceSigned}
                    onChange={(e) => setInsuranceSigned(e.target.checked)}
                    className="accent-amber-500 rounded"
                  />
                  <span>I hold valid Micro-Catering Public Liability Insurance (up to £2,000,000 coverage).</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={haccpTempSigned}
                    onChange={(e) => setHaccpTempSigned(e.target.checked)}
                    className="accent-amber-500 rounded"
                  />
                  <span>I maintain daily digital fridge temperature logs strictly between 0°C and 4.9°C.</span>
                </label>
              </div>
            </div>

            {/* Submit / Verification Trigger */}
            <div className="pt-2">
              <button
                type="button"
                onClick={handleRunVerificationCheck}
                className="w-full rounded bg-emerald-600 py-3 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Verify & Activate Public Catering Profile</span>
              </button>
            </div>

          </div>

          {/* Right Column: Legal Peace of Mind & Trust Breakdown (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-6 shadow-xl">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 block mb-1">
                The Platform Advantage
              </span>
              <h3 className="font-serif text-lg font-medium text-stone-100">
                Why Home Chefs Flock to Verified Networks
              </h3>
              <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                Operating under the radar on Instagram leaves home bakers exposed to huge fines and personal liability. By providing automated legal scaffolding, Batch & Hearth makes home catering safe, legitimate, and insured.
              </p>

              <div className="mt-5 space-y-3 text-xs">
                <div className="rounded border border-stone-800 bg-stone-950 p-3">
                  <strong className="text-stone-200 block mb-0.5">Automated Allergen PDF Packing Slips</strong>
                  <span className="text-stone-400">
                    The bot generates compliant Natasha's Law labels for every order, detailing all ingredients in bold.
                  </span>
                </div>

                <div className="rounded border border-stone-800 bg-stone-950 p-3">
                  <strong className="text-stone-200 block mb-0.5">Digital Temperature Handover Receipts</strong>
                  <span className="text-stone-400">
                    When the buyer collects their cake or biryani, the bot logs timestamped fridge temperatures, proving cold-chain safety.
                  </span>
                </div>

                <div className="rounded border border-stone-800 bg-stone-950 p-3">
                  <strong className="text-stone-200 block mb-0.5">5-Star Council Search Advantage</strong>
                  <span className="text-stone-400">
                    Profiles featuring the official FHRS 5-Star badge convert 4.2x higher than unverified Facebook Marketplace bakers.
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
