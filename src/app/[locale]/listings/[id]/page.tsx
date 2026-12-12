import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import BreadcrumbNav from '@/components/BreadcrumbNav'
import DisclaimerFooter from '@/components/DisclaimerFooter'
import ListingCard from '@/components/ListingCard'
import { RealEstateListingJsonLd } from '@/components/SeoJsonLd'
import { Link } from '@/i18n/navigation'
import {
  listingPhotosForListing,
  listingPhotosFromColumns,
} from '@/lib/listing-ui'
import { getListing, listingPublicPath } from '@/lib/listings'
import { absoluteAssetUrl, hreflangLanguages, localizedPath, SITE_URL } from '@/lib/seo'
import { routing } from '@/i18n/routing'
import { PLAN_PATH_THAIPLOT, planLang } from '@/content/soi112-plan'

const PLAN_TEASER = {
  en: { eyebrow: 'Development plan', title: '7 ways to use this plot — with worked numbers' },
  nl: { eyebrow: 'Ontwikkelplan', title: '7 manieren om dit perceel te gebruiken — met rekenvoorbeelden' },
  de: { eyebrow: 'Entwicklungsplan', title: '7 Nutzungsmöglichkeiten für dieses Grundstück — mit Rechenbeispielen' },
} as const

export const dynamic = 'force-dynamic'

type Props = {
  params: { locale: string; id: string }
}

function listingOgImage(listing: {
  id?: string | null
  location?: string | null
  size?: string | null
  price?: string | null
  photo_1?: string | null
  photo_2?: string | null
  photo_3?: string | null
  photo_4?: string | null
  photo_5?: string | null
}): string {
  const uploaded = listingPhotosFromColumns(listing)
  if (uploaded[0]) return absoluteAssetUrl(uploaded[0])

  // Thanathip / seeded listings: use mapped gallery photo before generic hero
  const mapped = listingPhotosForListing(listing)
  if (mapped[0]) return absoluteAssetUrl(mapped[0])

  return absoluteAssetUrl('/hero.jpg')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await getListing(params.id)
  if (!listing) {
    return {
      title: 'Listing | ThaiPlot',
      robots: { index: false, follow: false },
    }
  }

  const location = listing.location || 'Thailand'
  const size = listing.size || ''
  const titleCore = size ? `${location} — ${size}` : location
  const title = `${titleCore} | ThaiPlot`
  const description =
    listing.description?.trim().slice(0, 155) ||
    `Land for sale in ${location}, Thailand.`
  const path = listingPublicPath(listing)
  // Listing text is English (entered by the seller): the English URL is canonical.
  const canonical = localizedPath(routing.defaultLocale, path)
  const image = listingOgImage(listing)

  const languages = hreflangLanguages(path, null)

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: titleCore,
      description,
      images: [{ url: image }],
      url: canonical,
      siteName: 'ThaiPlot',
      locale: params.locale === 'zh' ? 'zh_CN' : params.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: titleCore,
      description,
      images: [image],
    },
  }
}

export default async function ListingDetailPage({ params }: Props) {
  setRequestLocale(params.locale)
  const listing = await getListing(params.id)
  if (!listing) notFound()

  const t = await getTranslations({ locale: params.locale, namespace: 'listings' })
  const location = listing.location || 'Thailand'

  return (
    <main className="min-h-screen text-[#142038]">
      <RealEstateListingJsonLd locale={params.locale} listing={listing} />
      <BreadcrumbNav />

      <section className="px-4 sm:px-6 pt-8 pb-4">
        <div className="relative max-w-3xl mx-auto">
          <div
            className="pointer-events-none absolute inset-x-0 -top-2 -bottom-2 -z-10 rounded-[20px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(239,230,214,0.4) 100%)',
            }}
            aria-hidden
          />
          <Link
            href="/listings"
            className="inline-flex text-sm font-medium text-[#C8973A] hover:underline mb-4"
          >
            ← {t('pageTitle')}
          </Link>
          <h1 className="tp-section-title mb-6">
            {location}
            {listing.size ? ` — ${listing.size}` : ''}
          </h1>
          <ListingCard listing={listing} />
          {/soi\s*112/i.test(`${listing.location ?? ''} ${listing.description ?? ''}`) ? (
            <Link
              href={PLAN_PATH_THAIPLOT}
              className="group mt-6 flex items-center justify-between gap-4 rounded-2xl bg-[#1A2744] px-6 py-5 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(26,39,68,0.35)]"
            >
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-[#C8973A] font-semibold">
                  {PLAN_TEASER[planLang(params.locale)].eyebrow}
                </span>
                <span className="block text-lg font-semibold mt-1">{PLAN_TEASER[planLang(params.locale)].title}</span>
              </span>
              <span className="text-2xl text-[#C8973A] transition-transform group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
          ) : null}
        </div>
      </section>

      <DisclaimerFooter />
    </main>
  )
}
