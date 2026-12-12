import type { Metadata } from 'next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import LegalFooterBar from '@/components/LegalFooterBar'
import CookieConsent from '@/components/CookieConsent'
import ConsentAnalytics from '@/components/ConsentAnalytics'
import ExitIntentPopup from '@/components/ExitIntentPopup'
import SiteMotion from '@/components/SiteMotion'
import SlideInCta from '@/components/SlideInCta'

const SLIDE_IN: Record<string, { eyebrow: string; title: string; cta: string; close: string }> = {
  en: { eyebrow: 'Hua Hin land prices', title: 'What does a rai cost in Hua Hin? Live price index by area', cta: 'See prices', close: 'Close' },
  nl: { eyebrow: 'Grondprijzen Hua Hin', title: 'Wat kost een rai in Hua Hin? Live prijsindex per gebied', cta: 'Bekijk prijzen', close: 'Sluiten' },
  de: { eyebrow: 'Grundstückspreise Hua Hin', title: 'Was kostet ein Rai in Hua Hin? Live-Preisindex nach Gebiet', cta: 'Preise ansehen', close: 'Schließen' },
}
import HtmlLang from '@/components/HtmlLang'
import { routing } from '@/i18n/routing'
import { hreflangLanguages, localizedPath, SITE_URL } from '@/lib/seo'
import { robotsFor } from '@/lib/indexing'

type Props = {
  children: React.ReactNode
  params: { locale: string }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'Metadata' })
  const title = t('title')
  const description = t('description')
  const canonical = localizedPath(params.locale, '/')
  const languages = hreflangLanguages('/', ['Metadata', 'homepage'])

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords:
      'land for sale Thailand, Hua Hin property, vastgoed Thailand, huizen te koop Thailand, real estate Thailand, grond kopen Thailand, buy land Thailand foreigner, houses Thailand, Chanote land, Pranburi land, Thailand real estate, THIM app, Thailand Immigration Management, Thailand Digital Arrival Card, TDAC Thailand, Papieren Thailand, Officiële Thaise websites, health insurance Thailand, medische kosten Thailand, zorgverzekering Thailand, ongevallen Thailand',
    alternates: {
      canonical,
      languages,
      types: {
        'text/plain': `${SITE_URL}/llms.txt`,
      },
    },
    other: {
      'llms-txt': `${SITE_URL}/llms.txt`,
      'p:domain_verify': '607976f15f114c1775ec4024af8f60e7',
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'ThaiPlot',
      locale: params.locale === 'zh' ? 'zh_CN' : params.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: robotsFor(params.locale),
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLang />
      <div className="w-full max-w-full px-4 sm:px-0">
        {children}
      </div>
      <LegalFooterBar />
      <CookieConsent />
      <ConsentAnalytics />
      <ExitIntentPopup locale={locale} />
      <SiteMotion />
      <SlideInCta
        storageKey="tp-prices-slidein"
        eyebrow={(SLIDE_IN[locale] ?? SLIDE_IN.en).eyebrow}
        title={(SLIDE_IN[locale] ?? SLIDE_IN.en).title}
        cta={(SLIDE_IN[locale] ?? SLIDE_IN.en).cta}
        closeLabel={(SLIDE_IN[locale] ?? SLIDE_IN.en).close}
        href={locale === 'en' ? '/hua-hin-land-prices' : `/${locale}/hua-hin-land-prices`}
        paths={['', '/listings', '/hua-hin', '/pranburi', '/black-mountain'].map((p) => (locale === 'en' ? p || '/' : `/${locale}${p}`))}
        threshold={0.5}
      />
    </NextIntlClientProvider>
  )
}
