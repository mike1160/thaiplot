import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import BreadcrumbNav from '@/components/BreadcrumbNav'
import DisclaimerFooter from '@/components/DisclaimerFooter'
import { Link } from '@/i18n/navigation'
import { fetchApprovedListings, listingPublicPath } from '@/lib/listings'
import { buildPriceIndex, SQM_PER_RAI, type AreaKey } from '@/lib/price-index'
import { localizedPath, SITE_URL } from '@/lib/seo'
import { PLAN_PATH_THAIPLOT } from '@/content/soi112-plan'

// Live from the listings table (fetchApprovedListings opts out of caching)
export const dynamic = 'force-dynamic'

const PATH = '/hua-hin-land-prices'
type Lang = 'en' | 'nl' | 'de'
const LANGS: Lang[] = ['en', 'nl', 'de']
const langOf = (l: string): Lang => ((LANGS as string[]).includes(l) ? (l as Lang) : 'en')

const T = {
  en: {
    metaTitle: 'Hua Hin land prices 2026: price per rai by area (live index) | ThaiPlot',
    metaDescription:
      'What does land cost in Hua Hin? Live index of asking prices per rai from ThaiPlot land listings: Soi 112 / Thap Tai, Soi 105 / Khao Tao, Black Mountain, Pranburi and Sam Roi Yot. Median, lowest and highest price per rai, updated live.',
    eyebrow: 'ThaiPlot data · live',
    h1: 'Hua Hin land prices: asking price per rai by area',
    answerTitle: 'The short answer',
    answer: (median: string, count: number, min: string, max: string) =>
      `Across ${count} land listings for sale on ThaiPlot in the Hua Hin region, the median asking price is ${median} per rai (1 rai = 1,600 m²). Asking prices range from ${min} to ${max} per rai. Inland plots with mountain views sit at the lower end; small plots near the beach and prestige zones at the top.`,
    empty: 'No land listings with a readable size and price right now.',
    areaTitle: 'Price per rai by area',
    areaHead: ['Area', 'Listings', 'Lowest', 'Median', 'Highest', 'Median per m²'],
    listTitle: 'All listings in the index',
    listHead: ['Location', 'Size', 'Title deed', 'Price per rai'],
    method: 'How this index works',
    methodBody:
      'We take every approved land listing for sale on ThaiPlot, read the size (rai, ngan, square wah or m²) and the asking price, and calculate the price per rai. Listings with a price on request or a variable size are left out. These are asking prices set by owners and agents, not completed sales; the Land Department appraisal value is usually lower. Use the index to compare areas, then check every plot with a lawyer.',
    conversions: '1 rai = 4 ngan = 400 square wah = 1,600 m².',
    updated: 'Calculated',
    planLink: 'What can you build on 4 rai 2 ngan on Soi 112? See the development plan →',
    browse: 'Browse all land listings →',
    raiShort: 'rai',
  },
  nl: {
    metaTitle: 'Grondprijzen Hua Hin 2026: prijs per rai per gebied (live index) | ThaiPlot',
    metaDescription:
      'Wat kost grond in Hua Hin? Live index van vraagprijzen per rai uit het grondaanbod op ThaiPlot: Soi 112 / Thap Tai, Soi 105 / Khao Tao, Black Mountain, Pranburi en Sam Roi Yot. Mediaan, laagste en hoogste prijs per rai, live bijgewerkt.',
    eyebrow: 'ThaiPlot-data · live',
    h1: 'Grondprijzen Hua Hin: vraagprijs per rai per gebied',
    answerTitle: 'Het korte antwoord',
    answer: (median: string, count: number, min: string, max: string) =>
      `Over ${count} percelen grond te koop op ThaiPlot in de regio Hua Hin is de mediane vraagprijs ${median} per rai (1 rai = 1.600 m²). De vraagprijzen lopen van ${min} tot ${max} per rai. Percelen in het binnenland met bergzicht zitten aan de onderkant; kleine percelen bij het strand en in prestigezones aan de bovenkant.`,
    empty: 'Er is nu geen grondaanbod met een leesbare oppervlakte en prijs.',
    areaTitle: 'Prijs per rai per gebied',
    areaHead: ['Gebied', 'Aanbod', 'Laagste', 'Mediaan', 'Hoogste', 'Mediaan per m²'],
    listTitle: 'Alle percelen in de index',
    listHead: ['Locatie', 'Oppervlakte', 'Eigendomsakte', 'Prijs per rai'],
    method: 'Zo werkt deze index',
    methodBody:
      'We nemen elk goedgekeurd perceel grond te koop op ThaiPlot, lezen de oppervlakte (rai, ngan, square wah of m²) en de vraagprijs, en rekenen de prijs per rai uit. Aanbod met een prijs op aanvraag of een variabele oppervlakte laten we weg. Dit zijn vraagprijzen van eigenaren en makelaars, geen gerealiseerde verkopen; de taxatiewaarde van het Land Department ligt meestal lager. Gebruik de index om gebieden te vergelijken en laat elk perceel controleren door een advocaat.',
    conversions: '1 rai = 4 ngan = 400 square wah = 1.600 m².',
    updated: 'Berekend',
    planLink: 'Wat kun je bouwen op 4 rai 2 ngan aan Soi 112? Bekijk het ontwikkelplan →',
    browse: 'Bekijk al het grondaanbod →',
    raiShort: 'rai',
  },
  de: {
    metaTitle: 'Grundstückspreise Hua Hin 2026: Preis pro Rai nach Gebiet (Live-Index) | ThaiPlot',
    metaDescription:
      'Was kostet Land in Hua Hin? Live-Index der Angebotspreise pro Rai aus den Grundstücksinseraten auf ThaiPlot: Soi 112 / Thap Tai, Soi 105 / Khao Tao, Black Mountain, Pranburi und Sam Roi Yot. Median, niedrigster und höchster Preis pro Rai, live aktualisiert.',
    eyebrow: 'ThaiPlot-Daten · live',
    h1: 'Grundstückspreise Hua Hin: Angebotspreis pro Rai nach Gebiet',
    answerTitle: 'Die kurze Antwort',
    answer: (median: string, count: number, min: string, max: string) =>
      `Über ${count} Grundstücke zum Verkauf auf ThaiPlot in der Region Hua Hin liegt der mittlere Angebotspreis (Median) bei ${median} pro Rai (1 Rai = 1.600 m²). Die Angebotspreise reichen von ${min} bis ${max} pro Rai. Grundstücke im Hinterland mit Bergblick liegen am unteren Ende, kleine Grundstücke in Strandnähe und Prestigelagen am oberen.`,
    empty: 'Derzeit gibt es keine Grundstücke mit lesbarer Größe und lesbarem Preis.',
    areaTitle: 'Preis pro Rai nach Gebiet',
    areaHead: ['Gebiet', 'Inserate', 'Niedrigster', 'Median', 'Höchster', 'Median pro m²'],
    listTitle: 'Alle Grundstücke im Index',
    listHead: ['Lage', 'Größe', 'Besitzurkunde', 'Preis pro Rai'],
    method: 'So funktioniert dieser Index',
    methodBody:
      'Wir nehmen jedes freigegebene Grundstück zum Verkauf auf ThaiPlot, lesen Größe (Rai, Ngan, Square Wah oder m²) und Angebotspreis und berechnen den Preis pro Rai. Inserate mit Preis auf Anfrage oder variabler Größe bleiben außen vor. Es sind Angebotspreise von Eigentümern und Maklern, keine abgeschlossenen Verkäufe; der Schätzwert des Landdepartments liegt meist niedriger. Nutzen Sie den Index zum Vergleich der Gebiete und lassen Sie jedes Grundstück von einem Anwalt prüfen.',
    conversions: '1 Rai = 4 Ngan = 400 Square Wah = 1.600 m².',
    updated: 'Berechnet',
    planLink: 'Was lässt sich auf 4 Rai 2 Ngan an der Soi 112 bauen? Zum Entwicklungsplan →',
    browse: 'Alle Grundstücke ansehen →',
    raiShort: 'Rai',
  },
} as const

const AREA: Record<AreaKey, Record<Lang, string>> = {
  soi112: { en: 'Hua Hin — Soi 112 / Thap Tai', nl: 'Hua Hin — Soi 112 / Thap Tai', de: 'Hua Hin — Soi 112 / Thap Tai' },
  soi105: { en: 'Hua Hin — Soi 105 / Khao Tao', nl: 'Hua Hin — Soi 105 / Khao Tao', de: 'Hua Hin — Soi 105 / Khao Tao' },
  blackMountain: { en: 'Hua Hin — Black Mountain', nl: 'Hua Hin — Black Mountain', de: 'Hua Hin — Black Mountain' },
  huaHinOther: { en: 'Hua Hin — other', nl: 'Hua Hin — overig', de: 'Hua Hin — sonstige' },
  pranburi: { en: 'Pranburi / Khao Kalok', nl: 'Pranburi / Khao Kalok', de: 'Pranburi / Khao Kalok' },
  samRoiYot: { en: 'Sam Roi Yot', nl: 'Sam Roi Yot', de: 'Sam Roi Yot' },
  other: { en: 'Other', nl: 'Overig', de: 'Sonstige' },
}

const baht = (n: number, lang: Lang) =>
  `฿${n.toLocaleString(lang === 'en' ? 'en-US' : 'de-DE', { maximumFractionDigits: 0 })}`
const raiText = (r: number, lang: Lang) =>
  `${r.toLocaleString(lang === 'en' ? 'en-US' : 'de-DE', { maximumFractionDigits: 2 })} ${T[lang].raiShort}`

type Props = { params: { locale: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf(params.locale)
  const languages: Record<string, string> = { 'x-default': localizedPath('en', PATH) }
  for (const l of LANGS) languages[l] = localizedPath(l, PATH)
  return {
    metadataBase: new URL(SITE_URL),
    title: T[lang].metaTitle,
    description: T[lang].metaDescription,
    alternates: { canonical: localizedPath(lang, PATH), languages },
    openGraph: { title: T[lang].metaTitle, description: T[lang].metaDescription, url: localizedPath(lang, PATH), siteName: 'ThaiPlot', type: 'article' },
  }
}

export default async function HuaHinLandPricesPage({ params }: Props) {
  setRequestLocale(params.locale)
  const lang = langOf(params.locale)
  const t = T[lang]
  let listings: Awaited<ReturnType<typeof fetchApprovedListings>> = []
  try {
    listings = await fetchApprovedListings({ limit: 500 })
  } catch (e) {
    console.error('[hua-hin-land-prices] fetch failed', e)
  }
  // Only the Hua Hin / Prachuap Khiri Khan region: other provinces are a different market.
  const { rows, areas, overall } = buildPriceIndex(listings, (area) => area !== 'other')
  const now = new Date()
  const stamp = now.toISOString().slice(0, 10)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Hua Hin land asking prices per rai (ThaiPlot index)',
    description: t.metaDescription,
    url: localizedPath(lang, PATH),
    inLanguage: lang,
    dateModified: stamp,
    creator: { '@type': 'Organization', name: 'ThaiPlot', url: SITE_URL },
    spatialCoverage: { '@type': 'Place', name: 'Hua Hin, Prachuap Khiri Khan, Thailand' },
    variableMeasured: 'Asking price per rai (THB), 1 rai = 1,600 m²',
    isAccessibleForFree: true,
    ...(overall
      ? {
          measurementTechnique: 'Asking price ÷ plot size in rai, approved ThaiPlot land listings for sale',
          size: `${overall.count} listings`,
        }
      : {}),
  }

  return (
    <main className="min-h-screen bg-[#FAF7F0] text-[#1A2744]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbNav />

      <header className="px-6 pt-14 pb-10" style={{ background: 'linear-gradient(160deg,#1A2744 0%,#24365e 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8973A] mb-4">{t.eyebrow}</p>
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight max-w-3xl" style={{ fontFamily: 'Playfair Display, serif' }}>
            {t.h1}
          </h1>
          {overall ? (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { v: baht(overall.median, lang), l: t.areaHead[3] },
                { v: baht(overall.min, lang), l: t.areaHead[2] },
                { v: baht(overall.max, lang), l: t.areaHead[4] },
                { v: String(overall.count), l: t.areaHead[1], count: true },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-white/10 border border-white/15 px-5 py-4 transition-transform duration-300 hover:-translate-y-1">
                  <p className="text-2xl md:text-3xl font-bold text-[#C8973A]">{s.v}</p>
                  <p className="text-white/70 text-xs mt-1">{s.l}{'count' in s ? '' : ` / ${t.raiShort}`}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="max-w-3xl mx-auto rounded-2xl border-l-4 border-[#C8973A] bg-white p-7 shadow-[0_10px_40px_rgba(26,39,68,0.08)]">
          <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8973A] mb-3">{t.answerTitle}</h2>
          <p className="text-base md:text-lg leading-relaxed text-[#3D3529]">
            {overall ? t.answer(baht(overall.median, lang), overall.count, baht(overall.min, lang), baht(overall.max, lang)) : t.empty}
          </p>
          <p className="text-xs text-[#8A7F70] mt-4">{t.conversions} · {t.updated}: {stamp}</p>
        </div>
      </section>

      {areas.length ? (
        <section className="px-6 pb-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>{t.areaTitle}</h2>
            <div className="overflow-x-auto rounded-2xl border border-[#E8E2D6] bg-white">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-[#1A2744] text-white text-left">
                    {t.areaHead.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {areas.map((a) => (
                    <tr key={a.area} className="border-t border-[#E8E2D6] hover:bg-[#FAF7F0] transition-colors">
                      <td className="px-4 py-3 font-semibold">{AREA[a.area][lang]}</td>
                      <td className="px-4 py-3">{a.count}</td>
                      <td className="px-4 py-3">{baht(a.min, lang)}</td>
                      <td className="px-4 py-3 font-semibold text-[#A67B2E]">{baht(a.median, lang)}</td>
                      <td className="px-4 py-3">{baht(a.max, lang)}</td>
                      <td className="px-4 py-3">{baht(Math.round(a.median / SQM_PER_RAI), lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {rows.length ? (
        <section className="px-6 pb-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>{t.listTitle}</h2>
            <div className="overflow-x-auto rounded-2xl border border-[#E8E2D6] bg-white">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-[#FAF7F0] text-left">
                    {t.listHead.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-t border-[#E8E2D6] hover:bg-[#FAF7F0] transition-colors">
                      <td className="px-4 py-3">
                        <Link href={listingPublicPath({ id: r.id, slug: r.slug })} className="font-semibold hover:text-[#C8973A]">
                          {r.location}
                        </Link>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{raiText(r.rai, lang)}</td>
                      <td className="px-4 py-3">{r.titleDeed || '—'}</td>
                      <td className="px-4 py-3 font-semibold whitespace-nowrap">{baht(r.perRai, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{t.method}</h2>
          <p className="text-[15px] leading-relaxed text-[#5C5247]">{t.methodBody}</p>
          <div className="mt-8 flex flex-col gap-3">
            <Link href={PLAN_PATH_THAIPLOT} className="font-semibold text-[#A67B2E] hover:underline">{t.planLink}</Link>
            <Link href="/listings" className="font-semibold text-[#A67B2E] hover:underline">{t.browse}</Link>
          </div>
        </div>
      </section>

      <DisclaimerFooter />
    </main>
  )
}
