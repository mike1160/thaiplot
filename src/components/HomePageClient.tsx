'use client'

import { useMemo, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link, useRouter } from '@/i18n/navigation'
import HomeNavbar from '@/components/HomeNavbar'
import ListingCard from '@/components/ListingCard'
import LineButton from '@/components/LineButton'
import HuaHinLive from '@/components/HuaHinLive'
import { HeroSky, SplitWords } from '@/components/HeroWow'
import SearchFilterBar from '@/components/SearchFilterBar'
import SiteFooter from '@/components/SiteFooter'
import DisclaimerFooter from '@/components/DisclaimerFooter'
import { TitleVerifyCta } from '@/components/ThaiDataCard'
import { AGENT_NAME, AGENT_PHONE_DISPLAY } from '@/lib/contact'
import { HERO_PHOTOS } from '@/lib/hero-photos'

const DATA_TEASER = {
  en: {
    title: 'Hua Hin in numbers',
    prices: { eyebrow: 'Live data', title: 'Land prices per rai by area', body: 'Median, lowest and highest asking price per rai — Soi 112, Soi 105, Black Mountain, Pranburi.', cta: 'Open the price index' },
    plan: { eyebrow: 'Development plan', title: '7 ways to use 4 rai 2 ngan on Soi 112', body: 'Private estate, villa plots, boutique pool villas, rentals, wellness — with worked numbers.', cta: 'See the plans' },
  },
  nl: {
    title: 'Hua Hin in cijfers',
    prices: { eyebrow: 'Live data', title: 'Grondprijzen per rai per gebied', body: 'Mediaan, laagste en hoogste vraagprijs per rai — Soi 112, Soi 105, Black Mountain, Pranburi.', cta: 'Open de prijsindex' },
    plan: { eyebrow: 'Ontwikkelplan', title: '7 manieren om 4 rai 2 ngan aan Soi 112 te gebruiken', body: 'Eigen landgoed, villakavels, boutique-poolvilla\'s, verhuur, wellness — met rekenvoorbeelden.', cta: 'Bekijk de plannen' },
  },
  de: {
    title: 'Hua Hin in Zahlen',
    prices: { eyebrow: 'Live-Daten', title: 'Grundstückspreise pro Rai nach Gebiet', body: 'Median, niedrigster und höchster Angebotspreis pro Rai — Soi 112, Soi 105, Black Mountain, Pranburi.', cta: 'Zum Preisindex' },
    plan: { eyebrow: 'Entwicklungsplan', title: '7 Nutzungen für 4 Rai 2 Ngan an der Soi 112', body: 'Privatanwesen, Villengrundstücke, Boutique-Poolvillen, Vermietung, Wellness — mit Rechenbeispielen.', cta: 'Pläne ansehen' },
  },
} as const
import type { PublicListing } from '@/lib/listings'
import {
  DEFAULT_FILTERS,
  type ListingFiltersState,
} from '@/lib/listing-ui'

type Props = {
  listings: PublicListing[]
}

function listingsHref(filters: ListingFiltersState): string {
  const params = new URLSearchParams()
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category)
  }
  if (filters.propertyType && filters.propertyType !== 'All') {
    params.set('type', filters.propertyType)
  }
  if (filters.region && filters.region !== 'All') {
    params.set('region', filters.region)
  }
  if (filters.transaction && filters.transaction !== 'For Sale') {
    params.set('transaction', filters.transaction)
  }
  const query = params.toString()
  return query ? `/listings?${query}` : '/listings'
}

export default function HomePageClient({ listings }: Props) {
  const t = useTranslations('homepage')
  const tn = useTranslations('navigation')
  const router = useRouter()
  const locale = useLocale()
  const dt = DATA_TEASER[(locale in DATA_TEASER ? locale : 'en') as keyof typeof DATA_TEASER]
  const [filters, setFilters] = useState<ListingFiltersState>(DEFAULT_FILTERS)

  // Homepage: show up to 50 listings in featured → Thanathip → newest-others order
  const preview = useMemo(() => listings.slice(0, 50), [listings])

  function goToListings(next?: ListingFiltersState) {
    const target = next ?? filters
    setFilters(target)
    router.push(listingsHref(target))
  }

  return (
    <main className="min-h-screen text-[#142038]">
      <HomeNavbar />

      <section className="relative min-h-[88vh] flex items-end md:items-center justify-center overflow-hidden">
        <img loading="eager" decoding="async"
          src={HERO_PHOTOS.home}
          alt=""
          data-parallax
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] animate-hero-drift brightness-[1.08] will-change-transform"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(115deg, rgba(20,32,56,0.35) 0%, rgba(20,32,56,0.1) 50%, rgba(20,32,56,0.3) 100%), linear-gradient(to top, rgba(20,32,56,0.5) 0%, rgba(20,32,56,0.1) 55%, rgba(20,32,56,0.12) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute -right-16 top-1/3 h-72 w-72 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(200,151,58,0.5), transparent 70%)' }}
          aria-hidden
        />
        <HeroSky locale={locale} />
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32 pb-28 animate-fade-in-up">
          <div className="tp-hero-glass mx-auto text-center" style={{ maxWidth: '40rem' }}>
            <p className="relative z-[1] mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8C56A] md:text-xs">
              {t('eyebrow')}
            </p>
            <h1
              className="relative z-[1] text-4xl md:text-6xl font-bold leading-[1.08] mb-4 text-white"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              <SplitWords text={t('heroTitle')} />
            </h1>
            <p className="tp-hero-subtitle relative z-[1] text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              {t('heroSubtitle')}
            </p>
            <div className="relative z-[1] flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/listings" className="tp-btn-accent hw-shine min-h-[48px] px-7">
                {t('ctaBrowse')}
              </Link>
              <Link
                href="/list-property"
                className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-[12px] text-sm font-semibold bg-white/95 text-[#142038] border border-white/80 hover:bg-white transition-colors"
              >
                {t('ctaList')}
              </Link>
            </div>
            <HuaHinLive locale={locale} variant="inline" className="relative z-[1]" />
          </div>
        </div>
      </section>

      <section className="relative z-20 -mt-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <SearchFilterBar
            value={filters}
            onChange={setFilters}
            onSearch={(next) => goToListings(next)}
          />
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <div className="max-w-6xl mx-auto">
          <h2 className="tp-section-title text-center mb-10 mx-auto max-w-xl">
            {t('featuredTitle')}
          </h2>

          {preview.length === 0 ? (
            <div className="bg-white border border-[#E8E2D6] rounded-[12px] p-10 text-center">
              <p className="text-[#5C5247] mb-5">{t('featuredEmpty')}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/listings" className="tp-btn-primary">
                  {t('viewAllListings')}
                </Link>
                <Link href="/list-property" className="tp-btn-outline-gold">
                  {t('ctaList')}
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-6 grid-cols-1 md:grid-cols-3 animate-stagger">
                {preview.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link href="/listings" className="tp-btn-outline-gold min-h-[48px] px-7">
                  {t('viewAllListings')}
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="pb-14 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <h2 className="tp-section-title text-center mb-8 mx-auto max-w-md">{dt.title}</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { ...dt.prices, href: '/hua-hin-land-prices', icon: '📈' },
              { ...dt.plan, href: '/hua-hin-soi-112-land-development-plan', icon: '🏡' },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group relative overflow-hidden rounded-2xl bg-[#1A2744] p-7 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(26,39,68,0.35)]"
              >
                <span aria-hidden className="absolute -right-6 -top-6 text-[110px] opacity-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {c.icon}
                </span>
                <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E2B866]">{c.eyebrow}</p>
                <h3 className="mt-2 text-xl md:text-2xl font-bold leading-snug" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {c.title}
                </h3>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">{c.body}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E2B866]">
                  {c.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-8 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <div className="max-w-3xl mx-auto">
          <h2 className="tp-section-title text-center mb-8 mx-auto max-w-md">
            {t('agentTitle')}
          </h2>
          <div className="border border-[#C8973A]/40 bg-[#FAF7F0] rounded-[12px] overflow-hidden grid grid-cols-1 sm:grid-cols-[220px_minmax(0,1fr)] items-stretch">
            <div className="relative min-h-[220px] sm:min-h-full overflow-hidden">
              <img loading="lazy" decoding="async"
                src="/thanathip-cropped.jpg"
                alt={AGENT_NAME}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: '50% 20%' }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    linear-gradient(to bottom, transparent 0%, transparent 74%, rgba(250,247,240,0.18) 84%, rgba(250,247,240,0.55) 94%, #FAF7F0 100%),
                    linear-gradient(to right, transparent 48%, rgba(250,247,240,0.22) 76%, rgba(250,247,240,0.68) 100%)
                  `,
                }}
              />
            </div>
            <div className="text-center sm:text-left flex-1 p-6 md:p-8">
              <h3
                className="text-2xl font-bold text-[#1A2744] mb-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {AGENT_NAME}
              </h3>
              <p className="text-[#5C5247] text-sm mb-3">{t('agentRole')}</p>
              <a
                href={`tel:${AGENT_PHONE_DISPLAY.replace(/-/g, '')}`}
                className="inline-block text-[#1A2744] font-semibold mb-4 hover:text-[#C8973A] transition-colors"
              >
                {AGENT_PHONE_DISPLAY}
              </a>
              <div>
                <LineButton size="sm" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-10 overflow-x-hidden">
        <div className="relative max-w-5xl mx-auto overflow-hidden rounded-[12px]">
          <img loading="lazy" decoding="async"
            src={HERO_PHOTOS.homeCtaListProperty}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(26,39,68,0.82)' }}
          />
          <div className="relative z-10 px-4 sm:px-6 lg:px-8 py-10 md:py-12 text-center text-white">
            <h2
              className="text-2xl md:text-3xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {t('ctaBarTitle')}
            </h2>
            <Link href="/list-property" className="tp-btn-accent min-h-[48px] px-7 mb-4">
              {t('ctaBarButton')}
            </Link>
            <p className="text-white/65 text-sm">{t('ctaBarNote')}</p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-14 overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <h2 className="tp-section-title text-center mb-2 mx-auto max-w-lg">
            {t('guidesTitle')}
          </h2>
          <p className="text-center text-[#5C5247] text-sm md:text-base mb-8 max-w-2xl mx-auto">
            {t('guidesSubtitle')}
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(
              [
                { href: '/info/buying-land-thailand', key: 'guideBuying' as const },
                { href: '/info/chanote-title-deed', key: 'guideChanote' as const },
                { href: '/info/visa-retirement-thailand', key: 'guideVisa' as const },
                {
                  href: '/info/thailand-retirement-ranking-2026',
                  key: 'guideRetirementRanking' as const,
                },
                { href: '/info/paperwork-thailand', key: 'guidePaperwork' as const },
                { href: '/info/living-thailand', key: 'guideLiving' as const },
                { href: '/info/transport-thailand', key: 'guideTransport' as const },
                { href: '/info/thai-islands', key: 'guideIslands' as const },
                { href: '/info/health-accidents-thailand', key: 'guideHealth' as const },
                { href: '/info/food-thailand', key: 'guideFood' as const },
                { href: '/info/thai-culture', key: 'guideCulture' as const },
                { href: '/info/drinking-water-thailand', key: 'guideDrinkWater' as const },
                { href: '/info/official-thai-downloads', key: 'guideOfficialDownloads' as const },
                { href: '/info/thim-app', key: 'guideThim' as const },
                { href: '/info/thailand-digital-arrival-card', key: 'guideTdac' as const },
              ] as const
            ).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="tp-link-card"
                >
                  <span className="text-[#C8973A]" aria-hidden>
                    →
                  </span>
                  {tn(item.key)}
                </Link>
              </li>
            ))}
            <li>
              <a href="/waiair" className="tp-link-card">
                <span className="text-[#C8973A]" aria-hidden>
                  →
                </span>
                {tn('guideWaiair')}
              </a>
            </li>
            <li>
              <a href="/koh-phangan-foreign-investors.html" className="tp-link-card">
                <span className="text-[#C8973A]" aria-hidden>
                  →
                </span>
                {tn('guideKohPhanganInvestors')}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-16 overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <TitleVerifyCta />
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-10 overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <DisclaimerFooter />
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
