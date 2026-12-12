import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import BreadcrumbNav from '@/components/BreadcrumbNav'
import DisclaimerFooter from '@/components/DisclaimerFooter'
import Soi112PlanPage from '@/components/Soi112PlanPage'
import { PLAN_LANGS, PLAN_PATH_HHL, PLAN_PATH_THAIPLOT, SOI112_PLAN, planLang } from '@/content/soi112-plan'
import { localizedPath, SITE_URL } from '@/lib/seo'

const HERO = '/soi112-2.jpg'

type Props = { params: { locale: string } }

function hhlPlanUrl(lang: string): string {
  const base = 'https://www.hua-hin-land.com'
  return lang === 'en' ? `${base}${PLAN_PATH_HHL}` : `${base}/${lang}${PLAN_PATH_HHL}`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = planLang(params.locale)
  const c = SOI112_PLAN[lang]
  const languages: Record<string, string> = { 'x-default': localizedPath('en', PLAN_PATH_THAIPLOT) }
  for (const l of PLAN_LANGS) languages[l] = localizedPath(l, PLAN_PATH_THAIPLOT)
  const canonical = localizedPath(lang, PLAN_PATH_THAIPLOT)
  return {
    metadataBase: new URL(SITE_URL),
    title: `${c.metaTitle} | ThaiPlot`,
    description: c.metaDescription,
    alternates: { canonical, languages },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: canonical,
      siteName: 'ThaiPlot',
      type: 'article',
      images: [{ url: `${SITE_URL}${HERO}`, alt: c.h1 }],
    },
    twitter: { card: 'summary_large_image', title: c.metaTitle, description: c.metaDescription, images: [`${SITE_URL}${HERO}`] },
  }
}

export default function Soi112PlanRoute({ params }: Props) {
  setRequestLocale(params.locale)
  const lang = planLang(params.locale)
  return (
    <main className="min-h-screen bg-[#FAF7F0]">
      <BreadcrumbNav />
      <Soi112PlanPage
        content={SOI112_PLAN[lang]}
        variant="summary"
        pageUrl={localizedPath(lang, PLAN_PATH_THAIPLOT)}
        locale={lang}
        heroImage={HERO}
        fullPlanUrl={hhlPlanUrl(lang)}
      />
      <DisclaimerFooter />
    </main>
  )
}
