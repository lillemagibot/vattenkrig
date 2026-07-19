/**
 * Ungefärliga vattenavtryck (liter) — pedagogiska riktvärden
 * baserade på Water Footprint Network / liknande offentliga källor.
 * Avokado satt till 68 L enligt kampanjönskemål.
 */

export const FOOD_FOOTPRINTS = [
  {
    id: 'avokado',
    name: 'Avokado',
    aliases: ['avocado', 'avokadon'],
    liters: 68,
    unit: 'per styck',
    note: 'En vanlig avokado.',
  },
  {
    id: 'banan',
    name: 'Banan',
    aliases: ['bananer'],
    liters: 160,
    unit: 'per styck',
    note: 'En medelstor banan.',
  },
  {
    id: 'apple',
    name: 'Äpple',
    aliases: ['äpplen', 'apple'],
    liters: 70,
    unit: 'per styck',
    note: 'Ett medelstort äpple.',
  },
  {
    id: 'tomat',
    name: 'Tomat',
    aliases: ['tomater'],
    liters: 13,
    unit: 'per styck',
    note: 'En vanlig tomat.',
  },
  {
    id: 'potatis',
    name: 'Potatis',
    aliases: ['potatisen'],
    liters: 25,
    unit: 'per styck',
    note: 'En medelstor potatis.',
  },
  {
    id: 'brod',
    name: 'Bröd',
    aliases: ['skiva bröd', 'brödskiva', 'en skiva bröd'],
    liters: 40,
    unit: 'per skiva',
    note: 'En skiva vitt bröd.',
  },
  {
    id: 'ris',
    name: 'Ris',
    aliases: ['risportion'],
    liters: 250,
    unit: 'per 100 g',
    note: 'Kokt ris, cirka en portion.',
  },
  {
    id: 'pasta',
    name: 'Pasta',
    aliases: ['spaghetti', 'makaroner'],
    liters: 185,
    unit: 'per 100 g',
    note: 'Torrvikt pasta.',
  },
  {
    id: 'agg',
    name: 'Ägg',
    aliases: ['egg', 'ägget'],
    liters: 200,
    unit: 'per styck',
    note: 'Ett ägg.',
  },
  {
    id: 'mjolk',
    name: 'Mjölk',
    aliases: ['mjölken', 'milk'],
    liters: 1000,
    unit: 'per liter',
    note: 'En liter komjölk.',
  },
  {
    id: 'ost',
    name: 'Ost',
    aliases: ['cheese'],
    liters: 500,
    unit: 'per 100 g',
    note: 'Hårdost, cirka 100 g.',
  },
  {
    id: 'kyckling',
    name: 'Kyckling',
    aliases: ['chicken'],
    liters: 430,
    unit: 'per 100 g',
    note: 'Kycklingkött.',
  },
  {
    id: 'notkott',
    name: 'Nötkött',
    aliases: ['biff', 'beef', 'kött', 'oxkött'],
    liters: 1540,
    unit: 'per 100 g',
    note: 'Nötkött — ett av de mest vattenkrävande.',
  },
  {
    id: 'hamburgare',
    name: 'Hamburgare',
    aliases: ['burger', 'hamburgaren'],
    liters: 2400,
    unit: 'per styck',
    note: 'En vanlig hamburgare med bröd.',
  },
  {
    id: 'kaffe',
    name: 'Kaffe',
    aliases: ['kaffekopp', 'coffee', 'espresso'],
    liters: 130,
    unit: 'per kopp',
    note: 'En vanlig kopp bryggkaffe.',
  },
  {
    id: 'te',
    name: 'Te',
    aliases: ['tekopp', 'tea'],
    liters: 30,
    unit: 'per kopp',
    note: 'En kopp te.',
  },
  {
    id: 'ol',
    name: 'Öl',
    aliases: ['beer', 'storstark'],
    liters: 150,
    unit: 'per 0,5 L',
    note: 'En halv liter öl.',
  },
  {
    id: 'vin',
    name: 'Vin',
    aliases: ['wine', 'vinsglas'],
    liters: 110,
    unit: 'per glas',
    note: 'Ett vanligt glas vin (1,5 dl).',
  },
  {
    id: 'choklad',
    name: 'Choklad',
    aliases: ['chocolate', 'kakao'],
    liters: 1700,
    unit: 'per 100 g',
    note: 'Mörk choklad.',
  },
  {
    id: 'mandel',
    name: 'Mandel',
    aliases: ['almonds', 'mandlar', 'mandeln'],
    liters: 480,
    unit: 'per 30 g',
    note: 'En näve mandlar.',
  },
  {
    id: 'havremjolk',
    name: 'Havremjölk',
    aliases: ['havredryck', 'oat milk', 'havremjölken'],
    liters: 48,
    unit: 'per liter',
    note: 'En liter havredryck — betydligt mindre än komjölk.',
  },
  {
    id: 'kanelbulle',
    name: 'Kanelbulle',
    aliases: ['kanelbullar', 'bulle', 'cinnamon bun'],
    liters: 180,
    unit: 'per styck',
    note: 'En vanlig kanelbulle.',
  },
  {
    id: 'olja',
    name: 'Olivolja',
    aliases: ['olja', 'olive oil'],
    liters: 1400,
    unit: 'per liter',
    note: 'En liter olivolja.',
  },
  {
    id: 'socker',
    name: 'Socker',
    aliases: ['sugar'],
    liters: 150,
    unit: 'per 100 g',
    note: 'Raffinerat socker.',
  },
]

/**
 * Vad kostar en liter att *dricka* — inte bara vad ledningen tar betalt.
 *
 * Kran: ungefärliga hushållstariffer (kr/liter).
 * Buteljerat: butikspris (Numbeo m.fl.), relevant där många undviker kranen.
 *
 * USA: ca 34 % anger flaskvatten som primär källa, bara ca 25 % ofiltrerad
 * kran (Vivreau/Angus Reid 2024). Numbeo: ~2,29 USD / 1,5 L ≈ 15 kr/L.
 */

export const COUNTRY_WATER_PRICES = [
  {
    id: 'se',
    country: 'Sverige',
    pricePerLiterSek: 0.004,
    source: 'Kran',
    detail: 'De flesta dricker kranvatten — priset är i princip osynligt',
    type: 'tap',
  },
  {
    id: 'uk',
    country: 'Storbritannien',
    pricePerLiterSek: 0.0035,
    source: 'Kran',
    detail: 'Kran är normalval; flaskvatten mer undantag än vana',
    type: 'tap',
  },
  {
    id: 'fr',
    country: 'Frankrike',
    pricePerLiterSek: 0.0045,
    source: 'Kran',
    detail: 'Kranvatten i hemmet; flaskvatten vanligt ute',
    type: 'tap',
  },
  {
    id: 'de',
    country: 'Tyskland',
    pricePerLiterSek: 0.006,
    source: 'Kran',
    detail: 'Kranvatten generellt betroget och ofta druckit',
    type: 'tap',
  },
  {
    id: 'ae-tap',
    country: 'Förenade Arabemiraten',
    pricePerLiterSek: 0.008,
    source: 'Kran',
    detail: 'Avsaltat kranvatten — många väljer ändå flaska',
    type: 'tap',
  },
  {
    id: 'dk',
    country: 'Danmark',
    pricePerLiterSek: 0.009,
    source: 'Kran',
    detail: 'Bland Europas dyraste kranvatten — men det dricks',
    type: 'tap',
  },
  {
    id: 'sg',
    country: 'Singapore',
    pricePerLiterSek: 0.012,
    source: 'Kran',
    detail: 'Högt förtroende för kran; importerad råvara bakom priset',
    type: 'tap',
  },
  {
    id: 'ae-bottle',
    country: 'Förenade Arabemiraten',
    pricePerLiterSek: 4.5,
    source: 'Buteljerat',
    detail: 'Butikspris ca 0,6 USD / 1,5 L — vanligt drickval',
    type: 'bottled',
  },
  {
    id: 'us',
    country: 'USA',
    pricePerLiterSek: 15,
    source: 'Buteljerat',
    detail:
      'Ca 15 kr/L i butik. Bara ~25 % dricker främst ofiltrerad kran — ~34 % anger flaska som huvudkälla',
    type: 'bottled',
  },
]

export function findFood(query) {
  const q = query.trim().toLowerCase()
  if (!q) return null

  const exact = FOOD_FOOTPRINTS.find(
    (food) =>
      food.name.toLowerCase() === q ||
      food.aliases.some((alias) => alias.toLowerCase() === q),
  )
  if (exact) return exact

  return (
    FOOD_FOOTPRINTS.find(
      (food) =>
        food.name.toLowerCase().includes(q) ||
        food.aliases.some((alias) => alias.toLowerCase().includes(q)) ||
        q.includes(food.name.toLowerCase()),
    ) ?? null
  )
}

export function formatLiters(liters) {
  if (liters >= 1000) {
    return liters.toLocaleString('sv-SE')
  }
  return String(liters)
}

export function formatPriceSek(price) {
  if (price === null || price === undefined) return null
  if (price >= 1) return `${price.toLocaleString('sv-SE')} kr`
  if (price >= 0.01) return `${price.toFixed(2).replace('.', ',')} kr`
  return `${price.toFixed(4).replace('.', ',')} kr`
}
