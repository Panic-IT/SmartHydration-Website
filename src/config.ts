/** Everything a non-developer may need to change lives in this file. */
export const site = {
  name: 'The Smart Hydration Company',
  promise: 'Smarter hydration, designed for real life, priced with purpose.',
  city: 'Casablanca, Morocco',
};

export const shop = {
  currency: 'MAD',
  /** Prices and delivery fees below are placeholders, and the shop says so. Set to false once both are real. */
  pricesArePlaceholders: true,
  carrier: 'Cathedis',
  /** One fixed fee per city, paid by the client. PLACEHOLDERS: replace with the carrier's rates. */
  deliveryFees: {
    Agadir: 45,
    'Beni Mellal': 45,
    Casablanca: 25,
    Dakhla: 60,
    'El Jadida': 40,
    Errachidia: 50,
    Essaouira: 45,
    Fes: 45,
    Kenitra: 40,
    Khouribga: 40,
    Laayoune: 60,
    Marrakech: 45,
    Meknes: 45,
    Mohammedia: 30,
    Nador: 50,
    Ouarzazate: 50,
    Oujda: 50,
    Rabat: 35,
    Safi: 45,
    Sale: 35,
    Settat: 40,
    Tangier: 45,
    Temara: 35,
    Tetouan: 45,
  } as Record<string, number>,
  /** Any other city or town in Morocco. */
  deliveryFeeElsewhere: 60,
  maxPerLine: 20,
  payment: { label: 'Cash on delivery', note: 'You pay the driver when your order arrives.' },
};

/** Leave a value empty and the page says the address is on its way. */
export const contacts = {
  orders: '',
  trade: '',
  press: '',
  careers: '',
  general: '',
};
