import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Users,
  Store,
  Sparkles,
  ArrowRight,
  Clock,
  Target,
  FileText,
  BadgeAlert,
  Flame,
  ChefHat,
  HeartHandshake,
  Copy,
  Check,
  Star,
  Quote,
  MessageCircle,
  HelpCircle,
  ShoppingBag,
  MapPin,
  Camera
} from 'lucide-react';
import { kitchenAudio } from '../services/audioChimes';

interface CredibilityTactic {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  whyItKillsDoubt: string;
  stepByStep: string[];
  copyTemplate?: {
    label: string;
    text: string;
  };
}

export const CredibilityEngine: React.FC<{
  onOpenCustomerDrop?: () => void;
  onOpenRoadmap?: () => void;
}> = ({ onOpenCustomerDrop, onOpenRoadmap }) => {
  const [activeStrategy, setActiveStrategy] = useState<'overview' | 'bakery-trojan' | 'tasting-machine' | 'pay-on-collection' | 'guarantee-shield' | 'chef-identity'>('overview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [simulatedPreOrders, setSimulatedPreOrders] = useState<number>(24);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    kitchenAudio.playStepComplete();
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const strategies: CredibilityTactic[] = [
    {
      id: 'bakery-trojan',
      badge: 'Tactic #1 · Borrowed Trust',
      title: 'The Local Trojan Horse (Partner with an Established Bakery)',
      subtitle: 'Never build trust from zero. Borrow 10 years of reputation from a local high-street shop for £0 upfront.',
      whyItKillsDoubt: 'People won’t trust an unknown chef on Instagram. But they already trust their local independent bakery, artisan butcher, or deli. When that bakery says: "Chef TKW made soup to pair with our sourdough this Saturday", their customers buy instantly because they trust the shop.',
      stepByStep: [
        'Walk into your local independent sourdough bakery or butcher on Tuesday afternoon (quiet hours).',
        'Bring a hot sample or 2 tasting jars of your Ayrshire Leek & Potato soup.',
        'Pitch the owner: "I want to buy 30 of your sourdough boules at wholesale (£3.50 each) to include in my weekend drop. Let’s do a collaborative weekend feature."',
        'Offer the bakery: Put a counter blackboard & flyers at their till, plus they post one Instagram Story on Thursday. They make £105 on bread with zero risk.',
        'Customers collect at their bakery counter or get nationwide delivery co-branded with their beloved loaf.'
      ],
      copyTemplate: {
        label: 'In-Person Pitch to Bakery / Deli Owner',
        text: `Hey [Name], I'm Chef TKW, ex-head chef living round the corner. I love your sourdough—I buy it every week.

This Saturday I'm doing a private 30-kit drop of small-batch Ayrshire Leek & Potato Velouté, and I only want to serve it with your sourdough boules. 

I'd like to buy 30 boules from you at £3.50. We co-brand it: "Chef TKW's Winter Leek & Potato with [Bakery Name] Sourdough". If you're happy to put a small chalkboard sign on your counter and post a photo on your Instagram story on Thursday, we can even let customers collect their kits right here from your shop Saturday morning. 

You sell 30 extra loaves on Saturday, bring high-spending food lovers into your shop, and make £105 pure extra revenue without doing anything extra. Can I bring you a sample tub tomorrow to taste?`
      }
    },
    {
      id: 'tasting-machine',
      badge: 'Tactic #2 · Social Proof',
      title: 'The 10-Jar Free Tasting Run (Reviews Before Taking a Single £1)',
      subtitle: 'Never launch an empty drop page. Spend £12 on leeks & cream to get 10 verified video & photo reviews in 24 hours.',
      whyItKillsDoubt: 'When someone lands on a page with zero reviews, they think "nobody has ever bought this, it’s probably a scam". When they see 10 real photos of bowls of soup, names of local people, and quotes raving about the flavour, the buying fear vanishes.',
      stepByStep: [
        'Tuesday morning: Cook a small 5-litre batch of Ayrshire Leek & Potato soup (cost: £12 total).',
        'Decant into 10 nice glass jars or pouches with a sprig of thyme and a pat of herb butter.',
        'Deliver 10 free kits to: 2 local food Instagram accounts (1k–10k followers), 2 local pub managers/baristas, 3 foodie friends, and 3 ex-colleagues.',
        'Your only ask: "Dinner is on me tonight! All I ask: take 1 photo of the bowl on your table, and WhatsApp me your honest 1-sentence thought."',
        'Screenshot the WhatsApp messages & photos and plaster them directly onto the Customer Drop Page under "What Early Tasters Said".'
      ],
      copyTemplate: {
        label: 'WhatsApp to Local Foodies & Micro-Influencers',
        text: `Hey [Name]! I'm Chef TKW, a chef based in [Town/City]. 

I've just cooked a small pilot batch of my Ayrshire Leek & Potato Velouté with cultured farm butter and smoked oak oil. I'm doing a limited drop this weekend, but before taking any orders, I want 10 local food lovers to taste it first for free.

Can I drop off a free dinner kit for 2 on your doorstep this afternoon? No catch at all—all I ask is you heat it up for dinner tonight and send me an honest 10-second video or 1-sentence WhatsApp letting me know what you think of the flavour!`
      }
    },
    {
      id: 'pay-on-collection',
      badge: 'Tactic #3 · Zero Online Fear',
      title: 'Local Click & Collect (Pay by Card on Saturday Pickup)',
      subtitle: 'Eliminate the "unknown website payment" barrier. Let local buyers reserve online and pay face-to-face.',
      whyItKillsDoubt: 'Skeptical customers don’t want to hand PayPal or credit card details to a website they saw 2 minutes ago. But they are 100% comfortable clicking "Reserve my kit, pay £29.50 by contactless card on collection Saturday". They see the food, they see you, they tap their card. Once they eat it, they trust you forever.',
      stepByStep: [
        'On the drop page, give two buttons: "Nationwide DHL Delivery (Pre-Pay)" AND "Local Click & Collect (Pay on Saturday Pickup)".',
        'Set pickup window: Saturday 11:00 AM – 1:00 PM at your kitchen, or at your partner bakery / coffee shop door.',
        'Use a £19 SumUp or Zettle mobile card reader that connects to your iPhone/Android.',
        'When they collect, hand them the chilled kraft box, take payment in 2 seconds, and say: "I hope you love it! Text me if you have any questions about heating it up."',
        'Result: Zero scam anxiety for the customer, 30 kits sold out, and £885 collected.'
      ],
      copyTemplate: {
        label: 'Local Community Facebook / Nextdoor Announcement',
        text: `🍲 [Town/Area] Foodies — Saturday Soup Drop!

Hey neighbours! I'm Chef TKW (ex-head chef living in [Area]). 

Tired of watery supermarket soups, I'm cooking a limited batch of 30 gourmet meal kits this Saturday: Ayrshire Leek & Potato Velouté, paired with fresh artisan sourdough boule, cultured estate chive butter, and smoked finishing oil (generously serves 2–4).

To keep things easy and zero-risk:
✅ No upfront payment needed—reserve your box online, and pay £29.50 on contactless card when you pick up on Saturday between 11am–1pm at [Location/Bakery].
✅ 100% Clean Plate Guarantee: if it’s not the best soup you’ve had this winter, I’ll refund you instantly.

Only 30 kits available for Saturday. Reserve your kit here: [Link]`
      }
    },
    {
      id: 'guarantee-shield',
      badge: 'Tactic #4 · Risk Inversion',
      title: 'The "Eat It or Don’t Pay" Chef’s Guarantee',
      subtitle: 'Take 100% of the risk onto your own shoulders. Big supermarkets can’t do this; an artisan chef can.',
      whyItKillsDoubt: 'Every hesitation in the customer’s brain boils down to: "What if it tastes horrible and I just wasted £29.50?" By guaranteeing an immediate 100% refund over WhatsApp with zero hassle, you remove all risk. The customer thinks: "Worst case, it’s free. Best case, I have an incredible dinner."',
      stepByStep: [
        'Display the guarantee in bold on the drop page, in the order text, and on a printed card inside the box.',
        'The wording: "If you warm this up and don’t genuinely agree it’s one of the best soups you’ve ever eaten, WhatsApp Chef TKW directly within 24 hours. Full £29.50 refunded on the spot. You keep the sourdough and butter."',
        'Why this is safe: In gourmet food, less than 1 in 100 people will ever ask for a refund if the food is good. But having the guarantee increases conversion by 300%.'
      ],
      copyTemplate: {
        label: 'The Chef’s Guarantee Card Insert',
        text: `👨‍🍳 CHEF TKW'S "CLEAN PLATE" PROMISE

Thank you for trusting my kitchen this weekend. 

I take pride in every litre of stock and every braised Ayrshire leek in this box. If for ANY reason this meal kit does not exceed your expectations, message me directly on WhatsApp at +44 7911 234567. 

I will refund your £29.50 immediately to your account—no arguments, no returning the box, no questions asked. 

Enjoy your meal,
Chef TKW`
      }
    },
    {
      id: 'chef-identity',
      badge: 'Tactic #5 · Real Human Trust',
      title: 'The Real Chef Identity & FSA 5-Star Hygiene Anchor',
      subtitle: 'People hate nameless corporate meal kits. People LOVE supporting an independent local chef with high standards.',
      whyItKillsDoubt: 'A faceless logo looks like a dropshipping scam. A real photo of Chef TKW in whites, chopping leeks in a clean kitchen with an official Council Food Hygiene 5★ badge, proves that this is a licensed, skilled, safe culinary professional.',
      stepByStep: [
        'Display your Food Hygiene Rating (5/5 Food Standards Agency UK).',
        'State your background: "Handcrafted in small batches by Chef TKW (15 years restaurant & bistro kitchen experience). Registered Scottish Food Business."',
        'Put a direct WhatsApp button on the page: "Allergen or heating question? Chat directly with Chef TKW."',
        'When customers realize they are talking to the actual chef who cooked their food, trust is instant.'
      ]
    }
  ];

  return (
    <div className="py-8 bg-stone-900 min-h-screen text-stone-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Master Header: The Honest Reality */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-mono font-semibold text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>The Credibility Engine · Solves the #1 Problem in Food Drops</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-stone-100 leading-tight">
              "They Won’t Pay for Unknown Drops—<br className="hidden sm:inline" />
              <span className="text-amber-400">Because We Have No Credibility."</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-stone-300 leading-relaxed max-w-3xl">
              <strong>You are 100% right.</strong> Neither you, nor I, nor anyone else would give £29.50 to a stranger on the internet who popped up yesterday with no reviews, no hygiene rating, and no face. 
              <br /><br />
              <strong>Here is the secret:</strong> You do <em>not</em> sell to strangers online on day one. You use <strong>5 battle-tested trust bridges</strong> that make people buy without hesitation—even if you have zero social media followers today.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-stone-800">
              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  setActiveStrategy('bakery-trojan');
                }}
                className="rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 text-xs flex items-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <Store className="h-4 w-4" />
                <span>See Tactic #1: The Bakery Partnership</span>
              </button>

              <button
                onClick={() => {
                  kitchenAudio.playStepComplete();
                  onOpenCustomerDrop?.();
                }}
                className="rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium px-4 py-2 text-xs flex items-center gap-2 transition-all cursor-pointer border border-stone-700"
              >
                <ShoppingBag className="h-4 w-4 text-amber-400" />
                <span>See Live Trust Badges on Customer Drop Page</span>
              </button>
            </div>
          </div>
        </div>

        {/* The 5 Trust Bridges Navigation Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 bg-stone-950 p-2 rounded-xl border border-stone-800 text-xs">
          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveStrategy('overview');
            }}
            className={`px-3 py-2.5 rounded-lg font-medium text-left transition-colors cursor-pointer ${
              activeStrategy === 'overview'
                ? 'bg-stone-800 text-stone-100 border border-stone-700 font-bold'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <div className="font-mono text-[10px] text-amber-400">Overview</div>
            <div className="truncate">Why Trust Works</div>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveStrategy('bakery-trojan');
            }}
            className={`px-3 py-2.5 rounded-lg font-medium text-left transition-colors cursor-pointer ${
              activeStrategy === 'bakery-trojan'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <div className="font-mono text-[10px] text-stone-400 uppercase">Tactic 1</div>
            <div className="truncate">Bakery Trojan</div>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveStrategy('tasting-machine');
            }}
            className={`px-3 py-2.5 rounded-lg font-medium text-left transition-colors cursor-pointer ${
              activeStrategy === 'tasting-machine'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <div className="font-mono text-[10px] text-stone-400 uppercase">Tactic 2</div>
            <div className="truncate">10-Jar Tasting Run</div>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveStrategy('pay-on-collection');
            }}
            className={`px-3 py-2.5 rounded-lg font-medium text-left transition-colors cursor-pointer ${
              activeStrategy === 'pay-on-collection'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <div className="font-mono text-[10px] text-stone-400 uppercase">Tactic 3</div>
            <div className="truncate">Pay on Collection</div>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveStrategy('guarantee-shield');
            }}
            className={`px-3 py-2.5 rounded-lg font-medium text-left transition-colors cursor-pointer ${
              activeStrategy === 'guarantee-shield'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <div className="font-mono text-[10px] text-stone-400 uppercase">Tactic 4</div>
            <div className="truncate">Chef’s Guarantee</div>
          </button>

          <button
            onClick={() => {
              kitchenAudio.playStepComplete();
              setActiveStrategy('chef-identity');
            }}
            className={`px-3 py-2.5 rounded-lg font-medium text-left transition-colors cursor-pointer ${
              activeStrategy === 'chef-identity'
                ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <div className="font-mono text-[10px] text-stone-400 uppercase">Tactic 5</div>
            <div className="truncate">FSA 5★ & Identity</div>
          </button>
        </div>

        {/* Content Section based on selected tactic */}
        {activeStrategy === 'overview' && (
          <div className="space-y-6">
            
            {/* The Comparison: What Strangers Think vs The Fix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Bad Way */}
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-5 space-y-3">
                <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-semibold uppercase">
                  <BadgeAlert className="h-4 w-4" />
                  <span>The Mistake: Selling like a National Ad</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-rose-200">
                  Posting a cold PayPal link to strangers
                </h3>
                <ul className="text-xs text-rose-200/80 space-y-2 list-disc pl-4 leading-relaxed">
                  <li><strong>Customer thinks:</strong> "Who is this person? Is this food made in a dirty flat?"</li>
                  <li><strong>Customer thinks:</strong> "What if I send £29.50 and nothing turns up in the post?"</li>
                  <li><strong>Customer thinks:</strong> "What if it tastes like bland salty water?"</li>
                  <li><strong>Result:</strong> Zero clicks, zero orders, total frustration.</li>
                </ul>
              </div>

              {/* Good Way */}
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>The Real Way: Borrowing Hyper-Local Trust</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-emerald-200">
                  The 5 Trust Bridges (100% Free)
                </h3>
                <ul className="text-xs text-emerald-200/80 space-y-2 list-disc pl-4 leading-relaxed">
                  <li><strong>1. Partner with Local Bakery:</strong> You use their sourdough; their 2,000 loyal customers trust them, so they instantly trust you.</li>
                  <li><strong>2. The 10-Taster Run:</strong> Spend £12 to get 10 real photos & reviews before taking £1.</li>
                  <li><strong>3. Pay on Pickup:</strong> Let locals reserve and pay card on collection—zero internet risk.</li>
                  <li><strong>4. 100% Refund Guarantee:</strong> "Don't love it? Text me, instant full refund."</li>
                  <li><strong>5. FSA 5-Star Rating Badge:</strong> Show the official UK council hygiene accreditation.</li>
                </ul>
              </div>

            </div>

            {/* Quick Interactive Summary of the 5 Tactics */}
            <div className="rounded-xl border border-stone-800 bg-stone-950 p-6 space-y-4">
              <h3 className="font-serif text-xl font-medium text-stone-100 flex items-center gap-2">
                <Flame className="h-5 w-5 text-amber-400" />
                <span>The 5 Step Credibility Playbook</span>
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed max-w-3xl">
                Click any of the tactics below to get the exact copyable pitch scripts, WhatsApp messages, and practical instructions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {strategies.map((strat, i) => (
                  <div
                    key={strat.id}
                    onClick={() => {
                      kitchenAudio.playStepComplete();
                      setActiveStrategy(strat.id as any);
                    }}
                    className="p-4 rounded-xl border border-stone-800 bg-stone-900/60 hover:border-amber-500/50 hover:bg-stone-900 transition-all cursor-pointer space-y-2 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">
                        {strat.badge}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-stone-500 group-hover:text-amber-400 transition-colors" />
                    </div>
                    <div className="font-serif text-sm font-semibold text-stone-200 group-hover:text-white">
                      {strat.title}
                    </div>
                    <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed">
                      {strat.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Individual Tactic Views */}
        {activeStrategy !== 'overview' && (
          <div className="space-y-6">
            {strategies
              .filter((s) => s.id === activeStrategy)
              .map((strat) => (
                <div key={strat.id} className="space-y-6">
                  
                  {/* Tactic Deep Dive Header */}
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase">
                      <span>{strat.badge}</span>
                      <span className="text-stone-600">·</span>
                      <span>Zero-Cost Trust Accelerator</span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-100">
                      {strat.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
                      {strat.subtitle}
                    </p>

                    {/* Why this kills doubt */}
                    <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="leading-relaxed">
                        <strong className="text-amber-300">Why this demolishes buyer doubt:</strong> {strat.whyItKillsDoubt}
                      </div>
                    </div>
                  </div>

                  {/* Step by step execution */}
                  <div className="rounded-xl border border-stone-800 bg-stone-950 p-6 space-y-4">
                    <h3 className="font-serif text-lg font-medium text-stone-100 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      <span>How to Execute This Step-by-Step</span>
                    </h3>

                    <div className="space-y-3">
                      {strat.stepByStep.map((step, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-xs text-stone-300 bg-stone-900/60 p-3 rounded-lg border border-stone-800/80">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20 text-amber-400 font-mono text-[10px] font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Copyable Script Template if available */}
                  {strat.copyTemplate && (
                    <div className="rounded-xl border border-amber-500/30 bg-stone-950 p-6 space-y-3 shadow-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
                          <Copy className="h-4 w-4" />
                          <span>1-Click Copyable Template: {strat.copyTemplate.label}</span>
                        </div>
                        <button
                          onClick={() => handleCopy(strat.id, strat.copyTemplate!.text)}
                          className="rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-3 py-1.5 text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                        >
                          {copiedKey === strat.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Copied to Clipboard!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Script</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="rounded-lg bg-stone-900 border border-stone-800 p-4 font-mono text-xs text-stone-200 whitespace-pre-wrap leading-relaxed select-all">
                        {strat.copyTemplate.text}
                      </div>

                      <p className="text-[11px] text-stone-400 italic">
                        Tip: Edit the bracketed names [Town, Bakery, Name] to match your local area before sending.
                      </p>
                    </div>
                  )}

                  {/* Back or Next tactic button */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        setActiveStrategy('overview');
                      }}
                      className="text-xs text-stone-400 hover:text-stone-200 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      &larr; Back to all trust tactics
                    </button>

                    <button
                      onClick={() => {
                        kitchenAudio.playStepComplete();
                        onOpenCustomerDrop?.();
                      }}
                      className="rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 px-4 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-stone-700"
                    >
                      <span>Check Customer Drop Page</span>
                      <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
                    </button>
                  </div>

                </div>
              ))}
          </div>
        )}

        {/* Live Demonstration: The Proof Engine on the Live Drop */}
        <div className="rounded-xl border border-stone-800 bg-stone-950 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono uppercase text-amber-400 font-semibold">
                Proof in Action
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-medium text-stone-100 mt-0.5">
                What the Hesitant Buyer Sees When These 5 Systems Are Active
              </h3>
            </div>

            <button
              onClick={() => {
                kitchenAudio.playStepComplete();
                onOpenCustomerDrop?.();
              }}
              className="rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-2 text-xs flex items-center gap-2 cursor-pointer shadow-lg shrink-0"
            >
              <span>View the Live Customer Page</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs text-stone-300 leading-relaxed max-w-3xl">
            When you integrate these 5 elements, your drop page stops looking like an anonymous internet scheme. It looks like an exclusive, Michelin-pedigree micro-drop crafted by a real, licensed chef in partnership with the best bakery in town.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3.5 space-y-1.5">
              <div className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                <span>FSA 5★ Hygiene</span>
              </div>
              <p className="text-[11px] text-stone-400">
                Official UK Council hygiene accreditation badge prominently shown.
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3.5 space-y-1.5">
              <div className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                <Store className="h-4 w-4" />
                <span>Bakery Co-Brand</span>
              </div>
              <p className="text-[11px] text-stone-400">
                Paired with fresh sourdough from a beloved local high-street bakery.
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3.5 space-y-1.5">
              <div className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                <Star className="h-4 w-4" />
                <span>10 Verified Reviews</span>
              </div>
              <p className="text-[11px] text-stone-400">
                Quotes, photos, and ratings from the Tuesday pilot tasting run.
              </p>
            </div>

            <div className="rounded-lg border border-stone-800 bg-stone-900/60 p-3.5 space-y-1.5">
              <div className="text-amber-400 font-bold text-xs flex items-center gap-1.5">
                <ShoppingBag className="h-4 w-4" />
                <span>Pay on Pickup</span>
              </div>
              <p className="text-[11px] text-stone-400">
                Option for local pickup with contactless card payment—zero online risk.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
