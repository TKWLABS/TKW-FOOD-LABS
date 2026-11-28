import React, { useState } from 'react';
import { FLAVOR_EMERGENCIES } from '../data/flavorData';
import { FlavorEmergency } from '../types/culinary';
import { kitchenAudio } from '../services/audioChimes';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  Flame, 
  Droplets,
  RotateCcw
} from 'lucide-react';

export const FlavorRescueDoctor: React.FC = () => {
  const [selectedEmergencyId, setSelectedEmergencyId] = useState<string>(FLAVOR_EMERGENCIES[0].id);

  // Flavor Balancer Simulator state (0 to 10 scale)
  const [salt, setSalt] = useState<number>(5);
  const [acid, setAcid] = useState<number>(4);
  const [fat, setFat] = useState<number>(5);
  const [heat, setHeat] = useState<number>(3);
  const [sweet, setSweet] = useState<number>(3);

  const activeEmergency = FLAVOR_EMERGENCIES.find((e) => e.id === selectedEmergencyId) || FLAVOR_EMERGENCIES[0];

  // Dynamic feedback generator for Flavor Balancer
  const getTasteDiagnosis = () => {
    if (salt > 8) return { status: 'Critical', text: 'Salt is overpowering the palate. Counter with unsalted broth dilution, cream/butter, or a dash of acid to distract taste receptors.', color: 'text-rose-400' };
    if (acid > 8) return { status: 'Piercing', text: 'Excess acid is causing aggressive puckering. Stir in a micro-pinch of baking soda (alkaline neutralizer) or mount with cold butter.', color: 'text-amber-400' };
    if (heat > 8) return { status: 'Blazing', text: 'Capsaicin burn is high. Add whole-milk dairy (casein binds capsaicin) or sweet honey. Avoid plain water.', color: 'text-rose-400' };
    if (salt < 3 && acid < 3) return { status: 'Flat / Muddy', text: 'The dish lacks structural backbone. Before adding more salt, squeeze fresh lemon or add vinegar—acid wakes up flavors 90% of the time.', color: 'text-yellow-400' };
    if (fat > 7 && acid < 4) return { status: 'Heavy & Cloying', text: 'Fat is coating the tongue without enough acid or herbs to cut through the richness. Add sherry vinegar or lemon juice.', color: 'text-amber-300' };
    if (salt >= 4 && salt <= 7 && acid >= 4 && acid <= 7 && fat >= 4 && fat <= 7) {
      return { status: 'Harmonious', text: 'Balanced synergy. The sodium brings out savory aromas, acid provides clean lift, and fat carries long retronasal finish.', color: 'text-emerald-400' };
    }
    return { status: 'Decent', text: 'Good balance. Fine-tune by tasting with clean palate after letting hot food cool slightly on spoon.', color: 'text-stone-300' };
  };

  const diagnosis = getTasteDiagnosis();

  const resetSimulator = () => {
    setSalt(5);
    setAcid(5);
    setFat(5);
    setHeat(3);
    setSweet(3);
    kitchenAudio.playStepComplete();
  };

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-b border-stone-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-400">
            <span>Interactive Kitchen Tool #2</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Culinary Chemistry</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            The Flavor Rescue Emergency Doctor
          </h2>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            When a pot tastes wrong 10 minutes before dinner, home cooks panic. Rather than vague text, this triage system uses taste receptor biology and acid-base food chemistry to rescue oversalted, sour, or broken dishes.
          </p>
        </div>

        {/* Emergency Selector Badges (Clickable diagnostic symptoms) */}
        <div className="mt-6">
          <div className="text-xs text-stone-400 mb-2 font-medium">Select Emergency Symptom:</div>
          <div className="flex flex-wrap gap-2">
            {FLAVOR_EMERGENCIES.map((em) => (
              <button
                key={em.id}
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedEmergencyId(em.id);
                }}
                className={`rounded px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  selectedEmergencyId === em.id
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'bg-stone-800/90 text-stone-300 hover:bg-stone-700 hover:text-white border border-stone-700/60'
                }`}
              >
                {em.issue}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Grid: Emergency Triage Card & Taste Balancer Simulator */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Diagnostic & Action Plan (Left 7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-stone-800 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-rose-400 font-medium">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Immediate Kitchen Triage</span>
                </div>
                <h3 className="mt-1 font-serif text-2xl font-medium text-stone-100">
                  {activeEmergency.issue}
                </h3>
                <div className="mt-1 text-xs text-stone-400">
                  Example dishes: <span className="text-stone-300">{activeEmergency.exampleDish}</span>
                </div>
              </div>
            </div>

            {/* Symptom & Cause */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded border border-stone-800 bg-stone-950 p-3.5">
                <span className="font-semibold text-stone-300 block mb-1">Palate Symptom:</span>
                <span className="text-stone-400 leading-relaxed">{activeEmergency.symptom}</span>
              </div>
              <div className="rounded border border-stone-800 bg-stone-950 p-3.5">
                <span className="font-semibold text-stone-300 block mb-1">Chemical / Culinary Cause:</span>
                <span className="text-stone-400 leading-relaxed">{activeEmergency.culinaryCause}</span>
              </div>
            </div>

            {/* Immediate Action Steps with Science */}
            <div className="mt-6">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3">
                Actionable Remediation Protocol
              </div>
              <div className="space-y-3">
                {activeEmergency.immediateActions.map((act, i) => (
                  <div key={i} className="rounded-lg border border-stone-800 bg-stone-950/70 p-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-stone-100">
                      <span>{act.step}</span>
                      <span className="rounded bg-amber-500/10 px-2 py-0.5 text-amber-400 font-mono text-[11px]">
                        {act.amount}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-stone-400 leading-relaxed">
                      <span className="text-stone-300 font-medium">Mechanism: </span>
                      {act.science}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* What NOT to do alert (Crucial practical advice) */}
            <div className="mt-6 rounded-lg border border-rose-900/60 bg-rose-950/30 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
                <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                <span>The Dangerous Kitchen Myth (DO NOT DO THIS)</span>
              </div>
              <p className="mt-2 text-xs text-rose-200/90 leading-relaxed">
                {activeEmergency.whatNotToDo}
              </p>
            </div>

          </div>

          {/* Interactive Taste Balancer Simulator (Right 5 cols) */}
          <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-stone-950 p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-amber-400">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Taste Balancer Lab</span>
                </div>
                <h4 className="mt-0.5 font-serif text-lg font-medium text-stone-100">
                  5-Axis Palate Simulator
                </h4>
              </div>
              <button
                onClick={resetSimulator}
                title="Reset sliders to nominal"
                className="flex h-8 w-8 items-center justify-center rounded border border-stone-800 bg-stone-900 text-stone-400 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-3 text-xs text-stone-400 leading-relaxed">
              Adjust the 5 core axes to observe how sensory receptors interact in cooking:
            </p>

            {/* Sliders */}
            <div className="mt-5 space-y-4">
              
              {/* Salt */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-200">Saltiness (Sodium)</span>
                  <span className="font-mono text-stone-400">{salt} / 10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={salt}
                  onChange={(e) => setSalt(Number(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-stone-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Acid */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-200">Acidity (Citric / Acetic)</span>
                  <span className="font-mono text-stone-400">{acid} / 10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={acid}
                  onChange={(e) => setAcid(Number(e.target.value))}
                  className="w-full accent-yellow-400 h-1.5 bg-stone-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Fat */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-200">Fat & Richness (Lipids)</span>
                  <span className="font-mono text-stone-400">{fat} / 10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={fat}
                  onChange={(e) => setFat(Number(e.target.value))}
                  className="w-full accent-emerald-400 h-1.5 bg-stone-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Heat */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-200">Heat (Capsaicin / Peppery)</span>
                  <span className="font-mono text-stone-400">{heat} / 10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={heat}
                  onChange={(e) => setHeat(Number(e.target.value))}
                  className="w-full accent-rose-500 h-1.5 bg-stone-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Sweet */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-200">Sweetness (Sugars)</span>
                  <span className="font-mono text-stone-400">{sweet} / 10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={sweet}
                  onChange={(e) => setSweet(Number(e.target.value))}
                  className="w-full accent-orange-400 h-1.5 bg-stone-800 rounded-lg cursor-pointer"
                />
              </div>

            </div>

            {/* Live Diagnosis output card */}
            <div className="mt-6 rounded-lg border border-stone-800 bg-stone-900/90 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-wider text-stone-400">Palate Analysis</span>
                <span className={`font-semibold ${diagnosis.color}`}>{diagnosis.status}</span>
              </div>
              <p className="mt-2 text-xs text-stone-200 leading-relaxed">
                {diagnosis.text}
              </p>
            </div>

            {/* Culinary Axiom Callout */}
            <div className="mt-4 text-[11px] text-stone-400 flex items-start gap-2">
              <Sparkles className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                "Salt enhances aroma volatile perception; Acid cuts fat coating; Fat prolongs finish." — Salt, Fat, Acid, Heat
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
