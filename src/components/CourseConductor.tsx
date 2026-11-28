import React, { useState, useEffect, useRef } from 'react';
import { MEAL_PRESETS } from '../data/coursePresets';
import { MealPreset, TimedCourse } from '../types/culinary';
import { kitchenAudio } from '../services/audioChimes';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Clock, 
  Flame, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  FastForward,
  UtensilsCrossed
} from 'lucide-react';

export const CourseConductor: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<MealPreset>(MEAL_PRESETS[0]);
  const [dishes, setDishes] = useState<TimedCourse[]>(MEAL_PRESETS[0].dishes);
  
  // Timer state (seconds remaining in the whole meal orchestration)
  const maxMealSeconds = Math.max(...dishes.map((d) => (d.durationMinutes + d.restingMinutes) * 60), 60);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(maxMealSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [timeMultiplier, setTimeMultiplier] = useState<number>(1); // 1x or 10x for testing demo
  const [alertHistory, setAlertHistory] = useState<string[]>([]);
  
  // Custom dish form
  const [showAddDish, setShowAddDish] = useState<boolean>(false);
  const [newDishName, setNewDishName] = useState<string>('');
  const [newDishDuration, setNewDishDuration] = useState<number>(15);
  const [newDishResting, setNewDishResting] = useState<number>(0);
  const [newDishAppliance, setNewDishAppliance] = useState<'Oven' | 'Stovetop' | 'Board' | 'Grill'>('Stovetop');

  const triggeredAlerts = useRef<Set<string>>(new Set());

  // Reset timer when preset changes
  const loadPreset = (preset: MealPreset) => {
    setSelectedPreset(preset);
    setDishes(preset.dishes);
    const totalSec = Math.max(...preset.dishes.map((d) => (d.durationMinutes + d.restingMinutes) * 60), 60);
    setRemainingSeconds(totalSec);
    setIsRunning(false);
    triggeredAlerts.current.clear();
    setAlertHistory([]);
    kitchenAudio.playStepComplete();
  };

  // Timer tick
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            kitchenAudio.playTimerBell();
            setAlertHistory((history) => ['Dinner is served! All dishes synchronized at T-0.', ...history]);
            return 0;
          }
          return prev - 1;
        });
      }, 1000 / timeMultiplier);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeMultiplier]);

  // Check dish start thresholds
  useEffect(() => {
    dishes.forEach((dish) => {
      const dishTotalSeconds = (dish.durationMinutes + dish.restingMinutes) * 60;
      // Start alert: when remainingSeconds is at or slightly below dishTotalSeconds
      if (remainingSeconds <= dishTotalSeconds && !triggeredAlerts.current.has(`${dish.id}-start`)) {
        triggeredAlerts.current.add(`${dish.id}-start`);
        kitchenAudio.playActionNotice();
        setAlertHistory((prev) => [
          `START: Put ${dish.name} on ${dish.appliance} now (${dish.durationMinutes} min cook).`,
          ...prev
        ]);
      }

      // Rest alert: when remainingSeconds is at or below dish's resting seconds
      if (dish.restingMinutes > 0) {
        const restSeconds = dish.restingMinutes * 60;
        if (remainingSeconds <= restSeconds && !triggeredAlerts.current.has(`${dish.id}-rest`)) {
          triggeredAlerts.current.add(`${dish.id}-rest`);
          kitchenAudio.playTimerBell();
          setAlertHistory((prev) => [
            `REST: Remove ${dish.name} from heat! Rest for ${dish.restingMinutes} min to retain juices.`,
            ...prev
          ]);
        }
      }
    });
  }, [remainingSeconds, dishes]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const resetTimer = () => {
    const totalSec = Math.max(...dishes.map((d) => (d.durationMinutes + d.restingMinutes) * 60), 60);
    setRemainingSeconds(totalSec);
    setIsRunning(false);
    triggeredAlerts.current.clear();
    setAlertHistory([]);
    kitchenAudio.playStepComplete();
  };

  const handleAddCustomDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDishName.trim()) return;

    const newDish: TimedCourse = {
      id: `custom-${Date.now()}`,
      name: newDishName,
      appliance: newDishAppliance,
      durationMinutes: Number(newDishDuration) || 10,
      restingMinutes: Number(newDishResting) || 0,
      instructions: `Cook for ${newDishDuration} min on ${newDishAppliance}.`,
      startOffsetMinutes: (Number(newDishDuration) || 10) + (Number(newDishResting) || 0)
    };

    const updated = [...dishes, newDish];
    setDishes(updated);
    const totalSec = Math.max(...updated.map((d) => (d.durationMinutes + d.restingMinutes) * 60), remainingSeconds);
    setRemainingSeconds(totalSec);
    setNewDishName('');
    setShowAddDish(false);
    kitchenAudio.playStepComplete();
  };

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="border-b border-stone-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
            <span>Interactive Kitchen Tool #1</span>
            <span aria-hidden="true" className="text-stone-600">·</span>
            <span>Timing Orchestration</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
            Course Conductor (Multi-Dish Sync)
          </h2>
          <p className="mt-2 text-sm text-stone-300 max-w-3xl leading-relaxed">
            The single hardest friction point for home cooks. Set your dinner target, and this backward scheduler calculates the exact minute to fire each side dish, rest roasted meats, and pull everything hot together at T-0.
          </p>
        </div>

        {/* Preset Selector */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs text-stone-400 mr-2">Meal Scenarios:</span>
          {MEAL_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => loadPreset(preset)}
              className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedPreset.id === preset.id
                  ? 'bg-amber-500 text-stone-950 font-semibold'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white'
              }`}
            >
              {preset.title}
            </button>
          ))}
        </div>

        {/* Main Orchestration Dashboard */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Master Countdown Console (Left 5 cols) */}
          <div className="lg:col-span-5 rounded-xl border border-stone-800 bg-stone-950 p-6 sm:p-8 shadow-xl">
            <div className="text-center">
              <span className="text-xs font-mono uppercase tracking-widest text-stone-400">
                T-Minus Countdown to Table (T-0)
              </span>
              
              {/* Huge Glanceable Numerals */}
              <div className="mt-3 font-mono text-6xl sm:text-7xl font-bold tracking-tight text-amber-400 tabular-nums">
                {formatTime(remainingSeconds)}
              </div>

              <div className="mt-2 text-xs text-stone-400">
                {remainingSeconds === 0 ? (
                  <span className="text-emerald-400 font-semibold flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" /> All dishes ready to serve!
                  </span>
                ) : isRunning ? (
                  <span className="text-amber-400/90 flex items-center justify-center gap-1.5 animate-pulse">
                    <Flame className="h-3.5 w-3.5" /> Kitchen Active — Cooking in progress
                  </span>
                ) : (
                  <span>Timer paused — press Start to synchronize kitchen</span>
                )}
              </div>
            </div>

            {/* Play / Pause / Reset Controls */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setIsRunning(!isRunning);
                }}
                className={`inline-flex items-center gap-2 rounded px-5 py-2.5 text-sm font-semibold transition-all shadow-md cursor-pointer ${
                  isRunning
                    ? 'bg-rose-600 text-white hover:bg-rose-500'
                    : 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                }`}
              >
                {isRunning ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause Kitchen</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-stone-950" />
                    <span>Start Dinner Sync</span>
                  </>
                )}
              </button>

              <button
                onClick={resetTimer}
                title="Reset timer to beginning"
                className="inline-flex items-center gap-1.5 rounded border border-stone-700 bg-stone-800 px-3.5 py-2.5 text-xs font-medium text-stone-300 hover:bg-stone-700 hover:text-white transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setTimeMultiplier((prev) => (prev === 1 ? 10 : 1));
                }}
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-2.5 text-xs font-mono transition-colors ${
                  timeMultiplier > 1
                    ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                    : 'border-stone-800 bg-stone-900 text-stone-400 hover:text-stone-200'
                }`}
                title="Fast-forward speed for testing"
              >
                <FastForward className="h-3 w-3" />
                <span>{timeMultiplier}x Speed</span>
              </button>
            </div>

            {/* Live Kitchen Audio / Action Feed */}
            <div className="mt-8 border-t border-stone-800/80 pt-6">
              <div className="flex items-center justify-between text-xs text-stone-400 mb-3">
                <span className="font-mono uppercase tracking-wider">Kitchen Alert Feed</span>
                <span className="text-[11px] text-stone-500">{alertHistory.length} alerts logged</span>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {alertHistory.length === 0 ? (
                  <div className="rounded border border-stone-800/60 bg-stone-900/40 p-3 text-xs text-stone-500 text-center">
                    Alerts will chime when it's time to start or rest each dish.
                  </div>
                ) : (
                  alertHistory.map((alert, idx) => (
                    <div
                      key={idx}
                      className="rounded border border-stone-800 bg-stone-900/90 p-2.5 text-xs text-stone-200 flex items-start gap-2 shadow-sm"
                    >
                      <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{alert}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

          {/* Dish Orchestration Pipeline (Right 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-medium text-stone-100">
                  Dish Timeline & Appliance Sync
                </h3>
                <p className="text-xs text-stone-400">
                  Each dish starts at its calculated T-minus offset to reach peak serving temperature together.
                </p>
              </div>

              <button
                onClick={() => setShowAddDish(!showAddDish)}
                className="inline-flex items-center gap-1.5 rounded border border-stone-700 bg-stone-800 px-3 py-1.5 text-xs font-medium text-stone-300 hover:bg-stone-700 hover:text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Dish</span>
              </button>
            </div>

            {/* Add Custom Dish Form */}
            {showAddDish && (
              <form onSubmit={handleAddCustomDish} className="rounded-lg border border-amber-500/40 bg-stone-900/95 p-4 space-y-3">
                <div className="font-medium text-xs text-amber-400">Add New Dish to Orchestration</div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-stone-400 mb-1">Dish Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Garlic Bread"
                      value={newDishName}
                      onChange={(e) => setNewDishName(e.target.value)}
                      className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs text-stone-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-400 mb-1">Cook Time (min)</label>
                    <input
                      type="number"
                      min="1"
                      max="180"
                      value={newDishDuration}
                      onChange={(e) => setNewDishDuration(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs text-stone-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-400 mb-1">Rest Time (min)</label>
                    <input
                      type="number"
                      min="0"
                      max="60"
                      value={newDishResting}
                      onChange={(e) => setNewDishResting(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full rounded border border-stone-700 bg-stone-950 px-2.5 py-1.5 text-xs text-stone-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-stone-400">Appliance:</span>
                    {(['Stovetop', 'Oven', 'Grill', 'Board'] as const).map((app) => (
                      <button
                        key={app}
                        type="button"
                        onClick={() => setNewDishAppliance(app)}
                        className={`px-2 py-1 text-[11px] rounded transition-colors ${
                          newDishAppliance === app
                            ? 'bg-stone-700 text-stone-100 font-semibold'
                            : 'text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {app}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddDish(false)}
                      className="px-2.5 py-1 text-xs text-stone-400 hover:text-stone-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded bg-amber-500 px-3 py-1 text-xs font-semibold text-stone-950 hover:bg-amber-400"
                    >
                      Add to Timeline
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Dish Cards */}
            <div className="space-y-3">
              {dishes.map((dish) => {
                const totalDishSeconds = (dish.durationMinutes + dish.restingMinutes) * 60;
                const restSeconds = dish.restingMinutes * 60;
                
                // Determine dish status
                let status: 'waiting' | 'cooking' | 'resting' | 'ready' = 'waiting';
                if (remainingSeconds > totalDishSeconds) {
                  status = 'waiting';
                } else if (remainingSeconds > restSeconds) {
                  status = 'cooking';
                } else if (remainingSeconds > 0) {
                  status = 'resting';
                } else {
                  status = 'ready';
                }

                // Progress calculation
                const elapsedSinceStart = Math.max(0, totalDishSeconds - remainingSeconds);
                const progressPct = Math.min(100, Math.round((elapsedSinceStart / totalDishSeconds) * 100));

                return (
                  <div
                    key={dish.id}
                    className={`rounded-lg border p-4 transition-all ${
                      status === 'cooking'
                        ? 'border-amber-500/80 bg-stone-900/90 shadow-md ring-1 ring-amber-500/20'
                        : status === 'resting'
                        ? 'border-blue-500/80 bg-stone-900/90 ring-1 ring-blue-500/20'
                        : status === 'ready'
                        ? 'border-emerald-600/80 bg-stone-900/90'
                        : 'border-stone-800 bg-stone-950/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-mono text-stone-400">T-{dish.durationMinutes + dish.restingMinutes}m</span>
                          <span aria-hidden="true" className="text-stone-700">·</span>
                          <span className="text-stone-300 font-medium">{dish.appliance}</span>
                          <span aria-hidden="true" className="text-stone-700">·</span>
                          <span className="text-stone-400">{dish.durationMinutes}m cook {dish.restingMinutes > 0 && `+ ${dish.restingMinutes}m rest`}</span>
                        </div>
                        <h4 className="mt-1 text-base font-semibold text-stone-100">
                          {dish.name}
                        </h4>
                        <p className="mt-1 text-xs text-stone-400 leading-relaxed">
                          {dish.instructions}
                        </p>
                      </div>

                      {/* Status indicator */}
                      <div className="shrink-0 text-right">
                        {status === 'waiting' && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-stone-400">
                            <Clock className="h-3.5 w-3.5" />
                            <span>Starts in {formatTime(remainingSeconds - totalDishSeconds)}</span>
                          </span>
                        )}
                        {status === 'cooking' && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400 animate-pulse">
                            <Flame className="h-4 w-4" />
                            <span>Cooking Now</span>
                          </span>
                        )}
                        {status === 'resting' && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400">
                            <span>Resting ({formatTime(remainingSeconds)} left)</span>
                          </span>
                        )}
                        {status === 'ready' && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Ready to Plate</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Timeline progress track */}
                    <div className="mt-3">
                      <div className="h-1.5 w-full rounded-full bg-stone-800 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            status === 'ready'
                              ? 'bg-emerald-500'
                              : status === 'resting'
                              ? 'bg-blue-400'
                              : 'bg-amber-500'
                          }`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
