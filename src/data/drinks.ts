import sizes from './image-sizes.json' with { type: 'json' };

export type GroupId = 'waters' | 'iced-teas' | 'smart-drinks';

export interface Variant {
  id: string;
  name: string;
  /** File name in public/img, without size and extension. */
  image: string;
  /** Colour of the cap or can top, used in the pack graphic. */
  cap: string;
  /** Overrides the drink's own values when a variant is a different size. */
  size?: string;
  price?: number;
}

export interface Figure {
  value: string;
  label: string;
}

export interface Drink {
  slug: string;
  name: string;
  group: GroupId;
  kind: string;
  /** One plain sentence: what it is. */
  what: string;
  /** What it does, or what goes in and stays out. */
  does: string[];
  figures: Figure[];
  /** Where the figures come from. */
  source?: string;
  container: 'bottle' | 'can';
  size: string;
  /** Every size the drink comes in, when some are not shown as variants. */
  allSizes?: string[];
  variantLabel: string;
  variants: Variant[];
  /** Units in one order line: 12, or 1 for a drink sold by the bottle. */
  pack: number;
  /** Price of one pack (or one bottle) in MAD. Not needed when inShop is false. */
  price?: number;
  /** Leave out until it is confirmed: the page then says nothing about origin. */
  origin?: string;
  /** Height in the line-up, relative to the tallest drink. */
  scale: number;
  notes?: string[];
  /** The picture is a photograph that fills its frame, not a cut-out. */
  photo?: boolean;
  /** False keeps the drink's page but leaves it out of the shop. */
  inShop?: boolean;
  /** Set on drinks that are not on sale yet. */
  upcoming?: string;
}

export const groups: { id: GroupId; name: string; line: string }[] = [
  { id: 'waters', name: 'waters', line: 'Table water, priced as water.' },
  { id: 'iced-teas', name: 'iced teas', line: 'Still and sparkling, in bottles and cans.' },
  { id: 'smart-drinks', name: 'smart drinks', line: 'Electrolytes and coconut water.' },
];

const launched: Drink[] = [
  {
    slug: 'niaama',
    name: 'niaama',
    group: 'waters',
    kind: 'Table water',
    what: 'Purified table water, for everyone, every day.',
    does: [
      'Water is filtered by osmosis, then bottled in Morocco.',
      'You pay for the water and the bottle, not for a mountain on the label.',
    ],
    figures: [
      { value: '9 mg', label: 'sodium per litre' },
      { value: '191 mg', label: 'dry residue per litre' },
    ],
    source: 'Niaama 1.5 L label',
    container: 'bottle',
    size: '600 ml',
    allSizes: ['330 ml', '600 ml', '1.5 L', '5 L', '8 L'],
    variantLabel: 'size',
    variants: [
      { id: '330ml', name: '330 ml', image: 'niaama-330ml', cap: '#5B2F91', size: '330 ml' },
      { id: '600ml', name: '600 ml', image: 'niaama-600ml', cap: '#5B2F91', size: '600 ml' },
      { id: '1-5l', name: '1.5 L', image: 'niaama-1-5l', cap: '#5B2F91', size: '1.5 L' },
    ],
    pack: 12,
    inShop: false,
    origin: 'Made in Morocco',
    scale: 0.8,
    notes: ['Niaama also comes in 5 L and 8 L.'],
  },
  {
    slug: 'twistea',
    name: 'twistea',
    group: 'iced-teas',
    kind: 'Iced tea with fruit juice',
    what: 'Iced tea made with tea extract and fruit juice.',
    does: ['Tea extract and fruit juice, in one bottle.', 'Made with less sugar than a conventional iced tea. We will put the figure per bottle on this page.'],
    figures: [{ value: '500 ml', label: 'in every bottle' }],
    container: 'bottle',
    size: '500 ml',
    variantLabel: 'flavour',
    variants: [
      { id: 'peach', name: 'Peach', image: 'twistea-peach', cap: '#138A3E' },
      { id: 'lemon', name: 'Lemon', image: 'twistea-lemon', cap: '#138A3E' },
    ],
    pack: 12,
    price: 60,
    origin: 'Made in Morocco',
    scale: 0.76,
  },
  {
    slug: 'shai',
    name: 'shai',
    group: 'iced-teas',
    kind: 'Real brewed iced tea',
    what: 'Iced tea brewed from real tea leaves.',
    does: ['Real tea leaves, brewed. No extracts.', 'No artificial flavours and no colouring.'],
    figures: [{ value: '49 kcal', label: 'per 500 ml bottle' }],
    source: 'The Smart Hydration Company product data',
    container: 'bottle',
    size: '500 ml',
    variantLabel: 'flavour',
    variants: [
      { id: 'mint', name: 'Mint', image: 'shai-mint', cap: '#17A046' },
      { id: 'peach', name: 'Peach', image: 'shai-peach', cap: '#F7922B' },
      { id: 'lemon', name: 'Lemon', image: 'shai-lemon', cap: '#F0CB1E' },
      { id: 'raspberry', name: 'Raspberry', image: 'shai-raspberry', cap: '#F0443E' },
    ],
    pack: 12,
    price: 96,
    origin: 'Made in Morocco',
    scale: 0.77,
  },
  {
    slug: 'sultan-iced-tea',
    name: 'sultan iced tea',
    group: 'iced-teas',
    kind: 'Still iced tea',
    what: 'Still iced tea from Sultan, a Moroccan tea name since 1936.',
    does: ['Still iced tea in three fruit flavours.', 'A 500 ml bottle that closes again.'],
    figures: [{ value: '500 ml', label: 'in every bottle' }],
    container: 'bottle',
    size: '500 ml',
    variantLabel: 'flavour',
    variants: [
      { id: 'red-fruits', name: 'Red fruits', image: 'sultan-iced-tea-red-fruits', cap: '#E4E6EA' },
      { id: 'peach', name: 'Peach', image: 'sultan-iced-tea-peach', cap: '#E4E6EA' },
      { id: 'lemon', name: 'Lemon', image: 'sultan-iced-tea-lemon', cap: '#E4E6EA' },
    ],
    pack: 12,
    price: 66,
    scale: 0.74,
  },
  {
    slug: 'sultan-soda-tea',
    name: 'sultan soda tea',
    group: 'iced-teas',
    kind: 'Sparkling iced tea',
    what: 'Sparkling iced tea in a 330 ml can.',
    does: ['Black tea with peach, or green tea with pink apple, ginger or tropical fruit.', 'Bubbles and tea, in place of a soda.'],
    figures: [{ value: '330 ml', label: 'in every can' }],
    container: 'can',
    size: '330 ml',
    variantLabel: 'flavour',
    variants: [
      { id: 'tropical', name: 'Tropical', image: 'sultan-soda-tea-tropical', cap: '#C9CDD2' },
      { id: 'peach', name: 'Peach', image: 'sultan-soda-tea-peach', cap: '#C9CDD2' },
      { id: 'pink-apple', name: 'Pink apple', image: 'sultan-soda-tea-pink-apple', cap: '#C9CDD2' },
      { id: 'ginger', name: 'Ginger', image: 'sultan-soda-tea-ginger', cap: '#C9CDD2' },
    ],
    pack: 12,
    price: 102,
    origin: 'Imported',
    scale: 0.55,
  },
  {
    slug: 'wright',
    name: 'wright',
    group: 'iced-teas',
    kind: 'Sparkling tea',
    what: 'Sparkling tea with no alcohol, in a 750 ml bottle.',
    does: ['Tea with fine bubbles and no alcohol: 0%.', 'Sold by the single bottle.'],
    figures: [
      { value: '0%', label: 'alcohol' },
      { value: '750 ml', label: 'in every bottle' },
    ],
    source: 'Wright Key West label',
    container: 'bottle',
    size: '750 ml',
    variantLabel: 'blend',
    variants: [{ id: 'key-west', name: 'Key West', image: 'wright-key-west', cap: '#D9A93A' }],
    pack: 1,
    price: 220,
    origin: 'Made in Morocco',
    scale: 1,
  },
  {
    slug: 'lyte',
    name: 'lyte',
    group: 'smart-drinks',
    kind: 'Electrolyte drink',
    what: 'A hydration drink with electrolytes.',
    does: ['Electrolytes replace what you lose when you sweat.', 'Natural flavours, no artificial colours.'],
    figures: [{ value: '500 ml', label: 'in every bottle' }],
    container: 'bottle',
    size: '500 ml',
    variantLabel: 'flavour',
    variants: [
      { id: 'blue-breeze', name: 'Blue Breeze', image: 'lyte-blue-breeze', cap: '#16161A' },
      { id: 'red-rush', name: 'Red Rush', image: 'lyte-red-rush', cap: '#16161A' },
      { id: 'berry-purple', name: 'Berry Purple', image: 'lyte-berry-purple', cap: '#16161A' },
      { id: 'white-wind', name: 'White Wind', image: 'lyte-white-wind', cap: '#16161A' },
    ],
    pack: 12,
    price: 96,
    origin: 'Made in Morocco',
    scale: 0.75,
  },
  {
    slug: 'coco',
    name: 'coco',
    group: 'smart-drinks',
    kind: 'Coconut water',
    what: '100% coconut water, in a 500 ml can.',
    does: ['Coconut water carries potassium and magnesium of its own.', 'Natural, or with mango or pineapple.'],
    figures: [{ value: '100%', label: 'coconut water' }],
    source: 'Coco Natural label',
    container: 'can',
    size: '500 ml',
    variantLabel: 'flavour',
    variants: [
      { id: 'natural', name: 'Natural', image: 'coco-natural', cap: '#C9CDD2' },
      { id: 'mango', name: 'Mango', image: 'coco-mango', cap: '#C9CDD2' },
      { id: 'pineapple', name: 'Pineapple', image: 'coco-pineapple', cap: '#C9CDD2' },
    ],
    pack: 12,
    price: 300,
    origin: 'Imported',
    scale: 0.62,
    notes: ['Coco is imported. Coconut water cannot be made in Morocco, so this is one we bring in.'],
  },
];

/**
 * Drinks that are not on sale yet live in drafts/, which git ignores.
 * They only appear when the site is built with PUBLIC_DRAFTS=1.
 */
const drafts: Drink[] = import.meta.env?.PUBLIC_DRAFTS
  ? Object.values(import.meta.glob<{ default: Drink }>('../../drafts/*.json', { eager: true })).map((m) => m.default)
  : [];

export const drinks: Drink[] = [...launched, ...drafts];

export const inGroup = (id: GroupId) => drinks.filter((d) => d.group === id);
export const findDrink = (slug: string) => drinks.find((d) => d.slug === slug);

/** Width and height of the large and small file, for layout before the image loads. */
export const imageSize = (name: string): number[] =>
  (sizes as Record<string, number[]>)[name] ?? [896, 1200, 448, 600];

export const sellable = (d: Drink) => d.inShop !== false && !d.upcoming;
export const shopDrinks = drinks.filter(sellable);

export const priceOf = (d: Drink, v: Variant) => v.price ?? d.price ?? 0;
export const sizeOf = (d: Drink, v: Variant) => v.size ?? d.size;
export const packLabel = (d: Drink) => (d.pack === 1 ? 'single bottle' : `pack of ${d.pack}`);
