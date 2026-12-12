/**
 * Development plan for the Soi 112 plot (4 rai 2 ngan, Chanote, next to Botanica).
 * Shared content: the same file lives in the hua-hin-land and thaiplot repos.
 * Amounts are worked examples with stated assumptions, not market claims.
 */

export type PlanLang = 'en' | 'nl' | 'de'

export type Scenario = {
  id: string
  icon: string
  name: string
  forWho: string
  what: string
  how: string[]
  numbers: { label: string; value: string }[]
  watch: string
}

export type PlanContent = {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  quickAnswerTitle: string
  quickAnswer: string
  updated: string
  factsTitle: string
  facts: { label: string; value: string }[]
  scenariosTitle: string
  scenariosIntro: string
  labels: { forWho: string; what: string; how: string; numbers: string; watch: string }
  scenarios: Scenario[]
  compareTitle: string
  compareHead: [string, string, string, string]
  compareRows: [string, string, string, string][]
  rulesTitle: string
  rules: { title: string; body: string }[]
  stepsTitle: string
  steps: { title: string; body: string }[]
  faqTitle: string
  faq: { question: string; answer: string }[]
  ctaTitle: string
  ctaBody: string
  ctaLine: string
  ctaEmail: string
  ctaFull: string
  disclaimer: string
}

const en: PlanContent = {
  metaTitle: 'Soi 112 Hua Hin land: 7 development plans for 4 rai 2 ngan Chanote next to Botanica',
  metaDescription:
    'What can you build on 4 rai 2 ngan (7,200 m²) of flat Chanote land on Soi 112, Hua Hin, next to Botanica? Seven scenarios with worked numbers: own villa estate, villa + sell plots, boutique pool villas, rental villas, wellness retreat, land bank and partial purchase.',
  eyebrow: 'Soi 112 · Thap Tai · Hua Hin — development plan',
  h1: 'What can you do with 4 rai 2 ngan on Soi 112, next to Botanica?',
  quickAnswerTitle: 'The short answer',
  quickAnswer:
    'This flat 7,200 m² Chanote plot in the Soi 112 villa corridor of Hua Hin (the same road as Botanica, La Felice and Mali Prestige) suits seven realistic plans: a private estate, a villa for yourself plus up to 6 plots to sell, 5–6 pool villas to build and sell, rental pool villas, a small wellness or nature retreat, holding it as a land bank, or buying part of it from 1 rai. The asking price is ฿2,300,000 per rai (฿10,350,000 for the whole plot, about €270,000). Foreigners cannot hold freehold land in their own name, so most foreign buyers use a registered lease or a compliant structure with a Thai lawyer.',
  updated: 'Last updated: December 2026',
  factsTitle: 'The plot in numbers',
  facts: [
    { label: 'Size', value: '4 rai 2 ngan = 7,200 m² (1.78 acres)' },
    { label: 'Title deed', value: 'Chanote (Nor Sor 4 Jor) — full, surveyed title' },
    { label: 'Terrain', value: 'Flat, no levelling needed' },
    { label: 'Utilities', value: 'Water on site; electricity available along the road' },
    { label: 'Access', value: 'Concrete road, off Route 2004 (Soi 112)' },
    { label: 'Neighbours', value: 'Botanica, La Felice, Mali Prestige villa projects' },
    { label: 'Beach / town', value: 'About 12 min to Hua Hin beach, 17 min to the centre' },
    { label: 'Bangkok', value: 'About 200 km, 2.5–3 hours by car' },
    { label: 'Asking price', value: '฿2,300,000 per rai · ฿10,350,000 total' },
    { label: 'Partial sale', value: 'From 1 rai (different price per rai, on request)' },
  ],
  scenariosTitle: 'Seven ways to use the plot',
  scenariosIntro:
    'Each plan below says who it suits, what you would build, how to go about it, a worked example and what to watch. The amounts are examples with stated assumptions — ask builders, a surveyor and a lawyer for real figures before you decide.',
  labels: { forWho: 'Suits', what: 'What', how: 'How', numbers: 'Worked example', watch: 'Watch out for' },
  scenarios: [
    {
      id: 'estate',
      icon: '🌴',
      name: '1. Private estate',
      forWho: 'Families and retirees who want space, privacy and mountain views.',
      what: 'A main villa, guest house, large pool, staff quarters and a tropical garden on the full 7,200 m².',
      how: [
        'Secure the land (lease or company structure for foreigners — see the rules below).',
        'Hire an architect; check the town-plan zone and height limits for the plot.',
        'Apply for the building permit at the local municipality (Thap Tai).',
        'Build in phases: main house first, guest house and landscaping later.',
      ],
      numbers: [
        { label: 'Land', value: '฿10,350,000' },
        { label: 'Main villa 300 m² × ฿25,000–35,000/m² (assumption)', value: '฿7.5–10.5M' },
        { label: 'Guest house, pool, garden (assumption)', value: '฿3–5M' },
        { label: 'Indicative total', value: '฿21–26M' },
      ],
      watch: 'Running costs of a large garden and pool; security when you are away.',
    },
    {
      id: 'live-profit',
      icon: '🏡',
      name: '2. Your villa + sell the rest',
      forWho: 'Buyers who want their own home and to earn back much of the land cost.',
      what: 'Keep 1 rai (1,600 m²) for your own villa. Split the other 3.5 rai into an access lane and about 6 plots of 2 ngan (800 m²) and sell those.',
      how: [
        'Have a surveyor draw a split plan with a private access lane.',
        'Keep it to 9 plots or fewer: dividing into 10 or more plots for sale needs a land-allocation licence.',
        'Apply for new Chanotes per plot at the Land Office (the split takes several months).',
        'Market the plots on ThaiPlot and to villa builders in the corridor.',
      ],
      numbers: [
        { label: 'Land cost per 2-ngan plot at ฿2.3M/rai', value: '฿1,150,000' },
        { label: 'Example sale price per 2-ngan plot (assumption)', value: '฿1.5M' },
        { label: '6 plots × ฿1.5M', value: '฿9,000,000' },
        { label: 'Survey, lane, drainage, power (assumption)', value: '฿1–2M' },
        { label: 'Result', value: 'Your 1 rai for about ฿2.4–3.4M net' },
      ],
      watch: 'Sale prices of small plots are not guaranteed; selling can take months to years. Budget transfer taxes on each resale.',
    },
    {
      id: 'boutique',
      icon: '🏗️',
      name: '3. Boutique pool villas to sell',
      forWho: 'Small developers and investors with building experience or a trusted builder.',
      what: '5–6 private pool villas of about 200–250 m² each on plots of 2 ngan, with a shared entrance and lane.',
      how: [
        'Make a feasibility study: compare asking prices of new pool villas in the corridor first.',
        'Set up the right structure (a Thai company for a build-and-sell business, with tax advice).',
        'Get permits, build one show villa first, sell the rest off-plan or after completion.',
        'Use staged payments and a written warranty with the builder.',
      ],
      numbers: [
        { label: 'Land per villa incl. lane share', value: '≈ ฿1.6–1.7M' },
        { label: 'Build 220 m² × ฿25,000/m² + pool & garden (assumption)', value: '≈ ฿6.5M' },
        { label: 'All-in cost per villa', value: '≈ ฿8.2M' },
        { label: 'Example sale price (assumption, check the market)', value: '฿11M' },
        { label: 'Margin per villa before tax, fees, financing', value: '≈ ฿2.8M' },
      ],
      watch: 'Margins depend entirely on real sale prices and build discipline. Selling 5–6 villas can take 2–4 years.',
    },
    {
      id: 'rental',
      icon: '🏖️',
      name: '4. Pool villas to rent out',
      forWho: 'Investors who want income and to keep the asset.',
      what: '4–6 pool villas let to holidaymakers and long-stay guests (snowbirds from Europe in the dry season).',
      how: [
        'Check the licence: renting out by the night or week needs a hotel licence or registration as a small lodging — ask a lawyer for current limits.',
        'Build fewer, better villas; private pools and mountain views drive occupancy.',
        'Use a local management company for bookings, cleaning and maintenance.',
        'Mix nightly lets in high season with monthly lets in low season.',
      ],
      numbers: [
        { label: 'Investment 5 villas incl. land (assumption)', value: '≈ ฿41M' },
        { label: 'Gross yield often quoted for well-run villas (assumption)', value: '5–8% a year' },
        { label: 'Gross income at 6%', value: '≈ ฿2.5M a year' },
        { label: 'Management fees (20–30% of turnover)', value: '− ฿0.5–0.75M' },
      ],
      watch: 'Occupancy is seasonal; unlicensed short-term letting risks fines.',
    },
    {
      id: 'retreat',
      icon: '🧘',
      name: '5. Wellness, nature or farm retreat',
      forWho: 'Entrepreneurs in yoga, wellness, organic food or eco-tourism.',
      what: 'A small retreat: a few bungalows or tents, a sala for yoga, an organic garden and a café, set against the mountain.',
      how: [
        'Check that the town-plan zone allows the use (lodging, food).',
        'Start small: garden, café or day programmes first, stays later.',
        'Nearby examples such as organic farm cafés show local demand.',
        'Get the food and lodging licences in a Thai company with real Thai partners.',
      ],
      numbers: [
        { label: 'Land', value: '฿10,350,000' },
        { label: 'Simple structures, garden, sala (assumption)', value: '฿4–8M' },
        { label: 'Indicative total', value: '฿14–18M' },
      ],
      watch: 'A business plan and licences matter more than the building.',
    },
    {
      id: 'landbank',
      icon: '📈',
      name: '6. Hold as a land bank',
      forWho: 'Thai buyers and long-term investors who want to hold land and wait.',
      what: 'Buy, fence, keep it tidy and sell later — whole or in parts.',
      how: [
        'Fence the plot and mark the boundaries; keep the title clean.',
        'Plant trees or use part of it for farming to keep it maintained.',
        'Follow land-tax rules for land that is not used (higher rates for vacant land).',
      ],
      numbers: [
        { label: 'Land', value: '฿10,350,000' },
        { label: 'Fencing and upkeep (assumption)', value: '฿0.3–0.6M' },
      ],
      watch: 'Price growth is not guaranteed; vacant land pays a higher land-and-building tax rate.',
    },
    {
      id: 'partial',
      icon: '✂️',
      name: '7. Buy part of it, from 1 rai',
      forWho: 'Buyers who want one villa plot in this corridor without buying 4.5 rai.',
      what: 'Buy 1 or 2 rai of the plot and build a single villa.',
      how: [
        'Agree the location of your part with the owner and a surveyor.',
        'The part gets its own Chanote after the split at the Land Office.',
        'Then build as in plan 1, on a smaller scale.',
      ],
      numbers: [
        { label: 'Land per rai', value: 'Price on request (differs from ฿2.3M/rai)' },
        { label: 'Villa 200 m² × ฿25,000/m² + pool (assumption)', value: '≈ ฿6M' },
      ],
      watch: 'The split must be finished before transfer; put this in the contract.',
    },
  ],
  compareTitle: 'The plans side by side',
  compareHead: ['Plan', 'Units', 'Indicative budget incl. land', 'Main risk'],
  compareRows: [
    ['Private estate', '1 estate', '฿21–26M', 'Running costs'],
    ['Villa + sell plots', '1 villa + ~6 plots', 'Your villa + ฿1–2M works', 'Speed of plot sales'],
    ['Boutique villas to sell', '5–6 villas', '≈ ฿41–49M', 'Sale prices, time'],
    ['Rental villas', '4–6 villas', '≈ ฿33–49M', 'Occupancy, licence'],
    ['Wellness retreat', 'small resort', '฿14–18M', 'Business & licences'],
    ['Land bank', '—', '฿10.35M + upkeep', 'Price growth, land tax'],
    ['Part from 1 rai', '1 villa', 'Land on request + ≈ ฿6M', 'Split timing'],
  ],
  rulesTitle: 'Rules to know before you start',
  rules: [
    {
      title: 'Foreign ownership',
      body: 'Foreigners cannot own land freehold in their own name. Common routes are a registered lease (usually 30 years with renewal options) with ownership of the house you build, or a Thai company that truly meets the ownership rules. Nominee set-ups that hide foreign control are illegal. Thai nationals can buy freehold.',
    },
    {
      title: 'Splitting the plot',
      body: 'A Chanote can be split into smaller Chanotes at the Land Office after a survey. Dividing land into 10 or more plots for sale counts as land allocation and needs a licence; up to 9 plots does not.',
    },
    {
      title: 'Town plan and building permit',
      body: 'Hua Hin has a town plan with colour zones that set what you may build and how high. Check the zone for this plot before you design, then apply for a building permit at the local municipality.',
    },
    {
      title: 'Short-term rental',
      body: 'Renting out rooms or villas by the night or week requires a hotel licence or registration as a small lodging. Long-term rental (monthly or longer) is simpler. Ask a lawyer for the current limits.',
    },
    {
      title: 'Taxes and costs',
      body: 'Budget transfer fees, stamp duty or specific business tax and withholding tax at purchase, plus the yearly land-and-building tax. Who pays what is agreed in the contract.',
    },
  ],
  stepsTitle: 'How to go from viewing to building',
  steps: [
    { title: '1. Viewing', body: 'Visit the plot with our agent Thanathip (LINE or phone 065-901-2984). Come at different times of day.' },
    { title: '2. Check the title', body: 'Get a copy of the Chanote and verify owner, size and registrations at the Land Office, with your own lawyer.' },
    { title: '3. Choose a plan and structure', body: 'Pick one of the plans above and the ownership structure that fits it (lease, company or Thai buyer).' },
    { title: '4. Contract and deposit', body: 'Sign a sales or lease contract with clear conditions (split, access, utilities) and pay a deposit.' },
    { title: '5. Transfer', body: 'Transfer at the Land Office and pay the fees and taxes agreed in the contract.' },
    { title: '6. Design and permits', body: 'Architect, town-plan check, building permit; for a split also the survey and new Chanotes.' },
    { title: '7. Build', body: 'Staged payments to the builder, independent site checks, written warranty.' },
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      question: 'Can a foreigner buy this land on Soi 112?',
      answer: 'Not freehold in their own name. A foreigner can take a registered long-term lease and own the villa they build, or use a Thai company that truly meets the ownership rules. A Thai partner or Thai buyer can buy freehold. Always use an independent Thai lawyer.',
    },
    {
      question: 'How many villas can I build on 4 rai 2 ngan?',
      answer: 'In practice 5–6 villas on plots of about 2 ngan (800 m²) each, plus an access lane. The exact number depends on the town-plan zone and the design.',
    },
    {
      question: 'Can the plot be split?',
      answer: 'Yes. The owner offers parts from 1 rai, and a buyer of the whole plot can split it into up to 9 plots with new Chanotes without a land-allocation licence.',
    },
    {
      question: 'What does the land cost?',
      answer: '฿2,300,000 per rai, ฿10,350,000 for the full 4 rai 2 ngan (about €270,000 or $285,000). Parts from 1 rai are priced on request.',
    },
    {
      question: 'Is it close to Botanica Hua Hin?',
      answer: 'Yes. The plot is in the same Soi 112 corridor in Thap Tai as the Botanica, La Felice and Mali Prestige villa projects.',
    },
    {
      question: 'Are water and electricity available?',
      answer: 'There is a water connection on site and electricity is available along the road. Check the capacity you need for your plan with the electricity authority.',
    },
    {
      question: 'How far is it from the beach and Bangkok?',
      answer: 'About 12 minutes to Hua Hin beach, 15 minutes to Bangkok Hospital Hua Hin and about 2.5–3 hours by car to Bangkok.',
    },
  ],
  ctaTitle: 'Talk about your plan',
  ctaBody: 'Tell us which plan you have in mind. We will arrange a viewing and share the Chanote details for your lawyer.',
  ctaLine: 'LINE Thanathip',
  ctaEmail: 'Email',
  ctaFull: 'Read the full development plan →',
  disclaimer:
    'General information only, not legal, tax or financial advice. All amounts marked as assumptions are worked examples; get quotes and independent legal advice before you decide.',
}

const nl: PlanContent = {
  metaTitle: 'Grond Soi 112 Hua Hin: 7 ontwikkelplannen voor 4 rai 2 ngan Chanote naast Botanica',
  metaDescription:
    'Wat kun je bouwen op 4 rai 2 ngan (7.200 m²) vlakke Chanote-grond aan Soi 112 in Hua Hin, naast Botanica? Zeven scenario\'s met rekenvoorbeelden: eigen landgoed, villa + kavels verkopen, boutique poolvilla\'s, verhuurvilla\'s, wellnessretreat, grondbank en gedeeltelijke koop.',
  eyebrow: 'Soi 112 · Thap Tai · Hua Hin — ontwikkelplan',
  h1: 'Wat kun je doen met 4 rai 2 ngan aan Soi 112, naast Botanica?',
  quickAnswerTitle: 'Het korte antwoord',
  quickAnswer:
    'Dit vlakke Chanote-perceel van 7.200 m² in de villacorridor Soi 112 in Hua Hin (dezelfde weg als Botanica, La Felice en Mali Prestige) leent zich voor zeven realistische plannen: een privélandgoed, een eigen villa plus tot 6 kavels om te verkopen, 5–6 poolvilla\'s bouwen en verkopen, verhuurvilla\'s, een kleine wellness- of natuurretreat, aanhouden als grondbank, of een deel kopen vanaf 1 rai. De vraagprijs is ฿2.300.000 per rai (฿10.350.000 voor het hele perceel, ongeveer €270.000). Buitenlanders kunnen geen grond in volle eigendom op eigen naam hebben; de meeste buitenlandse kopers gebruiken een geregistreerde lease of een correcte constructie met een Thaise advocaat.',
  updated: 'Laatst bijgewerkt: december 2026',
  factsTitle: 'Het perceel in cijfers',
  facts: [
    { label: 'Oppervlakte', value: '4 rai 2 ngan = 7.200 m²' },
    { label: 'Eigendomsakte', value: 'Chanote (Nor Sor 4 Jor) — volledige, ingemeten akte' },
    { label: 'Terrein', value: 'Vlak, geen egalisatie nodig' },
    { label: 'Voorzieningen', value: 'Water op het terrein; stroom beschikbaar langs de weg' },
    { label: 'Toegang', value: 'Betonweg, vanaf Route 2004 (Soi 112)' },
    { label: 'Buren', value: 'Villaprojecten Botanica, La Felice, Mali Prestige' },
    { label: 'Strand / stad', value: 'Ongeveer 12 min naar het strand van Hua Hin, 17 min naar het centrum' },
    { label: 'Bangkok', value: 'Ongeveer 200 km, 2,5–3 uur met de auto' },
    { label: 'Vraagprijs', value: '฿2.300.000 per rai · ฿10.350.000 totaal' },
    { label: 'Gedeeltelijke verkoop', value: 'Vanaf 1 rai (andere prijs per rai, op aanvraag)' },
  ],
  scenariosTitle: 'Zeven manieren om het perceel te gebruiken',
  scenariosIntro:
    'Bij elk plan staat voor wie het past, wat je bouwt, hoe je het aanpakt, een rekenvoorbeeld en waar je op moet letten. De bedragen zijn voorbeelden met genoemde aannames — vraag aannemers, een landmeter en een advocaat om echte cijfers voordat je beslist.',
  labels: { forWho: 'Past bij', what: 'Wat', how: 'Hoe', numbers: 'Rekenvoorbeeld', watch: 'Let op' },
  scenarios: [
    {
      id: 'estate',
      icon: '🌴',
      name: '1. Privélandgoed',
      forWho: 'Gezinnen en gepensioneerden die ruimte, privacy en bergzicht willen.',
      what: 'Een hoofdvilla, gastenverblijf, groot zwembad, personeelsruimte en een tropische tuin op de volle 7.200 m².',
      how: [
        'Zet de grond vast (lease of bedrijfsconstructie voor buitenlanders — zie de regels hieronder).',
        'Neem een architect; controleer de bestemmingszone en hoogtegrenzen van het perceel.',
        'Vraag de bouwvergunning aan bij de gemeente (Thap Tai).',
        'Bouw in fases: eerst het hoofdhuis, later gastenverblijf en tuin.',
      ],
      numbers: [
        { label: 'Grond', value: '฿10.350.000' },
        { label: 'Hoofdvilla 300 m² × ฿25.000–35.000/m² (aanname)', value: '฿7,5–10,5 mln' },
        { label: 'Gastenverblijf, zwembad, tuin (aanname)', value: '฿3–5 mln' },
        { label: 'Indicatief totaal', value: '฿21–26 mln' },
      ],
      watch: 'Vaste lasten van een grote tuin en zwembad; beveiliging als je weg bent.',
    },
    {
      id: 'live-profit',
      icon: '🏡',
      name: '2. Eigen villa + de rest verkopen',
      forWho: 'Kopers die een eigen huis willen en een groot deel van de grondprijs willen terugverdienen.',
      what: 'Houd 1 rai (1.600 m²) voor je eigen villa. Splits de andere 3,5 rai in een toegangslaan en ongeveer 6 kavels van 2 ngan (800 m²) en verkoop die.',
      how: [
        'Laat een landmeter een splitsingsplan tekenen met een eigen toegangslaan.',
        'Blijf op 9 kavels of minder: splitsen in 10 of meer kavels voor verkoop vraagt een vergunning voor verkaveling.',
        'Vraag per kavel een nieuwe Chanote aan bij het Land Office (de splitsing duurt enkele maanden).',
        'Bied de kavels aan op ThaiPlot en aan villabouwers in de corridor.',
      ],
      numbers: [
        { label: 'Grondprijs per kavel van 2 ngan bij ฿2,3 mln/rai', value: '฿1.150.000' },
        { label: 'Voorbeeld-verkoopprijs per kavel van 2 ngan (aanname)', value: '฿1,5 mln' },
        { label: '6 kavels × ฿1,5 mln', value: '฿9.000.000' },
        { label: 'Inmeting, laan, afwatering, stroom (aanname)', value: '฿1–2 mln' },
        { label: 'Resultaat', value: 'Je eigen 1 rai voor netto ongeveer ฿2,4–3,4 mln' },
      ],
      watch: 'Verkoopprijzen van kleine kavels zijn niet gegarandeerd; verkopen kan maanden tot jaren duren. Reken overdrachtsbelasting per doorverkoop mee.',
    },
    {
      id: 'boutique',
      icon: '🏗️',
      name: '3. Boutique poolvilla\'s om te verkopen',
      forWho: 'Kleine ontwikkelaars en investeerders met bouwervaring of een betrouwbare aannemer.',
      what: '5–6 poolvilla\'s van ongeveer 200–250 m² op kavels van 2 ngan, met een gezamenlijke ingang en laan.',
      how: [
        'Maak een haalbaarheidsstudie: vergelijk eerst de vraagprijzen van nieuwe poolvilla\'s in de corridor.',
        'Kies de juiste structuur (een Thais bedrijf voor bouwen en verkopen, met fiscaal advies).',
        'Vergunningen, eerst één modelvilla bouwen, de rest op tekening of na oplevering verkopen.',
        'Werk met betaling in termijnen en een schriftelijke garantie van de aannemer.',
      ],
      numbers: [
        { label: 'Grond per villa incl. aandeel laan', value: '≈ ฿1,6–1,7 mln' },
        { label: 'Bouw 220 m² × ฿25.000/m² + zwembad & tuin (aanname)', value: '≈ ฿6,5 mln' },
        { label: 'Totale kosten per villa', value: '≈ ฿8,2 mln' },
        { label: 'Voorbeeld-verkoopprijs (aanname, check de markt)', value: '฿11 mln' },
        { label: 'Marge per villa vóór belasting, kosten, financiering', value: '≈ ฿2,8 mln' },
      ],
      watch: 'De marge hangt volledig af van echte verkoopprijzen en bouwdiscipline. 5–6 villa\'s verkopen kan 2–4 jaar duren.',
    },
    {
      id: 'rental',
      icon: '🏖️',
      name: '4. Poolvilla\'s om te verhuren',
      forWho: 'Investeerders die inkomsten willen en het bezit willen houden.',
      what: '4–6 poolvilla\'s voor vakantiegasten en langverblijvers (overwinteraars uit Europa in het droge seizoen).',
      how: [
        'Check de vergunning: verhuur per nacht of week vraagt een hotelvergunning of registratie als kleine accommodatie — vraag een advocaat naar de actuele grenzen.',
        'Bouw liever minder maar betere villa\'s; eigen zwembad en bergzicht bepalen de bezetting.',
        'Laat een lokaal beheerbedrijf boekingen, schoonmaak en onderhoud doen.',
        'Combineer nachtverhuur in het hoogseizoen met maandverhuur in het laagseizoen.',
      ],
      numbers: [
        { label: 'Investering 5 villa\'s incl. grond (aanname)', value: '≈ ฿41 mln' },
        { label: 'Bruto rendement vaak genoemd voor goed beheerde villa\'s (aanname)', value: '5–8% per jaar' },
        { label: 'Bruto-inkomsten bij 6%', value: '≈ ฿2,5 mln per jaar' },
        { label: 'Beheerkosten (20–30% van de omzet)', value: '− ฿0,5–0,75 mln' },
      ],
      watch: 'De bezetting is seizoensgebonden; kortetermijnverhuur zonder vergunning riskeert boetes.',
    },
    {
      id: 'retreat',
      icon: '🧘',
      name: '5. Wellness-, natuur- of farmretreat',
      forWho: 'Ondernemers in yoga, wellness, biologisch eten of ecotoerisme.',
      what: 'Een kleine retreat: een paar bungalows of tenten, een sala voor yoga, een moestuin en een café, met de berg als decor.',
      how: [
        'Controleer of de bestemmingszone het gebruik toestaat (logies, horeca).',
        'Begin klein: eerst tuin, café of dagprogramma\'s, later overnachtingen.',
        'Voorbeelden in de buurt, zoals biologische farmcafés, laten zien dat er vraag is.',
        'Regel de horeca- en logiesvergunningen in een Thais bedrijf met echte Thaise partners.',
      ],
      numbers: [
        { label: 'Grond', value: '฿10.350.000' },
        { label: 'Eenvoudige gebouwen, tuin, sala (aanname)', value: '฿4–8 mln' },
        { label: 'Indicatief totaal', value: '฿14–18 mln' },
      ],
      watch: 'Een ondernemingsplan en vergunningen zijn belangrijker dan het gebouw.',
    },
    {
      id: 'landbank',
      icon: '📈',
      name: '6. Aanhouden als grondbank',
      forWho: 'Thaise kopers en langetermijnbeleggers die grond willen houden en afwachten.',
      what: 'Kopen, omheinen, netjes houden en later verkopen — in zijn geheel of in delen.',
      how: [
        'Omhein het perceel en markeer de grenzen; houd de akte schoon.',
        'Plant bomen of gebruik een deel voor landbouw zodat het onderhouden blijft.',
        'Houd rekening met grondbelasting voor ongebruikte grond (hoger tarief voor braakliggend land).',
      ],
      numbers: [
        { label: 'Grond', value: '฿10.350.000' },
        { label: 'Omheining en onderhoud (aanname)', value: '฿0,3–0,6 mln' },
      ],
      watch: 'Waardestijging is niet gegarandeerd; braakliggende grond betaalt een hoger tarief grond- en gebouwenbelasting.',
    },
    {
      id: 'partial',
      icon: '✂️',
      name: '7. Een deel kopen, vanaf 1 rai',
      forWho: 'Kopers die één villakavel in deze corridor willen zonder 4,5 rai te kopen.',
      what: 'Koop 1 of 2 rai van het perceel en bouw één villa.',
      how: [
        'Spreek met de eigenaar en een landmeter af waar je deel ligt.',
        'Je deel krijgt na de splitsing bij het Land Office een eigen Chanote.',
        'Bouw daarna zoals in plan 1, op kleinere schaal.',
      ],
      numbers: [
        { label: 'Grond per rai', value: 'Prijs op aanvraag (anders dan ฿2,3 mln/rai)' },
        { label: 'Villa 200 m² × ฿25.000/m² + zwembad (aanname)', value: '≈ ฿6 mln' },
      ],
      watch: 'De splitsing moet klaar zijn vóór de overdracht; zet dat in het contract.',
    },
  ],
  compareTitle: 'De plannen naast elkaar',
  compareHead: ['Plan', 'Eenheden', 'Indicatief budget incl. grond', 'Grootste risico'],
  compareRows: [
    ['Privélandgoed', '1 landgoed', '฿21–26 mln', 'Vaste lasten'],
    ['Villa + kavels verkopen', '1 villa + ~6 kavels', 'Je villa + ฿1–2 mln werken', 'Snelheid kavelverkoop'],
    ['Boutique villa\'s verkopen', '5–6 villa\'s', '≈ ฿41–49 mln', 'Verkoopprijzen, tijd'],
    ['Verhuurvilla\'s', '4–6 villa\'s', '≈ ฿33–49 mln', 'Bezetting, vergunning'],
    ['Wellnessretreat', 'klein resort', '฿14–18 mln', 'Onderneming & vergunningen'],
    ['Grondbank', '—', '฿10,35 mln + onderhoud', 'Waardestijging, grondbelasting'],
    ['Deel vanaf 1 rai', '1 villa', 'Grond op aanvraag + ≈ ฿6 mln', 'Timing splitsing'],
  ],
  rulesTitle: 'Regels die je vooraf moet kennen',
  rules: [
    {
      title: 'Eigendom door buitenlanders',
      body: 'Buitenlanders kunnen geen grond in volle eigendom op eigen naam hebben. Gangbaar is een geregistreerde lease (meestal 30 jaar met verlengingsopties) met eigendom van het huis dat je bouwt, of een Thais bedrijf dat echt aan de eigendomsregels voldoet. Nominee-constructies die buitenlandse zeggenschap verbergen zijn illegaal. Thaise staatsburgers kunnen de grond in volle eigendom kopen.',
    },
    {
      title: 'Het perceel splitsen',
      body: 'Een Chanote kan na inmeting bij het Land Office worden gesplitst in kleinere Chanotes. Grond verdelen in 10 of meer kavels voor verkoop geldt als verkaveling en vraagt een vergunning; tot 9 kavels niet.',
    },
    {
      title: 'Bestemmingsplan en bouwvergunning',
      body: 'Hua Hin heeft een bestemmingsplan met kleurzones die bepalen wat en hoe hoog je mag bouwen. Controleer de zone van dit perceel voordat je ontwerpt, en vraag daarna een bouwvergunning aan bij de gemeente.',
    },
    {
      title: 'Kortetermijnverhuur',
      body: 'Kamers of villa\'s verhuren per nacht of week vraagt een hotelvergunning of registratie als kleine accommodatie. Langetermijnverhuur (per maand of langer) is eenvoudiger. Vraag een advocaat naar de actuele grenzen.',
    },
    {
      title: 'Belastingen en kosten',
      body: 'Reken bij aankoop op overdrachtskosten, zegelrecht of specific business tax en bronbelasting, plus de jaarlijkse grond- en gebouwenbelasting. Wie wat betaalt wordt in het contract vastgelegd.',
    },
  ],
  stepsTitle: 'Van bezichtiging tot bouwen',
  steps: [
    { title: '1. Bezichtiging', body: 'Bezoek het perceel met onze makelaar Thanathip (LINE of telefoon 065-901-2984). Kom op verschillende momenten van de dag.' },
    { title: '2. Akte controleren', body: 'Vraag een kopie van de Chanote en laat eigenaar, oppervlakte en inschrijvingen controleren bij het Land Office, met je eigen advocaat.' },
    { title: '3. Plan en structuur kiezen', body: 'Kies een van de plannen hierboven en de eigendomsstructuur die erbij past (lease, bedrijf of Thaise koper).' },
    { title: '4. Contract en aanbetaling', body: 'Teken een koop- of leasecontract met duidelijke voorwaarden (splitsing, toegang, voorzieningen) en doe een aanbetaling.' },
    { title: '5. Overdracht', body: 'Overdracht bij het Land Office; betaal de kosten en belastingen zoals in het contract afgesproken.' },
    { title: '6. Ontwerp en vergunningen', body: 'Architect, controle bestemmingsplan, bouwvergunning; bij splitsing ook inmeting en nieuwe Chanotes.' },
    { title: '7. Bouwen', body: 'Betaling in termijnen aan de aannemer, onafhankelijke bouwcontrole, schriftelijke garantie.' },
  ],
  faqTitle: 'Veelgestelde vragen',
  faq: [
    {
      question: 'Kan een buitenlander deze grond aan Soi 112 kopen?',
      answer: 'Niet in volle eigendom op eigen naam. Een buitenlander kan een geregistreerde langlopende lease nemen en eigenaar zijn van de villa die hij bouwt, of een Thais bedrijf gebruiken dat echt aan de eigendomsregels voldoet. Een Thaise partner of Thaise koper kan in volle eigendom kopen. Werk altijd met een onafhankelijke Thaise advocaat.',
    },
    {
      question: 'Hoeveel villa\'s kan ik bouwen op 4 rai 2 ngan?',
      answer: 'In de praktijk 5–6 villa\'s op kavels van ongeveer 2 ngan (800 m²), plus een toegangslaan. Het precieze aantal hangt af van de bestemmingszone en het ontwerp.',
    },
    {
      question: 'Kan het perceel worden gesplitst?',
      answer: 'Ja. De eigenaar biedt delen vanaf 1 rai aan, en wie het hele perceel koopt kan het splitsen in maximaal 9 kavels met nieuwe Chanotes zonder verkavelingsvergunning.',
    },
    {
      question: 'Wat kost de grond?',
      answer: '฿2.300.000 per rai, ฿10.350.000 voor de volle 4 rai 2 ngan (ongeveer €270.000). Delen vanaf 1 rai hebben een prijs op aanvraag.',
    },
    {
      question: 'Ligt het dicht bij Botanica Hua Hin?',
      answer: 'Ja. Het perceel ligt in dezelfde corridor Soi 112 in Thap Tai als de villaprojecten Botanica, La Felice en Mali Prestige.',
    },
    {
      question: 'Zijn water en stroom aanwezig?',
      answer: 'Er is een wateraansluiting op het terrein en stroom is beschikbaar langs de weg. Controleer bij het elektriciteitsbedrijf de capaciteit die je plan nodig heeft.',
    },
    {
      question: 'Hoe ver is het van het strand en Bangkok?',
      answer: 'Ongeveer 12 minuten naar het strand van Hua Hin, 15 minuten naar Bangkok Hospital Hua Hin en ongeveer 2,5–3 uur met de auto naar Bangkok.',
    },
  ],
  ctaTitle: 'Bespreek je plan',
  ctaBody: 'Vertel ons welk plan je voor ogen hebt. We regelen een bezichtiging en delen de gegevens van de Chanote voor je advocaat.',
  ctaLine: 'LINE Thanathip',
  ctaEmail: 'E-mail',
  ctaFull: 'Lees het volledige ontwikkelplan →',
  disclaimer:
    'Alleen algemene informatie, geen juridisch, fiscaal of financieel advies. Alle bedragen die als aanname zijn gemarkeerd zijn rekenvoorbeelden; vraag offertes en onafhankelijk juridisch advies voordat je beslist.',
}

const de: PlanContent = {
  metaTitle: 'Grundstück Soi 112 Hua Hin: 7 Entwicklungspläne für 4 Rai 2 Ngan Chanote neben Botanica',
  metaDescription:
    'Was lässt sich auf 4 Rai 2 Ngan (7.200 m²) ebenem Chanote-Land an der Soi 112 in Hua Hin neben Botanica bauen? Sieben Szenarien mit Rechenbeispielen: eigenes Anwesen, Villa + Parzellen verkaufen, Boutique-Poolvillen, Mietvillen, Wellness-Retreat, Landreserve und Teilkauf.',
  eyebrow: 'Soi 112 · Thap Tai · Hua Hin — Entwicklungsplan',
  h1: 'Was können Sie mit 4 Rai 2 Ngan an der Soi 112 neben Botanica machen?',
  quickAnswerTitle: 'Die kurze Antwort',
  quickAnswer:
    'Dieses ebene Chanote-Grundstück von 7.200 m² im Villenkorridor Soi 112 in Hua Hin (dieselbe Straße wie Botanica, La Felice und Mali Prestige) eignet sich für sieben realistische Pläne: ein privates Anwesen, eine eigene Villa plus bis zu 6 Parzellen zum Verkauf, 5–6 Poolvillen bauen und verkaufen, Mietvillen, ein kleines Wellness- oder Natur-Retreat, Halten als Landreserve oder ein Teilkauf ab 1 Rai. Der Angebotspreis beträgt ฿2.300.000 pro Rai (฿10.350.000 für das ganze Grundstück, etwa 270.000 €). Ausländer können kein Land als Volleigentum auf ihren Namen halten; die meisten ausländischen Käufer nutzen einen eingetragenen Pachtvertrag oder eine rechtskonforme Struktur mit einem thailändischen Anwalt.',
  updated: 'Zuletzt aktualisiert: Dezember 2026',
  factsTitle: 'Das Grundstück in Zahlen',
  facts: [
    { label: 'Größe', value: '4 Rai 2 Ngan = 7.200 m²' },
    { label: 'Besitzurkunde', value: 'Chanote (Nor Sor 4 Jor) — vollwertig, vermessen' },
    { label: 'Gelände', value: 'Eben, keine Planierung nötig' },
    { label: 'Anschlüsse', value: 'Wasser auf dem Grundstück; Strom an der Straße verfügbar' },
    { label: 'Zufahrt', value: 'Betonstraße, von der Route 2004 (Soi 112)' },
    { label: 'Nachbarn', value: 'Villenprojekte Botanica, La Felice, Mali Prestige' },
    { label: 'Strand / Stadt', value: 'Etwa 12 Min. zum Strand von Hua Hin, 17 Min. ins Zentrum' },
    { label: 'Bangkok', value: 'Etwa 200 km, 2,5–3 Stunden mit dem Auto' },
    { label: 'Angebotspreis', value: '฿2.300.000 pro Rai · ฿10.350.000 gesamt' },
    { label: 'Teilverkauf', value: 'Ab 1 Rai (anderer Preis pro Rai, auf Anfrage)' },
  ],
  scenariosTitle: 'Sieben Nutzungsmöglichkeiten',
  scenariosIntro:
    'Zu jedem Plan steht, für wen er passt, was gebaut wird, wie man vorgeht, ein Rechenbeispiel und worauf man achten muss. Die Beträge sind Beispiele mit genannten Annahmen — holen Sie vor einer Entscheidung echte Zahlen von Bauunternehmern, einem Vermesser und einem Anwalt ein.',
  labels: { forWho: 'Passt für', what: 'Was', how: 'Wie', numbers: 'Rechenbeispiel', watch: 'Achtung' },
  scenarios: [
    {
      id: 'estate',
      icon: '🌴',
      name: '1. Privates Anwesen',
      forWho: 'Familien und Ruheständler, die Platz, Privatsphäre und Bergblick wollen.',
      what: 'Haupthaus, Gästehaus, großer Pool, Personalräume und ein tropischer Garten auf den vollen 7.200 m².',
      how: [
        'Grundstück sichern (Pacht oder Gesellschaftsstruktur für Ausländer — siehe Regeln unten).',
        'Architekten beauftragen; Bebauungszone und Höhengrenzen des Grundstücks prüfen.',
        'Baugenehmigung bei der Gemeinde (Thap Tai) beantragen.',
        'In Phasen bauen: zuerst das Haupthaus, später Gästehaus und Garten.',
      ],
      numbers: [
        { label: 'Grundstück', value: '฿10.350.000' },
        { label: 'Haupthaus 300 m² × ฿25.000–35.000/m² (Annahme)', value: '฿7,5–10,5 Mio.' },
        { label: 'Gästehaus, Pool, Garten (Annahme)', value: '฿3–5 Mio.' },
        { label: 'Richtwert gesamt', value: '฿21–26 Mio.' },
      ],
      watch: 'Laufende Kosten für großen Garten und Pool; Sicherheit während Ihrer Abwesenheit.',
    },
    {
      id: 'live-profit',
      icon: '🏡',
      name: '2. Eigene Villa + Rest verkaufen',
      forWho: 'Käufer, die ein eigenes Haus wollen und einen Großteil des Grundstückspreises zurückverdienen möchten.',
      what: 'Behalten Sie 1 Rai (1.600 m²) für Ihre Villa. Teilen Sie die übrigen 3,5 Rai in eine Zufahrt und etwa 6 Parzellen à 2 Ngan (800 m²) und verkaufen Sie diese.',
      how: [
        'Einen Vermesser einen Teilungsplan mit eigener Zufahrt zeichnen lassen.',
        'Bei höchstens 9 Parzellen bleiben: Die Teilung in 10 oder mehr Parzellen zum Verkauf erfordert eine Erschließungslizenz.',
        'Beim Landamt pro Parzelle ein neues Chanote beantragen (die Teilung dauert einige Monate).',
        'Die Parzellen auf ThaiPlot und bei Villenbauern im Korridor anbieten.',
      ],
      numbers: [
        { label: 'Landkosten pro 2-Ngan-Parzelle bei ฿2,3 Mio./Rai', value: '฿1.150.000' },
        { label: 'Beispiel-Verkaufspreis pro 2-Ngan-Parzelle (Annahme)', value: '฿1,5 Mio.' },
        { label: '6 Parzellen × ฿1,5 Mio.', value: '฿9.000.000' },
        { label: 'Vermessung, Zufahrt, Entwässerung, Strom (Annahme)', value: '฿1–2 Mio.' },
        { label: 'Ergebnis', value: 'Ihr eigenes 1 Rai für netto etwa ฿2,4–3,4 Mio.' },
      ],
      watch: 'Verkaufspreise kleiner Parzellen sind nicht garantiert; der Verkauf kann Monate bis Jahre dauern. Übertragungssteuern pro Weiterverkauf einplanen.',
    },
    {
      id: 'boutique',
      icon: '🏗️',
      name: '3. Boutique-Poolvillen zum Verkauf',
      forWho: 'Kleine Bauträger und Investoren mit Bauerfahrung oder einem verlässlichen Bauunternehmer.',
      what: '5–6 Poolvillen mit je etwa 200–250 m² auf 2-Ngan-Parzellen, mit gemeinsamer Einfahrt und Zufahrt.',
      how: [
        'Machbarkeitsstudie: zuerst die Angebotspreise neuer Poolvillen im Korridor vergleichen.',
        'Die richtige Struktur wählen (eine thailändische Gesellschaft für Bauen und Verkaufen, mit Steuerberatung).',
        'Genehmigungen, zuerst eine Mustervilla bauen, den Rest vom Plan oder nach Fertigstellung verkaufen.',
        'Mit Ratenzahlungen und schriftlicher Gewährleistung des Bauunternehmers arbeiten.',
      ],
      numbers: [
        { label: 'Land pro Villa inkl. Anteil Zufahrt', value: '≈ ฿1,6–1,7 Mio.' },
        { label: 'Bau 220 m² × ฿25.000/m² + Pool & Garten (Annahme)', value: '≈ ฿6,5 Mio.' },
        { label: 'Gesamtkosten pro Villa', value: '≈ ฿8,2 Mio.' },
        { label: 'Beispiel-Verkaufspreis (Annahme, Markt prüfen)', value: '฿11 Mio.' },
        { label: 'Marge pro Villa vor Steuern, Gebühren, Finanzierung', value: '≈ ฿2,8 Mio.' },
      ],
      watch: 'Die Marge hängt vollständig von echten Verkaufspreisen und Baudisziplin ab. 5–6 Villen zu verkaufen kann 2–4 Jahre dauern.',
    },
    {
      id: 'rental',
      icon: '🏖️',
      name: '4. Poolvillen zur Vermietung',
      forWho: 'Investoren, die Einnahmen wollen und die Immobilie behalten.',
      what: '4–6 Poolvillen für Urlauber und Langzeitgäste (Überwinterer aus Europa in der Trockenzeit).',
      how: [
        'Lizenz prüfen: Vermietung pro Nacht oder Woche erfordert eine Hotellizenz oder die Registrierung als kleine Unterkunft — aktuelle Grenzen beim Anwalt erfragen.',
        'Lieber weniger, aber bessere Villen bauen; eigener Pool und Bergblick bestimmen die Auslastung.',
        'Eine lokale Verwaltungsfirma für Buchungen, Reinigung und Wartung einsetzen.',
        'Nachtvermietung in der Hochsaison mit Monatsvermietung in der Nebensaison kombinieren.',
      ],
      numbers: [
        { label: 'Investition 5 Villen inkl. Land (Annahme)', value: '≈ ฿41 Mio.' },
        { label: 'Oft genannte Bruttorendite gut geführter Villen (Annahme)', value: '5–8 % pro Jahr' },
        { label: 'Bruttoeinnahmen bei 6 %', value: '≈ ฿2,5 Mio. pro Jahr' },
        { label: 'Verwaltungskosten (20–30 % des Umsatzes)', value: '− ฿0,5–0,75 Mio.' },
      ],
      watch: 'Die Auslastung ist saisonal; Kurzzeitvermietung ohne Lizenz riskiert Bußgelder.',
    },
    {
      id: 'retreat',
      icon: '🧘',
      name: '5. Wellness-, Natur- oder Farm-Retreat',
      forWho: 'Unternehmer in Yoga, Wellness, Bio-Ernährung oder Ökotourismus.',
      what: 'Ein kleines Retreat: einige Bungalows oder Zelte, eine Sala für Yoga, ein Bio-Garten und ein Café vor der Bergkulisse.',
      how: [
        'Prüfen, ob die Bebauungszone die Nutzung erlaubt (Unterkunft, Gastronomie).',
        'Klein anfangen: zuerst Garten, Café oder Tagesprogramme, später Übernachtungen.',
        'Beispiele in der Nähe, etwa Bio-Farmcafés, zeigen die lokale Nachfrage.',
        'Gastronomie- und Unterkunftslizenzen in einer thailändischen Gesellschaft mit echten thailändischen Partnern beantragen.',
      ],
      numbers: [
        { label: 'Grundstück', value: '฿10.350.000' },
        { label: 'Einfache Bauten, Garten, Sala (Annahme)', value: '฿4–8 Mio.' },
        { label: 'Richtwert gesamt', value: '฿14–18 Mio.' },
      ],
      watch: 'Geschäftsplan und Lizenzen sind wichtiger als das Gebäude.',
    },
    {
      id: 'landbank',
      icon: '📈',
      name: '6. Als Landreserve halten',
      forWho: 'Thailändische Käufer und langfristige Anleger, die Land halten und abwarten wollen.',
      what: 'Kaufen, einzäunen, gepflegt halten und später verkaufen — ganz oder in Teilen.',
      how: [
        'Grundstück einzäunen und Grenzen markieren; die Urkunde sauber halten.',
        'Bäume pflanzen oder einen Teil landwirtschaftlich nutzen, damit es gepflegt bleibt.',
        'Die Grundsteuer für ungenutztes Land beachten (höherer Satz für Brachland).',
      ],
      numbers: [
        { label: 'Grundstück', value: '฿10.350.000' },
        { label: 'Zaun und Pflege (Annahme)', value: '฿0,3–0,6 Mio.' },
      ],
      watch: 'Wertsteigerung ist nicht garantiert; Brachland zahlt einen höheren Satz der Grund- und Gebäudesteuer.',
    },
    {
      id: 'partial',
      icon: '✂️',
      name: '7. Teilkauf ab 1 Rai',
      forWho: 'Käufer, die eine Villenparzelle in diesem Korridor wollen, ohne 4,5 Rai zu kaufen.',
      what: '1 oder 2 Rai des Grundstücks kaufen und eine Villa bauen.',
      how: [
        'Lage Ihres Teils mit dem Eigentümer und einem Vermesser festlegen.',
        'Ihr Teil erhält nach der Teilung beim Landamt ein eigenes Chanote.',
        'Danach wie in Plan 1 bauen, nur kleiner.',
      ],
      numbers: [
        { label: 'Land pro Rai', value: 'Preis auf Anfrage (abweichend von ฿2,3 Mio./Rai)' },
        { label: 'Villa 200 m² × ฿25.000/m² + Pool (Annahme)', value: '≈ ฿6 Mio.' },
      ],
      watch: 'Die Teilung muss vor der Übertragung abgeschlossen sein; das gehört in den Vertrag.',
    },
  ],
  compareTitle: 'Die Pläne im Vergleich',
  compareHead: ['Plan', 'Einheiten', 'Richtbudget inkl. Land', 'Hauptrisiko'],
  compareRows: [
    ['Privates Anwesen', '1 Anwesen', '฿21–26 Mio.', 'Laufende Kosten'],
    ['Villa + Parzellen verkaufen', '1 Villa + ~6 Parzellen', 'Ihre Villa + ฿1–2 Mio. Arbeiten', 'Verkaufstempo der Parzellen'],
    ['Boutique-Villen verkaufen', '5–6 Villen', '≈ ฿41–49 Mio.', 'Verkaufspreise, Zeit'],
    ['Mietvillen', '4–6 Villen', '≈ ฿33–49 Mio.', 'Auslastung, Lizenz'],
    ['Wellness-Retreat', 'kleines Resort', '฿14–18 Mio.', 'Geschäft & Lizenzen'],
    ['Landreserve', '—', '฿10,35 Mio. + Pflege', 'Wertsteigerung, Grundsteuer'],
    ['Teilkauf ab 1 Rai', '1 Villa', 'Land auf Anfrage + ≈ ฿6 Mio.', 'Zeitpunkt der Teilung'],
  ],
  rulesTitle: 'Regeln, die Sie vorher kennen sollten',
  rules: [
    {
      title: 'Eigentum durch Ausländer',
      body: 'Ausländer können kein Land als Volleigentum auf ihren Namen halten. Üblich sind ein eingetragener Pachtvertrag (meist 30 Jahre mit Verlängerungsoptionen) mit Eigentum am selbst gebauten Haus oder eine thailändische Gesellschaft, die die Eigentumsregeln tatsächlich erfüllt. Nominee-Konstruktionen, die ausländische Kontrolle verschleiern, sind illegal. Thailändische Staatsangehörige können als Volleigentum kaufen.',
    },
    {
      title: 'Das Grundstück teilen',
      body: 'Ein Chanote kann nach einer Vermessung beim Landamt in kleinere Chanotes geteilt werden. Die Teilung in 10 oder mehr Parzellen zum Verkauf gilt als Erschließung und braucht eine Lizenz; bis zu 9 Parzellen nicht.',
    },
    {
      title: 'Bebauungsplan und Baugenehmigung',
      body: 'Hua Hin hat einen Bebauungsplan mit Farbzonen, die festlegen, was und wie hoch gebaut werden darf. Prüfen Sie die Zone dieses Grundstücks vor dem Entwurf und beantragen Sie dann eine Baugenehmigung bei der Gemeinde.',
    },
    {
      title: 'Kurzzeitvermietung',
      body: 'Zimmer oder Villen pro Nacht oder Woche zu vermieten erfordert eine Hotellizenz oder die Registrierung als kleine Unterkunft. Langzeitvermietung (monatlich oder länger) ist einfacher. Fragen Sie einen Anwalt nach den aktuellen Grenzen.',
    },
    {
      title: 'Steuern und Kosten',
      body: 'Planen Sie beim Kauf Übertragungsgebühr, Stempelsteuer oder Specific Business Tax und Quellensteuer ein, dazu die jährliche Grund- und Gebäudesteuer. Wer was zahlt, wird im Vertrag festgelegt.',
    },
  ],
  stepsTitle: 'Von der Besichtigung bis zum Bau',
  steps: [
    { title: '1. Besichtigung', body: 'Besuchen Sie das Grundstück mit unserem Makler Thanathip (LINE oder Telefon 065-901-2984). Kommen Sie zu verschiedenen Tageszeiten.' },
    { title: '2. Urkunde prüfen', body: 'Lassen Sie sich eine Kopie des Chanote geben und Eigentümer, Größe und Eintragungen mit Ihrem eigenen Anwalt beim Landamt prüfen.' },
    { title: '3. Plan und Struktur wählen', body: 'Wählen Sie einen der Pläne oben und die passende Eigentumsstruktur (Pacht, Gesellschaft oder thailändischer Käufer).' },
    { title: '4. Vertrag und Anzahlung', body: 'Unterzeichnen Sie einen Kauf- oder Pachtvertrag mit klaren Bedingungen (Teilung, Zufahrt, Anschlüsse) und leisten Sie eine Anzahlung.' },
    { title: '5. Übertragung', body: 'Übertragung beim Landamt; Gebühren und Steuern wie im Vertrag vereinbart zahlen.' },
    { title: '6. Entwurf und Genehmigungen', body: 'Architekt, Prüfung des Bebauungsplans, Baugenehmigung; bei Teilung zusätzlich Vermessung und neue Chanotes.' },
    { title: '7. Bauen', body: 'Ratenzahlungen an den Bauunternehmer, unabhängige Bauaufsicht, schriftliche Gewährleistung.' },
  ],
  faqTitle: 'Häufige Fragen',
  faq: [
    {
      question: 'Kann ein Ausländer dieses Grundstück an der Soi 112 kaufen?',
      answer: 'Nicht als Volleigentum auf eigenen Namen. Ein Ausländer kann einen eingetragenen langfristigen Pachtvertrag abschließen und Eigentümer der gebauten Villa sein oder eine thailändische Gesellschaft nutzen, die die Eigentumsregeln tatsächlich erfüllt. Ein thailändischer Partner oder Käufer kann als Volleigentum kaufen. Arbeiten Sie immer mit einem unabhängigen thailändischen Anwalt.',
    },
    {
      question: 'Wie viele Villen kann ich auf 4 Rai 2 Ngan bauen?',
      answer: 'In der Praxis 5–6 Villen auf Parzellen von etwa 2 Ngan (800 m²) plus eine Zufahrt. Die genaue Zahl hängt von der Bebauungszone und dem Entwurf ab.',
    },
    {
      question: 'Kann das Grundstück geteilt werden?',
      answer: 'Ja. Der Eigentümer bietet Teile ab 1 Rai an, und wer das ganze Grundstück kauft, kann es ohne Erschließungslizenz in bis zu 9 Parzellen mit neuen Chanotes teilen.',
    },
    {
      question: 'Was kostet das Grundstück?',
      answer: '฿2.300.000 pro Rai, ฿10.350.000 für die vollen 4 Rai 2 Ngan (etwa 270.000 €). Teile ab 1 Rai haben einen Preis auf Anfrage.',
    },
    {
      question: 'Liegt es nahe bei Botanica Hua Hin?',
      answer: 'Ja. Das Grundstück liegt im selben Korridor Soi 112 in Thap Tai wie die Villenprojekte Botanica, La Felice und Mali Prestige.',
    },
    {
      question: 'Gibt es Wasser und Strom?',
      answer: 'Es gibt einen Wasseranschluss auf dem Grundstück, Strom ist an der Straße verfügbar. Prüfen Sie beim Elektrizitätsversorger die Kapazität, die Ihr Plan braucht.',
    },
    {
      question: 'Wie weit ist es zum Strand und nach Bangkok?',
      answer: 'Etwa 12 Minuten zum Strand von Hua Hin, 15 Minuten zum Bangkok Hospital Hua Hin und etwa 2,5–3 Stunden mit dem Auto nach Bangkok.',
    },
  ],
  ctaTitle: 'Besprechen Sie Ihren Plan',
  ctaBody: 'Sagen Sie uns, welchen Plan Sie im Kopf haben. Wir organisieren eine Besichtigung und teilen die Chanote-Daten für Ihren Anwalt.',
  ctaLine: 'LINE Thanathip',
  ctaEmail: 'E-Mail',
  ctaFull: 'Den vollständigen Entwicklungsplan lesen →',
  disclaimer:
    'Nur allgemeine Informationen, keine Rechts-, Steuer- oder Finanzberatung. Alle als Annahme gekennzeichneten Beträge sind Rechenbeispiele; holen Sie vor einer Entscheidung Angebote und unabhängigen Rechtsrat ein.',
}

export const SOI112_PLAN: Record<PlanLang, PlanContent> = { en, nl, de }

export const PLAN_LANGS: PlanLang[] = ['en', 'nl', 'de']

export function planLang(locale: string): PlanLang {
  return (PLAN_LANGS as string[]).includes(locale) ? (locale as PlanLang) : 'en'
}

export const PLAN_PATH_HHL = '/info/development-plan'
export const PLAN_PATH_THAIPLOT = '/hua-hin-soi-112-land-development-plan'
export const PLAN_URL_HHL = 'https://www.hua-hin-land.com/info/development-plan'
export const LINE_URL = 'https://line.me/ti/p/~0659012984'
export const PHONE_DISPLAY = '065-901-2984'
