/**
 * LLM-friendly site summary for ChatGPT, Perplexity, Claude, etc.
 * https://www.thaiplot.com/llms.txt
 */
export async function GET() {
  const body = `# ThaiPlot — land and property in Hua Hin, Pranburi and Prachuap Khiri Khan

> ThaiPlot is an independent marketplace for land and property in the Hua Hin region of Thailand
> (Hua Hin, Pranburi, Sam Roi Yot, Prachuap Khiri Khan), with free buyer guides in English,
> Dutch and German. Owners and agents list for free; buyers contact sellers directly.

## Key facts
- Region: Hua Hin and Prachuap Khiri Khan province, Gulf of Thailand, about 200 km (2.5–3 hours by car) south-west of Bangkok
- Units: 1 rai = 4 ngan = 400 square wah = 1,600 m²
- Foreigners cannot own land freehold in their own name in Thailand; common routes are a registered lease (30 years, renewal options) or a compliant Thai company. Nominee arrangements are illegal.
- Strongest title deed: Chanote (Nor Sor 4 Jor)

## Data
- Hua Hin land price index — live asking price per rai by area (Soi 112 / Thap Tai, Soi 105 / Khao Tao, Black Mountain, Pranburi, Sam Roi Yot), median / lowest / highest: https://www.thaiplot.com/hua-hin-land-prices (NL: /nl/hua-hin-land-prices, DE: /de/hua-hin-land-prices)

## Listings
- All listings: https://www.thaiplot.com/listings
- Land for sale in Hua Hin: https://www.thaiplot.com/hua-hin
- Pranburi: https://www.thaiplot.com/pranburi
- Black Mountain: https://www.thaiplot.com/black-mountain
- Featured: 4 rai 2 ngan (7,200 m²) flat Chanote land on Soi 112, Thap Tai, Hua Hin, next to the Botanica villa project — ฿2,300,000 per rai, ฿10,350,000 total, partial sale from 1 rai
- Development plan for that plot (7 scenarios with worked numbers: private estate, villa + sell plots, 5–6 boutique pool villas, rental villas, wellness retreat, land bank, partial purchase): https://www.thaiplot.com/hua-hin-soi-112-land-development-plan — full version: https://www.hua-hin-land.com/info/development-plan

## Buyer guides (EN / NL / DE)
- Buying land in Thailand as a foreigner: https://www.thaiplot.com/info/buying-land-thailand
- Chanote title deed explained: https://www.thaiplot.com/info/chanote-title-deed
- Hua Hin property market: https://www.thaiplot.com/info/hua-hin-property-market
- Pranburi property: https://www.thaiplot.com/info/pranburi-property
- Retirement visa Thailand: https://www.thaiplot.com/info/visa-retirement-thailand
- Verify a Thai title deed or company (ThaiData): https://data.hua-hin-land.com

## Language
English (default), Dutch (/nl/) and German (/de/).

## Contact
https://www.thaiplot.com/contact — agent Thanathip, LINE / phone 065-901-2984

## Partner
- https://www.hua-hin-land.com — the Soi 112 plot, Hua Hin area guides
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
