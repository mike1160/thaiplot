/**
 * Hua Hin land price index: asking price per rai, computed live from ThaiPlot land listings.
 * Parsing is deliberately conservative: listings whose size or price cannot be read
 * unambiguously (price on request, "from 1 rai") are left out rather than guessed.
 */
import type { PublicListing } from '@/lib/listings'

export const SQM_PER_RAI = 1600

/** Size text → rai. Prefers an explicit m² figure, then rai / ngan / square wah. */
export function sizeToRai(size: string | null | undefined): number | null {
  if (!size) return null
  const s = size.toLowerCase().replace(/,/g, '')
  if (/\bfrom\b|vanaf|ab\s/.test(s)) return null
  const sqm = s.match(/(\d+(?:\.\d+)?)\s*(?:m²|m2|sqm|sq\.?\s*m\b)/)
  if (sqm) return Number(sqm[1]) / SQM_PER_RAI
  const rai = s.match(/(\d+(?:\.\d+)?)\s*rai/)
  const ngan = s.match(/(\d+(?:\.\d+)?)\s*ngan/)
  const wah = s.match(/(\d+(?:\.\d+)?)\s*(?:sq\.?\s*wah|square\s*wah|wah)/)
  if (!rai && !ngan && !wah) return null
  const total = (rai ? Number(rai[1]) : 0) + (ngan ? Number(ngan[1]) / 4 : 0) + (wah ? Number(wah[1]) / 400 : 0)
  return total > 0 ? total : null
}

function amounts(text: string): number[] {
  return Array.from(text.matchAll(/(\d{1,3}(?:,\d{3})+|\d{4,})(?:\.\d+)?/g)).map((m) => Number(m[1].replace(/,/g, '')))
}

/** Price text + size in rai → asking price per rai. */
export function pricePerRai(price: string | null | undefined, rai: number | null): number | null {
  if (!price || !rai) return null
  const p = price.toLowerCase()
  if (/request|aanvraag|anfrage/.test(p)) return null
  const total = p.match(/total[^\d]*(\d{1,3}(?:,\d{3})+|\d{4,})/)
  if (total) return Number(total[1].replace(/,/g, '')) / rai
  // "฿2,300,000/Rai" — take the amount directly in front of "/rai"
  const perRaiMatch = p.match(/(\d{1,3}(?:,\d{3})+|\d{4,})(?:\.\d+)?\s*(?:\/|per)\s*rai/)
  if (perRaiMatch) return Number(perRaiMatch[1].replace(/,/g, ''))
  const nums = amounts(p)
  if (nums.length === 0) return null
  return nums[0] / rai
}

export type AreaKey = 'soi112' | 'soi105' | 'blackMountain' | 'huaHinOther' | 'pranburi' | 'samRoiYot' | 'other'

export function areaOf(listing: Pick<PublicListing, 'location' | 'region'>): AreaKey {
  const loc = `${listing.location ?? ''} ${listing.region ?? ''}`.toLowerCase()
  if (/soi\s*112|thap tai/.test(loc)) return 'soi112'
  if (/soi\s*105|khao tao|wang phong/.test(loc)) return 'soi105'
  if (/black mountain/.test(loc)) return 'blackMountain'
  if (/sam roi yot/.test(loc)) return 'samRoiYot'
  if (/pran\s*buri|pak nam|khao kalok/.test(loc)) return 'pranburi'
  if (/hua hin/.test(loc)) return 'huaHinOther'
  return 'other'
}

export type IndexRow = {
  id: string
  slug?: string | null
  location: string
  area: AreaKey
  rai: number
  perRai: number
  titleDeed: string | null
}

export type AreaStats = { area: AreaKey; count: number; min: number; median: number; max: number }

function median(values: number[]): number {
  const v = [...values].sort((a, b) => a - b)
  const mid = Math.floor(v.length / 2)
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2
}

export function buildPriceIndex(listings: PublicListing[], keepArea: (area: AreaKey) => boolean = () => true) {
  const rows: IndexRow[] = []
  for (const l of listings) {
    if ((l.property_type || '').toLowerCase() !== 'land') continue
    if ((l.transaction_type || '').toLowerCase().includes('rent')) continue
    const rai = sizeToRai(l.size)
    const perRai = pricePerRai(l.price, rai)
    if (!rai || !perRai || perRai < 50_000 || perRai > 200_000_000) continue
    if (!keepArea(areaOf(l))) continue
    rows.push({
      id: l.id,
      slug: (l as { slug?: string | null }).slug ?? null,
      location: l.location || l.region || 'Thailand',
      area: areaOf(l),
      rai,
      perRai: Math.round(perRai),
      titleDeed: l.title_deed,
    })
  }
  rows.sort((a, b) => a.perRai - b.perRai)

  const byArea = new Map<AreaKey, number[]>()
  for (const r of rows) byArea.set(r.area, [...(byArea.get(r.area) ?? []), r.perRai])
  const areas: AreaStats[] = Array.from(byArea.entries())
    .map(([area, v]) => ({ area, count: v.length, min: Math.min(...v), median: Math.round(median(v)), max: Math.max(...v) }))
    .sort((a, b) => a.median - b.median)

  const all = rows.map((r) => r.perRai)
  return {
    rows,
    areas,
    overall: all.length ? { count: all.length, median: Math.round(median(all)), min: Math.min(...all), max: Math.max(...all) } : null,
  }
}
