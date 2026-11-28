export interface TurnkeyFeaturePillar {
  title: string;
  description: string;
  items: string[];
}

export interface InvestmentTier {
  id: string;
  name: string;
  priceGbp: number;
  badge: string;
  targetChef: string;
  tagline?: string;
  deliverables: string[];
  pillars?: TurnkeyFeaturePillar[];
  supportLevel: string;
  isPopular?: boolean;
}

export interface EscalationPhase {
  phaseNumber: number;
  title: string;
  subtitle: string;
  monthlyRevenueTarget: string;
  physicalLocation: string;
  laborModel: string;
  coreMilestone: string;
  chefQuote: string;
}

export const LAB_METADATA = {
  brandName: 'Gourmet Soup Lab',
  tagline: 'The Science of Flavour · Chef TKW Master Operating System',
  founder: 'Chef TKW',
  experience: '41 Years Catering Elite Industry',
  manualVersion: 'Chef TKW Master Operating System',
  missionQuote: 'My private operating system. Cook 25–50 gourmet soup kits, with zero local collections and zero credit risk. Pre-orders validate demand before buying a single vegetable, packed in Woolcool, collected by DHL, and delivered nationwide next-day. Scale to consistent revenue, then train a trusted cook to expand production.',
  logoImage: '/images/gourmet_soup_lab_logo_1791386939884.jpg'
};

export const TOMMY_OPERATING_RULES = [
  {
    ruleNumber: '01',
    title: 'Pre-Orders & Market Validation First',
    badge: 'Zero Financial Exposure',
    summary: 'Never buy ingredients until real customer demand is locked in.',
    details: 'Drop announcements open Monday. Orders lock Wednesday. Only the exact number of confirmed kits gets bought at wholesale on Thursday morning. If 25 people order, 25 kits get cooked. Zero waste, zero unsold stock, zero financial risk.'
  },
  {
    ruleNumber: '02',
    title: 'Nationwide DHL Courier Only (Direct to Customer)',
    badge: 'Direct Cold-Chain Luxury',
    summary: 'High-end direct-to-door fulfillment. DHL collects directly from dispatch.',
    details: 'To deliver a true luxury dining experience nationwide, all orders are shipped in 48-hour Woolcool fleece insulation. DHL Parcel UK collects Thursday at 14:00, scans barcodes, and delivers across the UK on Friday morning.'
  },
  {
    ruleNumber: '03',
    title: 'Zero Bakery or Middleman Dependencies',
    badge: 'Total Independence',
    summary: 'We do not ask third parties for favours or rely on middlemen.',
    details: 'We maintain total quality control in-house. Artisan par-baked sourdough boules or sealed crusts are sourced directly from reliable commercial suppliers, packaged in micro-perforated sleeves, and sealed in the Woolcool box.'
  },
  {
    ruleNumber: '04',
    title: 'Train a Friend to Delegate Batch Production',
    badge: 'Escalation & Freedom',
    summary: 'Master the 25–50 kit routine, then train a trusted partner on Steps 1–20.',
    details: 'Once the weekly routine is proven and cashflow is consistent, train a trusted friend on the exact 20-step kitchen clipboard. Pay them an honest commercial day-rate for batch cooking while Chef TKW manages drops, recipes, and logistics.'
  }
];

export const ESCALATION_PHASES: EscalationPhase[] = [
  {
    phaseNumber: 1,
    title: 'Phase 1: Focused Small-Batch Production',
    subtitle: 'From Initial 25-Kit Drops to £1,050+ Clear Net Profit Each Week',
    monthlyRevenueTarget: '£4,200 – £5,000 net profit/month (40–50 kits/week)',
    physicalLocation: 'Gourmet Soup Lab Prep Hub (zero commercial debt, lean agile setup)',
    laborModel: 'Solo Chef TKW (Wednesday order lock, Thursday cook & pack, DHL doorstep pickup)',
    coreMilestone: 'Prove consistent sell-out drops and build cash reserves with zero out-of-pocket ingredient risk.',
    chefQuote: 'Never spend money before customer demand is proven. Cook strictly for confirmed orders, pack into chilled Woolcool, hand boxes to DHL courier, and pocket the margin.'
  },
  {
    phaseNumber: 2,
    title: 'Phase 2: Train a Friend & Delegate Prep',
    subtitle: 'Transitioning from Solo Cooking to Paid Team Execution',
    monthlyRevenueTarget: '£6,000 – £8,500 net profit/month (70–80 kits/week)',
    physicalLocation: 'Dedicated prep table & high-capacity under-counter chiller',
    laborModel: 'Chef TKW (logistics & recipes) + 1 trusted friend trained on Steps 1–20 paid per prep shift',
    coreMilestone: 'Friend executes Thursday batch simmering and Cryovac sealing to spec; Chef TKW handles courier dispatches.',
    chefQuote: 'Once the 20-step checklist is rock solid, bring in a reliable friend. Train them up, pay them a generous day-rate from verified pre-order profits, and free yourself from full-time cooking.'
  },
  {
    phaseNumber: 3,
    title: 'Phase 3: The Dedicated Prep Unit / Dark Kitchen',
    subtitle: 'Expanding into an Independent Commercial Facility',
    monthlyRevenueTarget: '£10,000 – £15,000 net profit/month (150–200 kits/week)',
    physicalLocation: 'Leased 250 sq ft dark kitchen / shared production unit (funded 100% from retained earnings)',
    laborModel: 'Trained friend as lead cook + 1 pack-line assistant + Chef TKW as manager',
    coreMilestone: 'Zero debt: security deposit and commercial induction pans funded entirely from accumulated soup profits.',
    chefQuote: 'The home flat is the launchpad, not the permanent ceiling. Once cash reserves hit £10,000+, take a small food prep unit and scale to 200 kits per week without touching personal savings.'
  },
  {
    phaseNumber: 4,
    title: 'Phase 4: High-Footfall Transit & Event Pods',
    subtitle: 'Direct Hot Soup Service at Transport Hubs & Matchday Venues',
    monthlyRevenueTarget: '£20,000+ net profit/month',
    physicalLocation: 'High-speed pre-heated soup dispensaries at stations, racecourses & event stadiums',
    laborModel: 'Automated thermal holding warmers operated by trained staff',
    coreMilestone: 'Combine nationwide chilled weekly drops with high-margin on-site steaming ladles.',
    chefQuote: 'Take the verified flavours straight to thousands of hungry commuters and event crowds with zero restaurant lease trap.'
  }
];

export interface UkCoverageRegion {
  region: string;
  majorHubs: string;
  transitTime: string;
  coldChainGuarantee: string;
  dhlCourierService: string;
}

export const UK_WIDE_DHL_COVERAGE: UkCoverageRegion[] = [
  {
    region: 'Greater London & South East',
    majorHubs: 'London, Reading, Brighton, Oxford, Guildford, Milton Keynes',
    transitTime: 'Next-Day Delivery (by 12:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  },
  {
    region: 'Midlands & Central England',
    majorHubs: 'Birmingham, Nottingham, Leicester, Coventry, Derby, Stoke',
    transitTime: 'Next-Day Delivery (by 12:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  },
  {
    region: 'North West & Yorkshire',
    majorHubs: 'Manchester, Liverpool, Leeds, Sheffield, Chester, York',
    transitTime: 'Next-Day Delivery (by 12:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  },
  {
    region: 'West of England & South Wales',
    majorHubs: 'Bristol, Bath, Cardiff, Swansea, Gloucester, Cheltenham',
    transitTime: 'Next-Day Delivery (by 12:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  },
  {
    region: 'North East England',
    majorHubs: 'Newcastle, Sunderland, Durham, Middlesbrough, Darlington',
    transitTime: 'Next-Day Delivery (by 12:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  },
  {
    region: 'Scotland (Mainland Central & North)',
    majorHubs: 'Edinburgh, Glasgow, Aberdeen, Dundee, Stirling, Perth, Inverness',
    transitTime: 'Next-Day Express (by 14:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Express UK Mainland Logistics'
  },
  {
    region: 'East of England & Anglia',
    majorHubs: 'Cambridge, Norwich, Ipswich, Peterborough, Colchester, Chelmsford',
    transitTime: 'Next-Day Delivery (by 12:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  },
  {
    region: 'South West Peninsula',
    majorHubs: 'Exeter, Plymouth, Truro, Taunton, Torquay, Bournemouth',
    transitTime: 'Next-Day Delivery (by 13:00)',
    coldChainGuarantee: 'Sub-4°C Woolcool Verified (48h Thermal Buffer)',
    dhlCourierService: 'DHL Parcel UK 24 Doorstep Collection'
  }
];
