export type BrandId = 'apple' | 'starbucks' | 'rolex';

export type EconomicsLayerId = 'cogs' | 'ops' | 'ecosystem' | 'brandTax';

export interface EconomicsLayer {
  id: EconomicsLayerId;
  label: string;
  shortLabel: string;
  percent: number;
  amount: string;
  color: string;
  description: string;
  tokens: string[];
}

export interface BrandCaseStudy {
  id: BrandId;
  brand: string;
  product: string;
  tagline: string;
  retailPrice: string;
  retailNumeric: number;
  formulaNote: string;
  moatInsight: string;
  layers: Record<EconomicsLayerId, EconomicsLayer>;
  layerOrder: EconomicsLayerId[];
}

export const BRAND_CASE_STUDIES: Record<BrandId, BrandCaseStudy> = {
  apple: {
    id: 'apple',
    brand: 'Apple',
    product: 'iPhone Pro',
    tagline: 'Silicon + Ecosystem Lock-In',
    retailPrice: '$999',
    retailNumeric: 999,
    formulaNote: 'RETAIL: $999  |  COGS: 28%  |  LOCK-IN: 22%  |  BRAND TAX: 35%',
    moatInsight:
      'Hardware BOM stays at 28% because iOS switching friction (22% lock-in) and flagship status equity (35% pure brand tax) anchor perceived value near $1,000.',
    layerOrder: ['cogs', 'ops', 'ecosystem', 'brandTax'],
    layers: {
      cogs: {
        id: 'cogs',
        label: 'Hardware / COGS',
        shortLabel: 'COGS',
        percent: 28,
        amount: '$280',
        color: '#F4EBDD',
        description: 'OLED display, A-series silicon, titanium chassis, camera modules, and assembly.',
        tokens: ['$', '#', '28%', '₹', '+'],
      },
      ops: {
        id: 'ops',
        label: 'R&D & Ops',
        shortLabel: 'R&D / OPS',
        percent: 15,
        amount: '$150',
        color: '#e75131',
        description: 'Custom silicon R&D, iOS software engineering, global logistics, and Apple Store overhead.',
        tokens: ['%', '15%', '@', '+', '$'],
      },
      ecosystem: {
        id: 'ecosystem',
        label: 'Ecosystem Lock-In',
        shortLabel: 'ECOSYSTEM',
        percent: 22,
        amount: '$220',
        color: '#67e8f9',
        description: 'iMessage, AirDrop, iCloud, Apple Watch & Mac continuity switching-cost moat.',
        tokens: ['@', '22%', '+', '$', '#'],
      },
      brandTax: {
        id: 'brandTax',
        label: 'Pure Brand Tax',
        shortLabel: 'BRAND TAX',
        percent: 35,
        amount: '$349',
        color: '#F5C542',
        description: 'Pure brand equity, flagship identity signaling, and pricing power above utility.',
        tokens: ['$', '35%', '@', '#', '%', '₹'],
      },
    },
  },
  starbucks: {
    id: 'starbucks',
    brand: 'Starbucks',
    product: 'Venti Latte',
    tagline: 'Third-Place Ritual & Habit Loop',
    retailPrice: '$5.75',
    retailNumeric: 5.75,
    formulaNote: 'RETAIL: $5.75  |  COGS: 14%  |  HABIT MOAT: 14%  |  BRAND TAX: 18%',
    moatInsight:
      'Espresso beans and milk cost ~$0.80, yet daily ritual convenience, app pre-order habit (14%), and lifestyle signaling (18%) command a 7x commodity markup.',
    layerOrder: ['cogs', 'ops', 'ecosystem', 'brandTax'],
    layers: {
      cogs: {
        id: 'cogs',
        label: 'Ingredients & Cup',
        shortLabel: 'COGS',
        percent: 14,
        amount: '$0.80',
        color: '#F4EBDD',
        description: 'Arabica espresso shots, steamed milk, branded paper cup, lid, and cardboard sleeve.',
        tokens: ['$', '14%', '₹', '+', '%'],
      },
      ops: {
        id: 'ops',
        label: 'Store & Labor',
        shortLabel: 'STORE / OPS',
        percent: 54,
        amount: '$3.10',
        color: '#e75131',
        description: 'Prime corner real estate rent, barista wages, espresso equipment, and store utilities.',
        tokens: ['%', '54%', '#', '+', '@'],
      },
      ecosystem: {
        id: 'ecosystem',
        label: 'Habit & App Lock-In',
        shortLabel: 'HABIT MOAT',
        percent: 14,
        amount: '$0.80',
        color: '#67e8f9',
        description: 'Mobile order-ahead convenience, Rewards Stars balance float, and drink customization.',
        tokens: ['@', '14%', '+', '%', '$'],
      },
      brandTax: {
        id: 'brandTax',
        label: 'Pure Brand Tax',
        shortLabel: 'BRAND TAX',
        percent: 18,
        amount: '$1.05',
        color: '#F5C542',
        description: 'Daily lifestyle signaling and standardized third-place predictability.',
        tokens: ['$', '18%', '@', '#', '₹'],
      },
    },
  },
  rolex: {
    id: 'rolex',
    brand: 'Rolex',
    product: 'Submariner',
    tagline: 'Engineered Scarcity & Status Anchor',
    retailPrice: '$10,250',
    retailNumeric: 10250,
    formulaNote: 'RETAIL: $10,250  |  MATERIALS: 12%  |  SCARCITY: 27%  |  BRAND TAX: 38%',
    moatInsight:
      'Controlled authorized-dealer supply (27% scarcity moat) plus century-old status equity (38% brand tax) turns steel into an appreciating Veblen asset.',
    layerOrder: ['cogs', 'ops', 'ecosystem', 'brandTax'],
    layers: {
      cogs: {
        id: 'cogs',
        label: 'Materials & Movement',
        shortLabel: 'COGS',
        percent: 12,
        amount: '$1,230',
        color: '#F4EBDD',
        description: 'Oystersteel 904L alloy, Cerachrom ceramic bezel, sapphire crystal, and caliber parts.',
        tokens: ['$', '12%', '₹', '+', '#'],
      },
      ops: {
        id: 'ops',
        label: 'Craft & Retail',
        shortLabel: 'CRAFT / AD',
        percent: 23,
        amount: '$2,358',
        color: '#e75131',
        description: 'Swiss chronometer testing, hand assembly, quality control, and authorized dealer margin.',
        tokens: ['%', '23%', '@', '+', '#'],
      },
      ecosystem: {
        id: 'ecosystem',
        label: 'Scarcity & Waitlist Moat',
        shortLabel: 'SCARCITY',
        percent: 27,
        amount: '$2,767',
        color: '#67e8f9',
        description: 'Strict authorized-dealer allocation limits and secondary-market resale floor.',
        tokens: ['@', '27%', '+', '#', '$'],
      },
      brandTax: {
        id: 'brandTax',
        label: 'Pure Brand Tax',
        shortLabel: 'BRAND TAX',
        percent: 38,
        amount: '$3,895',
        color: '#F5C542',
        description: 'Heritage storytelling, milestone gifting ritual, and instant global status signaling.',
        tokens: ['$', '38%', '@', '#', '₹', '%'],
      },
    },
  },
};

export const BRAND_ORDER: BrandId[] = ['apple', 'starbucks', 'rolex'];
