import React, { useState, useEffect } from 'react';
import { 
  BUFFET_20_STEPS, 
  BUFFET_COURSES, 
  BuffetStepItem, 
  BuffetCourseSection 
} from '../data/buffetStepsData';
import { kitchenAudio } from '../services/audioChimes';
import { 
  CheckCircle2, 
  Circle, 
  AlertTriangle, 
  Clock, 
  Coins, 
  Wrench, 
  ShieldCheck, 
  ArrowRight, 
  Printer, 
  RotateCcw, 
  Flame, 
  ChefHat, 
  Layers, 
  Search,
  Sparkles,
  UtensilsCrossed,
  BookOpen,
  Award
} from 'lucide-react';

interface BuffetStepByStepMenuProps {
  onSelectView: (view: 'roadmap' | 'menu' | 'foh' | 'boh' | 'freeze' | 'tools' | 'startup') => void;
}

const STORAGE_KEY = 'cook_and_sell_buffet_20_steps_completed_v1';

export const BuffetStepByStepMenu: React.FC<BuffetStepByStepMenuProps> = ({
  onSelectView
}) => {
  // Completed step numbers stored in local state & localStorage
  const [completedSteps, setCompletedSteps] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading saved steps', e);
    }
    // Default initial mock progress (steps 1 and 2 done to inspire action)
    return [1, 2];
  });

  const [activeCourseFilter, setActiveCourseFilter] = useState<'all' | 'foundation' | 'coldchain' | 'thepass' | 'service'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStepId, setExpandedStepId] = useState<number | null>(3); // Step 3 expanded by default
  const [showPrintModal, setShowPrintModal] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [completedSteps]);

  const toggleStep = (stepNumber: number) => {
    kitchenAudio.playStepComplete();
    setCompletedSteps((prev) => {
      if (prev.includes(stepNumber)) {
        return prev.filter((id) => id !== stepNumber);
      } else {
        return [...prev, stepNumber];
      }
    });
  };

  const handleMarkAll = () => {
    kitchenAudio.playTimerBell();
    setCompletedSteps(BUFFET_20_STEPS.map((s) => s.stepNumber));
  };

  const handleResetProgress = () => {
    kitchenAudio.playStepComplete();
    setCompletedSteps([]);
  };

  // Filtered steps
  const filteredSteps = BUFFET_20_STEPS.filter((step) => {
    const matchesCourse = activeCourseFilter === 'all' || step.courseId === activeCourseFilter;
    const matchesSearch = 
      step.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      step.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      step.frenchCulinaryTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      step.chefTommyRule.toLowerCase().includes(searchQuery.toLowerCase()) ||
      step.equipmentNeeded.some((eq) => eq.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCourse && matchesSearch;
  });

  const percentComplete = Math.round((completedSteps.length / BUFFET_20_STEPS.length) * 100);

  const getRankBadge = (pct: number) => {
    if (pct === 100) return { label: 'Executive Banquet Chef (1,000-Cover Certified)', color: 'text-amber-300 bg-amber-500/20 border-amber-500/40' };
    if (pct >= 75) return { label: 'Station Chef de Partie (Grand Service Pass)', color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/40' };
    if (pct >= 50) return { label: 'Sous Chef (Cold Chain & Tickets Mastered)', color: 'text-sky-300 bg-sky-500/20 border-sky-500/40' };
    if (pct >= 25) return { label: 'Commis Chef (Foundational Mise en Place Ready)', color: 'text-amber-400 bg-stone-800 border-amber-500/30' };
    return { label: 'Apprentice Brigade (Line Setup In Progress)', color: 'text-stone-400 bg-stone-800 border-stone-700' };
  };

  const currentRank = getRankBadge(percentComplete);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Michelin Banquet Menu Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                The 1,000-Cover Banquet Startup Protocol
              </span>
              <span className="rounded-full border border-stone-700 bg-stone-800/80 px-2.5 py-0.5 text-[11px] font-mono text-stone-300">
                20 Sequential Kitchen Steps
              </span>
              <span className="rounded-full border border-stone-700 bg-stone-800/80 px-2.5 py-0.5 text-[11px] font-mono text-stone-300">
                Menu Degustation Format
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-stone-100 leading-tight">
              Le Menu de Brigade <span className="text-amber-400 font-serif italic">— Step 1 to Step 20</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-sans">
              Chefs know the cardinal rule of high-volume dining: <strong className="text-amber-200">never try to prep everything at once</strong>. 
              On a 1,000-cover gala, if you fire the roast before the stocks are strained and seasoned, service crashes into catastrophe. 
              We execute your home drop business like a disciplined brigade—step-by-step from base pots to nationwide cold-chain delivery.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-mono font-medium ${currentRank.color}`}>
                <Award className="h-4 w-4 shrink-0" />
                <span>Rank: {currentRank.label}</span>
              </div>
              <span className="text-xs text-stone-400 font-mono">
                {completedSteps.length} of {BUFFET_20_STEPS.length} Steps Executed ({percentComplete}%)
              </span>
            </div>
          </div>

          {/* Quick Action Station */}
          <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-5 shrink-0 flex flex-col gap-3 min-w-[280px]">
            <div className="flex items-center justify-between text-xs font-mono text-stone-400">
              <span>Banquet Readiness</span>
              <span className="text-amber-400 font-bold">{percentComplete}%</span>
            </div>
            
            {/* Visual Progress Bar */}
            <div className="w-full h-3 rounded-full bg-stone-950 overflow-hidden border border-stone-800">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-sky-400 transition-all duration-500"
                style={{ width: `${percentComplete}%` }}
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 rounded-lg border border-stone-700 bg-stone-800 hover:bg-stone-700 px-3 py-2 text-xs font-medium text-stone-200 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-stone-300" />
                <span>Print Kitchen Sheet</span>
              </button>
              
              <button
                onClick={handleResetProgress}
                title="Reset completed checkmarks"
                className="rounded-lg border border-stone-800 bg-stone-950 hover:bg-stone-800 px-3 py-2 text-xs text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              onClick={handleMarkAll}
              className="text-[11px] text-stone-400 hover:text-amber-300 text-center transition-colors underline cursor-pointer"
            >
              Mark all 20 steps complete
            </button>
          </div>
        </div>
      </div>

      {/* Chef TKW's Banquet Philosophy Box */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5 text-xs text-stone-300 space-y-2">
        <div className="flex items-center gap-2 font-serif text-sm font-medium text-amber-300">
          <ChefHat className="h-4 w-4 text-amber-400" />
          <span>Chef TKW’s Banquet Philosophy: The Order of Operation is Everything</span>
        </div>
        <p className="leading-relaxed">
          &ldquo;When young cooks fail at high-volume catering, 95% of the time it’s because they tried to do step 17 (cooking) before step 2 (hygiene registration) or step 14 (payment automation). 
          Follow this 20-step tasting menu strictly. Do not advance to Course II until Course I is completely prepped and ticked off your clipboard. 
          Discipline makes a kitchen calm, quiet, and wildly profitable.&rdquo;
        </p>
      </div>

      {/* Menu Courses Navigation & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Station Course Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                setActiveCourseFilter('all');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeCourseFilter === 'all'
                  ? 'bg-amber-500 text-stone-950 font-bold shadow'
                  : 'bg-stone-850 text-stone-400 hover:text-stone-200 hover:bg-stone-800 border border-stone-800'
              }`}
            >
              All 20 Steps (Grand Menu)
            </button>

            {BUFFET_COURSES.map((course) => {
              const isSelected = activeCourseFilter === course.id;
              return (
                <button
                  key={course.id}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveCourseFilter(course.id);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-stone-100 text-stone-950 font-bold shadow'
                      : 'bg-stone-850 text-stone-400 hover:text-stone-200 hover:bg-stone-800 border border-stone-800'
                  }`}
                >
                  <span>{course.courseNumber}</span>
                  <span className="hidden md:inline">({course.stepRange})</span>
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search steps, tools, allergens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-stone-800 bg-stone-950 pl-9 pr-3 py-1.5 text-xs text-stone-200 placeholder-stone-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

        </div>
      </div>

      {/* Courses Accordion / Degustation Menu Sections */}
      <div className="space-y-10">
        {BUFFET_COURSES.map((course) => {
          // If filtering by a specific course, skip others
          if (activeCourseFilter !== 'all' && activeCourseFilter !== course.id) {
            return null;
          }

          const stepsInCourse = filteredSteps.filter((s) => s.courseId === course.id);
          if (stepsInCourse.length === 0) return null;

          const courseStepNumbers = BUFFET_20_STEPS.filter((s) => s.courseId === course.id).map((s) => s.stepNumber);
          const courseCompletedCount = courseStepNumbers.filter((n) => completedSteps.includes(n)).length;
          const courseProgress = Math.round((courseCompletedCount / courseStepNumbers.length) * 100);

          return (
            <div 
              key={course.id} 
              className="rounded-2xl border border-stone-800 bg-stone-950/80 p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden"
            >
              {/* Decorative top border accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

              {/* Course Header Styled Like a Banquet Degustation Menu Card */}
              <div className="border-b border-stone-800/80 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono uppercase tracking-widest font-semibold ${course.accentColor}`}>
                      {course.courseNumber} · {course.stepRange}
                    </span>
                    <span className="text-stone-600">·</span>
                    <span className="text-xs font-serif italic text-stone-400">
                      {course.culinaryStation}
                    </span>
                  </div>
                  
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-stone-100">
                    {course.courseName}
                  </h2>

                  <p className="text-xs text-stone-400 italic max-w-3xl leading-relaxed">
                    &ldquo;{course.brigadeQuote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-mono text-stone-400">
                      Course Station Progress
                    </div>
                    <div className="text-sm font-mono font-bold text-amber-400">
                      {courseCompletedCount} / {courseStepNumbers.length} Done ({courseProgress}%)
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full border border-stone-700 bg-stone-900 flex items-center justify-center font-mono text-xs font-bold text-stone-200">
                    {courseProgress}%
                  </div>
                </div>
              </div>

              {/* Steps in this Course */}
              <div className="grid grid-cols-1 gap-4">
                {stepsInCourse.map((step) => {
                  const isDone = completedSteps.includes(step.stepNumber);
                  const isExpanded = expandedStepId === step.stepNumber;

                  return (
                    <div
                      key={step.stepNumber}
                      className={`rounded-xl border transition-all duration-200 ${
                        isDone 
                          ? 'border-emerald-500/30 bg-emerald-950/10' 
                          : isExpanded
                            ? 'border-amber-500/40 bg-stone-900 shadow-md'
                            : 'border-stone-800/90 bg-stone-900/40 hover:border-stone-700'
                      }`}
                    >
                      {/* Step Header Bar */}
                      <div className="p-4 sm:p-5 flex items-start gap-4">
                        
                        {/* Checkbox Button */}
                        <button
                          onClick={() => toggleStep(step.stepNumber)}
                          className="mt-0.5 shrink-0 text-stone-400 hover:text-emerald-400 transition-colors cursor-pointer"
                          title={isDone ? 'Mark step as incomplete' : 'Mark step as completed'}
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-6 w-6 text-emerald-400 fill-emerald-500/20" />
                          ) : (
                            <Circle className="h-6 w-6 text-stone-600 hover:text-stone-400" />
                          )}
                        </button>

                        {/* Title & Quick Info */}
                        <div 
                          className="flex-1 cursor-pointer select-none"
                          onClick={() => setExpandedStepId(isExpanded ? null : step.stepNumber)}
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-amber-400">
                              STEP {step.stepNumber < 10 ? `0${step.stepNumber}` : step.stepNumber}
                            </span>
                            <span className="text-stone-600">·</span>
                            <span className="text-xs font-serif italic text-stone-400">
                              {step.frenchCulinaryTitle}
                            </span>
                            {isDone && (
                              <span className="rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.2 text-[10px] font-mono text-emerald-300 font-bold ml-auto">
                                READY ON THE LINE
                              </span>
                            )}
                          </div>

                          <h3 className={`font-serif text-base sm:text-lg font-medium leading-snug ${
                            isDone ? 'text-stone-300 line-through decoration-stone-600' : 'text-stone-100'
                          }`}>
                            {step.title}
                          </h3>

                          <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                            {step.subtitle}
                          </p>

                          <div className="flex flex-wrap items-center gap-3 mt-2.5 text-[11px] font-mono text-stone-400">
                            <span className="flex items-center gap-1 text-stone-300">
                              <Clock className="h-3 w-3 text-stone-400" />
                              {step.estimatedTime}
                            </span>
                            <span>·</span>
                            <span className="flex items-center gap-1 text-stone-300">
                              <Coins className="h-3 w-3 text-amber-400" />
                              {step.estimatedCost}
                            </span>
                            <span>·</span>
                            <span className="text-stone-500 underline">
                              {isExpanded ? 'Hide details' : 'Click to view station protocol'}
                            </span>
                          </div>
                        </div>

                        {/* Direct Jump Link (If applicable) */}
                        {step.targetLinkView && (
                          <button
                            onClick={() => {
                              kitchenAudio.playStepComplete();
                              onSelectView(step.targetLinkView!);
                            }}
                            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1.5 text-xs font-medium text-amber-300 transition-colors shrink-0 cursor-pointer"
                          >
                            <span>Open Tool</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                      {/* Expandable Step Details */}
                      {isExpanded && (
                        <div className="border-t border-stone-800 bg-stone-950/70 p-4 sm:p-6 space-y-5 rounded-b-xl">
                          
                          {/* Chef TKW Rule */}
                          <div className="rounded-lg bg-stone-900 border border-stone-800 p-3.5 text-xs text-stone-300 space-y-1">
                            <div className="flex items-center gap-1.5 font-serif font-medium text-amber-300">
                              <ChefHat className="h-3.5 w-3.5 text-amber-400" />
                              <span>Chef TKW’s Station Rule</span>
                            </div>
                            <p className="italic text-stone-300 leading-relaxed pl-5">
                              &ldquo;{step.chefTommyRule}&rdquo;
                            </p>
                          </div>

                          {/* Action Protocol Checklist */}
                          <div className="space-y-2">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-300 font-semibold flex items-center gap-1.5">
                              <Layers className="h-3.5 w-3.5 text-amber-400" />
                              Banquet Brigade Action Protocol
                            </h4>
                            <div className="grid grid-cols-1 gap-2">
                              {step.actionProtocol.map((action, idx) => (
                                <div 
                                  key={idx} 
                                  className="flex items-start gap-2.5 rounded-lg border border-stone-800/80 bg-stone-900/60 p-2.5 text-xs text-stone-200"
                                >
                                  <div className="h-5 w-5 rounded-full bg-stone-800 text-amber-400 flex items-center justify-center font-mono text-[10px] font-bold shrink-0 mt-0.5">
                                    {idx + 1}
                                  </div>
                                  <span className="leading-relaxed">{action}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Equipment, Red Flags & EHO Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                            
                            {/* Equipment Needed */}
                            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3 space-y-1.5">
                              <div className="text-[11px] font-mono text-stone-400 flex items-center gap-1 font-semibold uppercase">
                                <Wrench className="h-3 w-3 text-stone-400" />
                                Equipment Station
                              </div>
                              <ul className="text-xs text-stone-300 space-y-1">
                                {step.equipmentNeeded.map((eq, i) => (
                                  <li key={i} className="flex items-center gap-1.5">
                                    <span className="h-1 w-1 rounded-full bg-amber-400" />
                                    <span>{eq}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Red Flag Warning */}
                            <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3 space-y-1.5">
                              <div className="text-[11px] font-mono text-rose-300 flex items-center gap-1 font-semibold uppercase">
                                <AlertTriangle className="h-3 w-3 text-rose-400" />
                                Red Flag (Do Not Do This)
                              </div>
                              <p className="text-xs text-rose-200 leading-relaxed">
                                {step.redFlagWarning}
                              </p>
                            </div>

                            {/* EHO / Legal Note */}
                            <div className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 space-y-1.5">
                              <div className="text-[11px] font-mono text-sky-300 flex items-center gap-1 font-semibold uppercase">
                                <ShieldCheck className="h-3 w-3 text-sky-400" />
                                EHO 5-Star Legal Standard
                              </div>
                              <p className="text-xs text-sky-200 leading-relaxed">
                                {step.ehoLegalNote}
                              </p>
                            </div>

                          </div>

                          {/* Bottom Action Footer for Step */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-800/80">
                            <button
                              onClick={() => toggleStep(step.stepNumber)}
                              className={`rounded-lg px-3 py-1.5 text-xs font-mono font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                                isDone
                                  ? 'border border-emerald-500/40 bg-emerald-500/20 text-emerald-300'
                                  : 'border border-stone-700 bg-stone-800 hover:bg-stone-700 text-stone-200'
                              }`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>{isDone ? 'Step Completed (Click to Uncheck)' : 'Mark Step Complete'}</span>
                            </button>

                            {step.targetLinkView && (
                              <button
                                onClick={() => {
                                  kitchenAudio.playStepComplete();
                                  onSelectView(step.targetLinkView!);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/20 hover:bg-amber-500/30 px-3.5 py-1.5 text-xs font-medium text-amber-200 transition-colors cursor-pointer"
                              >
                                <span>{step.targetLinkText || 'Open Tool In App'}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>

                        </div>
                      )}

                    </div>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>

      {/* Banquet Kitchen Brigade Summary Callout */}
      <div className="rounded-2xl border border-stone-800 bg-stone-950 p-6 sm:p-8 space-y-4 text-center max-w-4xl mx-auto">
        <Flame className="h-8 w-8 text-amber-400 mx-auto" />
        <h3 className="font-serif text-xl sm:text-2xl font-medium text-stone-100">
          The 1,000-Cover Banquet Guarantee
        </h3>
        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans max-w-2xl mx-auto">
          When you execute in this strict chronological order, you eliminate the three killers of home food businesses: 
          <strong> unsold perishable food waste</strong>, <strong>regulatory panic</strong>, and <strong>delivery cold-chain failure</strong>. 
          Step by step, the brigade gets it done.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onSelectView('foh')}
            className="rounded-xl border border-amber-500 bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-xs font-bold text-stone-950 transition-colors cursor-pointer"
          >
            Preview Customer Drop Page
          </button>
          <button
            onClick={() => onSelectView('boh')}
            className="rounded-xl border border-stone-700 bg-stone-800 hover:bg-stone-700 px-5 py-2.5 text-xs font-medium text-stone-200 transition-colors cursor-pointer"
          >
            Open Kitchen Clipboard
          </button>
          <button
            onClick={() => onSelectView('roadmap')}
            className="rounded-xl border border-stone-700 bg-stone-850 hover:bg-stone-800 px-5 py-2.5 text-xs font-medium text-stone-300 transition-colors cursor-pointer"
          >
            Review 150-Page Scaling Plan
          </button>
        </div>
      </div>

    </div>
  );
};
