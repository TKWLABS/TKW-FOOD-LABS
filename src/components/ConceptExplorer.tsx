import React, { useState } from 'react';
import { CULINARY_CONCEPTS } from '../data/culinaryConcepts';
import { ConceptIdea } from '../types/culinary';
import { 
  Clock, 
  ShieldAlert, 
  Scale, 
  Network, 
  Eye, 
  Layers, 
  ArrowRight, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface ConceptExplorerProps {
  onSelectTab: (tabId: string) => void;
}

export const ConceptExplorer: React.FC<ConceptExplorerProps> = ({ onSelectTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeConceptId, setActiveConceptId] = useState<string>(CULINARY_CONCEPTS[0].id);

  const categories = [
    { id: 'all', label: 'All 6 Blueprints' },
    { id: 'Timing & Orchestration', label: 'Timing & Orchestration' },
    { id: 'Flavor Science', label: 'Flavor Science' },
    { id: 'Baking & Scaling', label: 'Baking & Scaling' },
    { id: 'Workflow & UX', label: 'Workflow & UX' },
    { id: 'Inventory & Leftovers', label: 'Inventory & Leftovers' },
  ];

  const filteredConcepts = selectedCategory === 'all'
    ? CULINARY_CONCEPTS
    : CULINARY_CONCEPTS.filter((c) => c.category === selectedCategory);

  const activeConcept = CULINARY_CONCEPTS.find((c) => c.id === activeConceptId) || CULINARY_CONCEPTS[0];

  const getConceptIcon = (id: string) => {
    switch (id) {
      case 'course-conductor': return <Clock className="h-5 w-5 text-amber-400" />;
      case 'flavor-doctor': return <ShieldAlert className="h-5 w-5 text-rose-400" />;
      case 'bakers-pan-scaler': return <Scale className="h-5 w-5 text-emerald-400" />;
      case 'flavor-affinity-matrix': return <Network className="h-5 w-5 text-blue-400" />;
      case 'hands-free-mise-en-place': return <Eye className="h-5 w-5 text-purple-400" />;
      case 'leftover-component-tetris': return <Layers className="h-5 w-5 text-orange-400" />;
      default: return <Lightbulb className="h-5 w-5 text-amber-400" />;
    }
  };

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-amber-400/90">
              Product Ideation Matrix
            </div>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-100">
              6 Apps to Build for Home Cooks (Beyond Chatbots)
            </h2>
            <p className="mt-2 text-sm text-stone-400 max-w-2xl">
              Why conversation bots fail in a real kitchen, and the specific interactive tools that solve high-friction sensory problems.
            </p>
          </div>

          {/* Category Filter - Segmented buttons */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-950 p-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setSelectedCategory(cat.id);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-stone-800 text-stone-100 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Master-Detail Explorer */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Concept Navigation List (Left 5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {filteredConcepts.map((concept, index) => {
              const isSelected = concept.id === activeConceptId;
              return (
                <div
                  key={concept.id}
                  onClick={() => {
                    kitchenAudio.playStepComplete();
                    setActiveConceptId(concept.id);
                  }}
                  className={`group relative rounded-lg border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-amber-500/80 bg-stone-800/90 shadow-md ring-1 ring-amber-500/30'
                      : 'border-stone-800 bg-stone-900/60 hover:border-stone-700 hover:bg-stone-850'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 rounded border border-stone-700 bg-stone-900 p-2 shrink-0">
                      {getConceptIcon(concept.id)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between text-xs text-stone-400">
                        <span className="font-mono text-stone-300 font-medium">0{index + 1}</span>
                        <span>{concept.category}</span>
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-stone-100 group-hover:text-amber-400 transition-colors">
                        {concept.title}
                      </h3>
                      <p className="mt-1 text-xs text-stone-400 line-clamp-2 leading-relaxed">
                        {concept.tagline}
                      </p>
                    </div>
                  </div>

                  {concept.hasLiveDemo && (
                    <div className="mt-3 flex items-center justify-between pt-3 border-t border-stone-800/80 text-xs text-amber-400 font-medium">
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live Working Tool Inside App
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">Explore &rarr;</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Blueprint Deep-Dive (Right 7 cols) */}
          <div className="lg:col-span-7 rounded-xl border border-stone-800 bg-stone-900/95 p-6 sm:p-8 shadow-xl">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-stone-400">
                  <span className="text-amber-400 font-medium">{activeConcept.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Architectural Blueprint</span>
                </div>
                <h3 className="mt-1 font-serif text-2xl font-medium text-stone-100">
                  {activeConcept.title}
                </h3>
              </div>

              {activeConcept.hasLiveDemo && activeConcept.demoTabId && (
                <button
                  onClick={() => {
                    kitchenAudio.playActionNotice();
                    onSelectTab(activeConcept.demoTabId!);
                  }}
                  className="inline-flex items-center gap-2 rounded bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-400 transition-colors shrink-0 shadow-sm"
                >
                  <span>Launch Live Tool</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Tagline */}
            <p className="mt-4 text-base italic text-amber-200/90 font-serif">
              "{activeConcept.tagline}"
            </p>

            {/* Pain Point vs Why Chatbots Fail Comparison */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-stone-800 bg-stone-950/60 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-300">
                  <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>The Real Home Cook Friction</span>
                </div>
                <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                  {activeConcept.problemSummary}
                </p>
              </div>

              <div className="rounded-lg border border-rose-950/50 bg-rose-950/20 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  <span>Why Chatbots Fail Here</span>
                </div>
                <p className="mt-2 text-xs text-stone-300 leading-relaxed">
                  {activeConcept.whyChatbotsFail}
                </p>
              </div>
            </div>

            {/* Core Mechanism */}
            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                Core UI / Algorithm Mechanism
              </h4>
              <p className="mt-2 text-sm text-stone-200 leading-relaxed rounded border border-stone-800 bg-stone-950/40 p-3.5">
                {activeConcept.coreMechanism}
              </p>
            </div>

            {/* Key Features & Requirements */}
            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400">
                Essential Feature Set
              </h4>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeConcept.keyFeatures.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-stone-300">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Specs */}
            <div className="mt-6 pt-5 border-t border-stone-800">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-400">
                <Cpu className="h-3.5 w-3.5 text-stone-400" />
                <span>Recommended Engineering Stack</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                {activeConcept.techStackRecommendation.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-stone-700 bg-stone-800 px-2.5 py-1 text-stone-300 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Why Kitchens Break Chatbots: Sensory vs Conversational Reference Table */}
        <div className="mt-16 rounded-xl border border-stone-800 bg-stone-950 p-6 sm:p-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">Culinary UX Constraints</span>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-100">
              The 5 Kitchen Realities Chatbots Ignore
            </h3>
            <p className="mt-1 text-sm text-stone-400">
              Physical factors that dictate why dedicated visual software beats conversational LLM prompts in active cooking.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-800 text-stone-400">
                  <th className="py-3 px-4 font-semibold uppercase tracking-wider">Kitchen Reality</th>
                  <th className="py-3 px-4 font-semibold uppercase tracking-wider text-rose-300">Chatbot Limitation</th>
                  <th className="py-3 px-4 font-semibold uppercase tracking-wider text-emerald-300">Dedicated Software Solution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800/60 text-stone-300">
                <tr>
                  <td className="py-3.5 px-4 font-medium text-stone-100">Sticky / Floury Hands</td>
                  <td className="py-3.5 px-4 text-stone-400">Requires typing long prompts or unlocking keyboards.</td>
                  <td className="py-3.5 px-4 text-emerald-300">Knuckle-friendly touch targets, WakeLock API, audio chime triggers.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-stone-100">Multiple Heat Sources</td>
                  <td className="py-3.5 px-4 text-stone-400">Outputs 3 separate recipes without unified time coordinates.</td>
                  <td className="py-3.5 px-4 text-emerald-300">Synchronized T-Minus timeline; alerts when to start potatoes so they finish with steak.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-stone-100">Emergency Sauce Break</td>
                  <td className="py-3.5 px-4 text-stone-400">Writes 400 words explaining mayonnaise emulsion physics.</td>
                  <td className="py-3.5 px-4 text-emerald-300">2-click rescue flow: "Add 1 tsp warm water, whisk at side of pan, vortex with blender."</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-stone-100">Pan Geometry Variations</td>
                  <td className="py-3.5 px-4 text-stone-400">Hallucinates proportional scaling without correcting baking depth or heat.</td>
                  <td className="py-3.5 px-4 text-emerald-300">Calculates precise surface area ($r^2\pi$ vs $w \times l$) and adjusts oven temp & bake minutes.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-stone-100">Sightline from 5 Feet Away</td>
                  <td className="py-3.5 px-4 text-stone-400">Dense paragraphs in 14px font that lock after 30 seconds.</td>
                  <td className="py-3.5 px-4 text-emerald-300">High-contrast 36px numerals, visual progress rings, acoustic marimba chimes.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
