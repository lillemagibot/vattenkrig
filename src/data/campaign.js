/**
 * Valda marknadsföringsspår (post-launch, juli 2026)
 * Spår 1: Berger-ljudklipp + Exit-adjacent messaging
 * Spår 2: Under ytan-content (Julie/Ed + vattenpris)
 */

export const SELECTED_TRACKS = [
  {
    id: 'exit-echo',
    name: 'Exit-ekot',
    priority: 1,
    oneLiner:
      'Samma röst. Nytt mörker. — Simon J Berger läser Vattenkrig.',
  },
  {
    id: 'under-ytan',
    name: 'Under ytan',
    priority: 2,
    oneLiner:
      'Vad kostar en liter — och vad döljs under den glittrande ytan?',
  },
]

export const CAMPAIGN = {
  period: 'Juli–september 2026',
  goal: 'Hålla momentum efter utgivning, konvertera Exit-/finansnoir-intresserade till läsare och ljudbokskunder.',
  primaryCta: 'Köp boken / lyssna på ljudboken',
  siteUrl: 'https://vattenkrig.se',

  messaging: {
    master:
      'En glittrande, kall värld där sex är pengar och pengar är makt. Exit möter en svensk American Psycho.',
    exitEcho: {
      headline: 'Samma röst. Nytt mörker.',
      body: 'Simon J Berger — känd från Exit — gör romandebut som ljudboksinläsare med Vattenkrig.',
      proofPoints: [
        'Inläst av Exit-skådespelaren Simon J Berger',
        'Pascal Engman: Årets mörkaste och mest spännande debut',
        'Denise Rudberg: Lapidus och Engman bör se upp, det är en ny king i stan.',
      ],
      hashtags: ['#Vattenkrig', '#Exit', '#ljudbok', '#thriller'],
    },
    underYtan: {
      headline: 'Vad kostar en liter?',
      body: 'Andra thrillers har Stureplan. Vattenkrig har vatten — råvaran som ska ta Ed till total rikedom, och spegeln Julie ser sig själv i.',
      proofPoints: [
        'Stockholm · Rivieran · Dubai',
        'Girighet möter resursbrist',
        'Julie och Ed: två vägar in i samma mörker',
      ],
      hashtags: ['#Vattenkrig', '#Underytan', '#thriller', '#finans'],
    },
  },

  channels: [
    {
      track: 'exit-echo',
      name: 'Instagram / TikTok Reels',
      format: '30–60 sek ljudklipp + text: "Samma röst. Nytt mörker."',
      cadence: '2×/vecka i 4 veckor',
    },
    {
      track: 'exit-echo',
      name: 'Storytel / BookBeat / Nextory',
      format: 'Pitch till redaktionella listor: finansnoir, Exit-adjacent',
      cadence: 'Engångs + uppföljning',
    },
    {
      track: 'exit-echo',
      name: 'Bokhandel',
      format: '"Om du gillade Exit"-skylt + ljudbokshörlur-station',
      cadence: 'Juli–augusti',
    },
    {
      track: 'under-ytan',
      name: 'Instagram karusell / LinkedIn',
      format: 'Yta vs djup + "Vad kostar en liter?" + dubbelporträtt Julie/Ed',
      cadence: '3×/vecka i 3 veckor',
    },
    {
      track: 'under-ytan',
      name: 'Sajten',
      format: 'Sektionerna Under ytan, Platser, Varför vatten, Delbara citat',
      cadence: 'Live kontinuerligt',
    },
    {
      track: 'both',
      name: 'Podd',
      format: 'Pitch: vattenbrist + girighet = thriller; Berger-vinkel',
      cadence: '4–6 poddar under Q3',
    },
  ],

  assets: [
    { id: 'berger-clip', name: 'Berger-ljudklipp 30–60 sek', owner: 'Volante / ljudboksförlag', status: 'begär' },
    { id: 'quote-cards', name: 'Delbara citatkort (Engman, Rudberg, tagline)', owner: 'Sajt', status: 'klart' },
    { id: 'water-price', name: 'Vad kostar en liter?-grafik', owner: 'Sajt', status: 'klart' },
    { id: 'dual-portrait', name: 'Julie/Ed samma kväll-content', owner: 'Sajt', status: 'klart' },
    { id: 'location-map', name: 'Platskarta med vignettes', owner: 'Sajt', status: 'klart' },
    { id: 'cover-og', name: 'Omslag + OG-bild', owner: 'Volante', status: 'finns' },
    { id: 'author-photo', name: 'Författarfoto Karin Bylund', owner: 'Volante', status: 'finns' },
  ],

  timeline: [
    {
      week: 'Vecka 1 (nu)',
      items: [
        'Publicera sajtuppdatering (ljudbok, under ytan, citat, platser)',
        'Begär Berger-klipp från Volante',
        'Förbered 6 Reels-scripts (3 Exit-eko + 3 Under ytan)',
      ],
    },
    {
      week: 'Vecka 2–3',
      items: [
        'Publicera ljudklipp + Exit-messaging',
        'Rulla "Vad kostar en liter?" + Julie/Ed-karuseller',
        'Pitcha 3 poddar',
      ],
    },
    {
      week: 'Vecka 4–6',
      items: [
        'Bokhandelskontakt: Exit-hylla + Vattenkrig-kväll',
        'LinkedIn-serie mot finansläsare',
        'Utvärdera: länkklick, ljudbokslyssningar, omnämnanden',
      ],
    },
    {
      week: 'September',
      items: [
        'Höstpitch: bokmässa / lokal turné med Volante',
        'Nyhetskrok om vatten/torka vid behov (fiktion + fakta, ingen alarmism)',
      ],
    },
  ],

  talkingPoints: [
    'Exit möter en svensk American Psycho — mellan Stockholm, rivieran och Dubai.',
    'Ljudboken inläst av Simon J Berger (Exit).',
    'Årets mörkaste debut enligt Pascal Engman.',
    'En thriller om girighet — och vatten som spekulativ råvara.',
    'David Lillemägi: från producent bakom kulisserna till thrillerdebutant.',
  ],
}

export const WATER_PRICES = [
  {
    place: 'Stockholm',
    detail: 'Kranvatten',
    price: '~0,004 kr',
    unit: 'per liter',
    tone: 'surface',
  },
  {
    place: 'USA',
    detail: 'Buteljerat i butik (vanligt drickval)',
    price: '~15 kr',
    unit: 'per liter',
    tone: 'surface',
  },
  {
    place: 'Dubai',
    detail: 'Importerat flaskvatten, lyxhotell',
    price: '40–80 kr',
    unit: 'per liter',
    tone: 'depth',
  },
  {
    place: 'Eds värld',
    detail: 'Vatten som råvara',
    price: 'Allt',
    unit: 'människor inkluderade',
    tone: 'depth',
  },
]

export const SURFACE_DEPTH = [
  {
    surface: 'Champagne på däck',
    depth: 'En råvara värderad högre än liv',
  },
  {
    surface: 'Skyskrapa över Stockholm',
    depth: 'Pengar som flyttas utan att synas',
  },
  {
    surface: 'Sugardejting-appar för de ultrarika',
    depth: 'Människor reducerade till tillgångar',
  },
  {
    surface: 'Nattklubb på Stureplan',
    depth: 'Ett dubbelliv där svaghet äcklar',
  },
]

export const LOCATIONS = [
  {
    id: 'stockholm',
    name: 'Stockholm',
    tagline: 'Skyskrapan och Stureplan',
    vignette:
      'Härifrån ser Ed ner på världen. Pengarna rör sig tyst. Nätterna är högljudda. Under ytan växer något som inte syns från takbaren.',
  },
  {
    id: 'rivieran',
    name: 'Rivieran',
    tagline: 'Glittrande, kall lyx',
    vignette:
      'Solen ligger hårt mot blanka ytor. Julie rör sig genom rum där allt har ett pris — och där en hemlig väg ut alltid måste finnas i bakhuvudet.',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    tagline: 'Öken, kapital, törst',
    vignette:
      'En stad byggd på vision och brist. Här firas framgångarna — och här blir vattnet mer än metafor. Det blir affären.',
  },
]

export const DUAL_PORTRAITS = [
  {
    moment: 'Samma kväll',
    julie: 'Hon räknar nästa nivå av rikedom — och utgången.',
    ed: 'Han firar med likasinnade. Inuti: äckel inför svaghet.',
  },
  {
    moment: 'Samma spegel',
    julie: 'Ser ljuset ovanför ytan, även när allt drar neråt.',
    ed: 'Ser människor som saknar värde — precis som vatten.',
  },
  {
    moment: 'Samma törst',
    julie: 'En väg ut som avslöjar mörkret runt henne.',
    ed: 'En besatthet som kanske kan släckas — av henne.',
  },
]

export const SHARE_QUOTES = [
  {
    id: 'engman',
    text: 'Årets mörkaste och mest spännande debut, gastkramande inblick i en cynisk värld fylld av pengar.',
    attribution: 'Pascal Engman',
  },
  {
    id: 'rudberg-short',
    text: 'Lapidus och Engman bör se upp, det är en ny king i stan.',
    attribution: 'Denise Rudberg',
  },
  {
    id: 'tagline',
    text: 'Exit möter en svensk American Psycho — någonstans mellan Stockholm, rivieran och Dubai.',
    attribution: 'Volante / Vattenkrig',
  },
  {
    id: 'hook',
    text: 'Där sex är pengar och pengar är makt. Det som döljs under ytan är värre än vi vågar tro.',
    attribution: 'Vattenkrig',
  },
]

export const AUDIOBOOK_LINKS = [
  {
    name: 'Spotify',
    href: 'https://open.spotify.com/search/Vattenkrig%20Lillem%C3%A4gi',
    primary: true,
  },
  {
    name: 'Storytel',
    href: 'https://www.storytel.com/se/search?query=Vattenkrig%20Lillem%C3%A4gi',
  },
  {
    name: 'BookBeat',
    href: 'https://www.bookbeat.com/se/search?q=Vattenkrig%20Lillem%C3%A4gi',
  },
  {
    name: 'Nextory',
    href: 'https://www.nextory.se/search/?query=Vattenkrig%20Lillem%C3%A4gi',
  },
]

export const WHY_WATER = {
  title: 'Varför vatten?',
  lead: 'I en värld där allt har ett pris är vatten det sista vi tror kan bli spekulation — tills det blir det.',
  paragraphs: [
    'Vattenkrig är en thriller om finanseliten, men den bär en annan nerv under ytan: vad händer när girighet och resursbrist driver samma narrativ? När den råvara vi tar för given — vatten — blir spelet om total rikedom?',
    'Julie och Ed rör sig genom Stockholm, rivieran och Dubai. Ytan är champagne, appar och skyskrapor. Under den finns en kall logik: människor värderas som tillgångar, och törsten — efter pengar, kontroll, varandra — tar aldrig slut.',
    'Det är därför boken heter Vattenkrig. Inte som dekoration. Som varning, satir och spänning i samma andetag.',
  ],
}
