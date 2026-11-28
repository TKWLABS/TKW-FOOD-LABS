import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Volume2, ShieldCheck, Flame, Bell } from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface CookModeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const COOK_STEPS = [
  {
    phase: 'Phase 1: Mise en Place Prep',
    title: 'Prep Aromatics & Pat Protein Bone-Dry',
    instruction: 'Pat salmon fillets with paper towels until zero surface moisture remains. Moisture creates steam and prevents crisp golden skin. Mince garlic and segment lemons.',
    timerSeconds: 300,
    heatLevel: 'Prep Counter',
    criticalNote: 'Cold damp fish sticks to pans. Let salmon sit at room temp for 10 min.'
  },
  {
    phase: 'Phase 2: High Heat Searing',
    title: 'Preheat Skillet & Crisp Skin Side Down',
    instruction: 'Heat stainless steel or cast iron until oil shimmers. Lay fish skin-side down AWAY from you. Firmly press down with fish spatula for 20 seconds to prevent curling.',
    timerSeconds: 300, // 5 min
    heatLevel: 'Medium-High (375°F)',
    criticalNote: 'Do NOT touch or wiggle the fish. It will naturally release from the pan once Maillard crust forms.'
  },
  {
    phase: 'Phase 3: Baste & Flip',
    title: 'Mount Butter, Thyme & Lemon Baste',
    instruction: 'Flip fillets gently. Drop 2 tablespoons butter, crushed garlic, and thyme sprigs into pan. Tilt skillet and spoon foamy brown butter over fillets continuously.',
    timerSeconds: 120, // 2 min
    heatLevel: 'Medium Heat',
    criticalNote: 'Pull off heat when internal temp reads 125°F for medium-rare center.'
  },
  {
    phase: 'Phase 4: Mandatory Resting',
    title: 'Rest on Warm Board with Lemon Squeeze',
    instruction: 'Transfer fillets skin-side UP to warm board or plate. Resting allows muscle fibers to relax and retain rich moisture. Finish with flaky sea salt.',
    timerSeconds: 180, // 3 min
    heatLevel: 'Resting Board',
    criticalNote: 'Never cover crispy skin with foil, or trapped steam will soften the crackling crunch!'
  }
];

export const CookModeModal: React.FC<CookModeModalProps> = ({ isOpen, onClose }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [timerRemaining, setTimerRemaining] = useState<number>(COOK_STEPS[0].timerSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);

  const step = COOK_STEPS[currentStepIdx];

  // WakeLock API to keep kitchen screen on
  useEffect(() => {
    let wakeLockSentinel: any = null;
    const requestWakeLock = async () => {
      try {
        if ('wakeLock' in navigator) {
          wakeLockSentinel = await (navigator as any).wakeLock.request('screen');
          setWakeLockActive(true);
        }
      } catch (err) {
        // WakeLock may be rejected if battery saver is on
        setWakeLockActive(false);
      }
    };

    if (isOpen) {
      requestWakeLock();
    }

    return () => {
      if (wakeLockSentinel) {
        wakeLockSentinel.release().catch(() => {});
      }
    };
  }, [isOpen]);

  // Step timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (timerRunning) {
      interval = setInterval(() => {
        setTimerRemaining((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            kitchenAudio.playTimerBell();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning]);

  if (!isOpen) return null;

  const goToStep = (newIdx: number) => {
    if (newIdx < 0 || newIdx >= COOK_STEPS.length) return;
    kitchenAudio.playActionNotice();
    setCurrentStepIdx(newIdx);
    setTimerRemaining(COOK_STEPS[newIdx].timerSeconds);
    setTimerRunning(false);
  };

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-6 backdrop-blur-xl">
      <div className="flex h-full w-full max-w-6xl flex-col rounded-2xl border border-stone-800 bg-stone-950 p-6 sm:p-8 shadow-2xl">
        
        {/* Top HUD Bar */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-serif text-xl font-medium text-stone-100">
              Kitchen Cook Mode HUD
            </span>
            {wakeLockActive && (
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                <ShieldCheck className="h-3 w-3" /> Screen Kept Awake
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-stone-400">
              Step {currentStepIdx + 1} of {COOK_STEPS.length}
            </span>
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onClose();
              }}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Sightline Body */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
          
          {/* Left: Huge Step Instructions (Glanceable from 6 ft) */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
                {step.phase} · {step.heatLevel}
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-stone-100 leading-tight">
                {step.title}
              </h2>
            </div>

            <p className="text-lg sm:text-xl text-stone-300 leading-relaxed">
              {step.instruction}
            </p>

            {/* Critical Note */}
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200 flex items-start gap-3">
              <Flame className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Chef Rule:</strong> {step.criticalNote}
              </span>
            </div>
          </div>

          {/* Right: Giant Timer & Visual Focus */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl border border-stone-800 bg-stone-900/90 p-6 sm:p-8">
            <div className="text-xs font-mono uppercase tracking-widest text-stone-400">
              Step Execution Timer
            </div>

            <div className="mt-4 font-mono text-6xl sm:text-7xl font-bold tracking-tight text-amber-400 tabular-nums">
              {formatTimer(timerRemaining)}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setTimerRunning(!timerRunning);
                }}
                className={`flex items-center gap-2 rounded px-6 py-3 text-sm font-semibold transition-all ${
                  timerRunning
                    ? 'bg-rose-600 text-white hover:bg-rose-500'
                    : 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                }`}
              >
                {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-stone-950" />}
                <span>{timerRunning ? 'Pause' : 'Start Timer'}</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setTimerRemaining(step.timerSeconds);
                  setTimerRunning(false);
                }}
                className="flex items-center gap-1.5 rounded border border-stone-700 bg-stone-800 px-4 py-3 text-xs font-medium text-stone-300 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            </div>

            {/* Cook Visual Thumbnail */}
            <div className="mt-6 w-full rounded-lg overflow-hidden border border-stone-800 relative aspect-video bg-stone-950">
              <img
                src="/images/cast_iron_sear_1791378116993.jpg"
                alt="Pan searing in cast iron skillet"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.triedFallback) {
                    target.dataset.triedFallback = 'true';
                    target.src = '/src/assets/images/cast_iron_sear_1791378116993.jpg';
                  } else {
                    target.style.display = 'none';
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 right-2 text-[11px] text-stone-400 text-center">
                Visual target: Deep golden Maillard crust
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Giant Knuckle-Friendly Navigation Buttons */}
        <div className="flex items-center justify-between border-t border-stone-800 pt-4">
          <button
            onClick={() => goToStep(currentStepIdx - 1)}
            disabled={currentStepIdx === 0}
            className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
              currentStepIdx === 0
                ? 'opacity-40 cursor-not-allowed text-stone-600'
                : 'bg-stone-900 border border-stone-800 text-stone-300 hover:bg-stone-800 hover:text-white'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Previous Step</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {COOK_STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => goToStep(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === currentStepIdx ? 'w-8 bg-amber-500' : 'w-2.5 bg-stone-800 hover:bg-stone-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => goToStep(currentStepIdx + 1)}
            disabled={currentStepIdx === COOK_STEPS.length - 1}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${
              currentStepIdx === COOK_STEPS.length - 1
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'bg-amber-500 text-stone-950 hover:bg-amber-400'
            }`}
          >
            <span>{currentStepIdx === COOK_STEPS.length - 1 ? 'Finish Meal' : 'Next Step'}</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </div>
  );
};
