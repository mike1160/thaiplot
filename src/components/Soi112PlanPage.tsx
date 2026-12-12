/**
 * Development plan page for the Soi 112 plot. Shared between hua-hin-land and thaiplot
 * (same file in both repos). Server component: all text is in the HTML for crawlers.
 *  - variant "full": the complete plan (hua-hin-land, canonical home of the plan)
 *  - variant "summary": short answer, facts, plan overview and FAQ, linking to the full plan
 */
import type { PlanContent } from '@/content/soi112-plan'
import { LINE_URL, PHONE_DISPLAY, PLAN_URL_HHL } from '@/content/soi112-plan'

type Props = {
  content: PlanContent
  variant: 'full' | 'summary'
  pageUrl: string
  locale: string
  heroImage: string
  email?: string
  /** Absolute URL of the full plan in this language (summary variant). */
  fullPlanUrl?: string
}

const NAVY = '#1A2744'
const GOLD = '#C8973A'

export default function Soi112PlanPage({ content: c, variant, pageUrl, locale, heroImage, email, fullPlanUrl }: Props) {
  const full = variant === 'full'

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: c.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.h1,
      description: c.metaDescription,
      inLanguage: locale,
      dateModified: '2026-12-12',
      mainEntityOfPage: pageUrl,
      image: heroImage.startsWith('http') ? heroImage : undefined,
      about: {
        '@type': 'RealEstateListing',
        name: '4 Rai 2 Ngan Chanote land — Soi 112, Hua Hin',
        url: PLAN_URL_HHL,
        offers: {
          '@type': 'Offer',
          price: 10350000,
          priceCurrency: 'THB',
          availability: 'https://schema.org/InStock',
        },
        contentLocation: {
          '@type': 'Place',
          name: 'Soi 112, Thap Tai, Hua Hin, Prachuap Khiri Khan, Thailand',
          geo: { '@type': 'GeoCoordinates', latitude: 12.4751699, longitude: 99.9073267 },
        },
      },
    },
  ]

  return (
    <article className="text-[#1A2744]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <header className="relative min-h-[70vh] flex items-end overflow-hidden">
        <img
          src={heroImage}
          alt={c.h1}
          loading="eager"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover plan-hero-zoom"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(26,39,68,0.95) 0%, rgba(26,39,68,0.55) 45%, rgba(0,0,0,0.15) 100%)' }}
        />
        <div className="relative z-10 max-w-5xl mx-auto w-full px-6 pb-14 pt-32 plan-rise">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold mb-4" style={{ color: '#E2B866', textShadow: '0 1px 6px rgba(0,0,0,0.7)' }}>
            {c.eyebrow}
          </p>
          <h1
            className="text-white text-4xl md:text-6xl font-bold leading-[1.1] max-w-4xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {c.h1}
          </h1>
          <p className="text-white/70 text-xs mt-6">{c.updated}</p>
        </div>
      </header>

      {/* QUICK ANSWER */}
      <section className="bg-[#FAF7F0] px-6 py-14 md:py-20">
        <div className="max-w-3xl mx-auto plan-reveal">
          <div className="rounded-2xl border-l-4 bg-white p-7 md:p-9 shadow-[0_10px_40px_rgba(26,39,68,0.08)]" style={{ borderColor: GOLD }}>
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold mb-3" style={{ color: GOLD }}>
              {c.quickAnswerTitle}
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-[#3D3529]">{c.quickAnswer}</p>
          </div>
        </div>
      </section>

      {/* FACTS */}
      <section className="bg-white px-6 py-14 md:py-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 plan-reveal" style={{ fontFamily: 'Playfair Display, serif' }}>
            {c.factsTitle}
          </h2>
          <dl className="grid sm:grid-cols-2 gap-3">
            {c.facts.map((f) => (
              <div
                key={f.label}
                className="plan-reveal rounded-xl border border-[#E8E2D6] bg-[#FAF7F0] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-[#C8973A]/60"
              >
                <dt className="text-[11px] uppercase tracking-wider text-[#8A7F70] font-medium">{f.label}</dt>
                <dd className="mt-1 font-semibold text-[15px]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SCENARIOS */}
      <section className="px-6 py-14 md:py-20" style={{ background: NAVY }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-white text-3xl md:text-5xl font-bold mb-4 plan-reveal" style={{ fontFamily: 'Playfair Display, serif' }}>
            {c.scenariosTitle}
          </h2>
          <p className="text-white/70 max-w-3xl mb-8 leading-relaxed plan-reveal">{c.scenariosIntro}</p>

          {/* jump links */}
          <nav className="flex flex-wrap gap-2 mb-10 plan-reveal" aria-label={c.scenariosTitle}>
            {c.scenarios.map((s) => (
              <a
                key={s.id}
                href={full ? `#${s.id}` : '#compare'}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/90 transition-colors hover:bg-[#C8973A] hover:border-[#C8973A] hover:text-white"
              >
                <span aria-hidden>{s.icon}</span> {s.name.replace(/^\d+\.\s*/, '')}
              </a>
            ))}
          </nav>

          {full ? (
            <div className="space-y-6">
              {c.scenarios.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="plan-reveal scroll-mt-24 rounded-2xl bg-white p-6 md:p-9 transition-shadow duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                >
                  <h3 className="text-2xl md:text-3xl font-bold mb-5" style={{ fontFamily: 'Playfair Display, serif' }}>
                    <span aria-hidden className="mr-2">{s.icon}</span>
                    {s.name}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6 md:gap-10">
                    <div className="space-y-4 text-[15px] leading-relaxed text-[#3D3529]">
                      <p>
                        <strong className="text-[#1A2744]">{c.labels.forWho}: </strong>
                        {s.forWho}
                      </p>
                      <p>
                        <strong className="text-[#1A2744]">{c.labels.what}: </strong>
                        {s.what}
                      </p>
                      <div>
                        <p className="font-bold text-[#1A2744] mb-2">{c.labels.how}</p>
                        <ol className="space-y-2">
                          {s.how.map((step, i) => (
                            <li key={step} className="flex gap-3">
                              <span
                                className="flex-shrink-0 w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center mt-0.5"
                                style={{ background: GOLD }}
                              >
                                {i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-[#1A2744] mb-3">{c.labels.numbers}</p>
                      <table className="w-full text-sm">
                        <tbody>
                          {s.numbers.map((n, i) => (
                            <tr key={n.label} className="border-b border-[#E8E2D6] last:border-0">
                              <td className="py-2.5 pr-3 text-[#5C5247]">{n.label}</td>
                              <td
                                className={`py-2.5 text-right whitespace-nowrap font-semibold ${i === s.numbers.length - 1 ? 'text-[#C8973A]' : ''}`}
                              >
                                {n.value}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="mt-5 rounded-lg bg-[#FFF6E5] border border-[#F0DDB5] px-4 py-3 text-sm text-[#6B5320]">
                        <strong>⚠️ {c.labels.watch}: </strong>
                        {s.watch}
                      </p>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {c.scenarios.map((s) => (
                <div
                  key={s.id}
                  className="plan-reveal rounded-2xl bg-white/5 border border-white/15 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  <p className="text-3xl mb-3" aria-hidden>{s.icon}</p>
                  <h3 className="text-white text-lg font-bold mb-2">{s.name}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{s.what}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* COMPARE */}
      <section id="compare" className="bg-[#FAF7F0] px-6 py-14 md:py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 plan-reveal" style={{ fontFamily: 'Playfair Display, serif' }}>
            {c.compareTitle}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E8E2D6] bg-white plan-reveal">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-white" style={{ background: NAVY }}>
                  {c.compareHead.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.compareRows.map((row) => (
                  <tr key={row[0]} className="border-t border-[#E8E2D6] transition-colors hover:bg-[#FAF7F0]">
                    {row.map((cell, i) => (
                      <td key={i} className={`px-4 py-3 ${i === 0 ? 'font-semibold' : 'text-[#5C5247]'}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {full ? (
        <>
          {/* RULES */}
          <section className="bg-white px-6 py-14 md:py-20">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 plan-reveal" style={{ fontFamily: 'Playfair Display, serif' }}>
                {c.rulesTitle}
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {c.rules.map((r) => (
                  <div key={r.title} className="plan-reveal rounded-2xl border border-[#E8E2D6] p-6 transition-all duration-300 hover:border-[#C8973A]/60 hover:shadow-md">
                    <h3 className="font-bold text-lg mb-2">{r.title}</h3>
                    <p className="text-[15px] leading-relaxed text-[#5C5247]">{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* STEPS */}
          <section className="bg-[#FAF7F0] px-6 py-14 md:py-20">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-10 plan-reveal" style={{ fontFamily: 'Playfair Display, serif' }}>
                {c.stepsTitle}
              </h2>
              <ol className="relative border-l-2 border-[#C8973A]/40 ml-3 space-y-8">
                {c.steps.map((s) => (
                  <li key={s.title} className="pl-8 relative plan-reveal">
                    <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-white" style={{ background: GOLD }} />
                    <h3 className="font-bold text-lg">{s.title}</h3>
                    <p className="text-[15px] leading-relaxed text-[#5C5247] mt-1">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </>
      ) : null}

      {/* FAQ */}
      <section className="bg-white px-6 py-14 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 plan-reveal" style={{ fontFamily: 'Playfair Display, serif' }}>
            {c.faqTitle}
          </h2>
          <div className="divide-y divide-[#E8E2D6] border-y border-[#E8E2D6]">
            {c.faq.map((f) => (
              <details key={f.question} className="group py-5 plan-reveal">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-lg">
                  <span className="group-hover:text-[#C8973A] transition-colors">{f.question}</span>
                  <span className="text-2xl leading-none transition-transform duration-300 group-open:rotate-45" style={{ color: GOLD }} aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5C5247]">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 md:py-24" style={{ background: NAVY }}>
        <div className="max-w-3xl mx-auto text-center plan-reveal">
          <h2 className="text-white text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            {c.ctaTitle}
          </h2>
          <p className="text-white/75 mb-8 leading-relaxed">{c.ctaBody}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-xl bg-[#06C755] text-white font-semibold transition-transform hover:-translate-y-0.5 hover:shadow-lg"
            >
              💬 {c.ctaLine}
            </a>
            <a
              href={`tel:${PHONE_DISPLAY.replace(/-/g, '')}`}
              className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-xl border border-white/30 text-white font-semibold transition-colors hover:bg-white/10"
            >
              📞 {PHONE_DISPLAY}
            </a>
            {email ? (
              <a
                href={`mailto:${email}?subject=${encodeURIComponent('Soi 112 development plan')}`}
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-xl border border-white/30 text-white font-semibold transition-colors hover:bg-white/10"
              >
                ✉️ {c.ctaEmail}
              </a>
            ) : null}
          </div>
          {!full && fullPlanUrl ? (
            <a
              href={fullPlanUrl}
              className="inline-block mt-8 font-semibold underline-offset-4 hover:underline"
              style={{ color: GOLD }}
            >
              {c.ctaFull}
            </a>
          ) : null}
        </div>
      </section>

      <p className="bg-[#FAF7F0] px-6 py-6 text-center text-xs text-[#8A7F70]">{c.disclaimer}</p>

      {/* Scroll-reveal: progressive enhancement, content stays visible without JS */}
      <style>{`
        @keyframes planRise { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: none } }
        @keyframes planZoom { from { transform: scale(1.08) } to { transform: scale(1) } }
        .plan-rise { animation: planRise .9s cubic-bezier(.2,.7,.2,1) both }
        .plan-hero-zoom { animation: planZoom 2.4s ease-out both }
        .js-reveal .plan-reveal { opacity: 0; transform: translateY(20px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1) }
        .js-reveal .plan-reveal.is-visible { opacity: 1; transform: none }
        @media (prefers-reduced-motion: reduce) {
          .plan-rise, .plan-hero-zoom { animation: none }
          .js-reveal .plan-reveal { opacity: 1; transform: none; transition: none }
        }
      `}</style>
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){if(!('IntersectionObserver' in window))return;var r=document.currentScript&&document.currentScript.parentElement;if(!r)return;r.classList.add('js-reveal');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});r.querySelectorAll('.plan-reveal').forEach(function(el){io.observe(el)})})();`,
        }}
      />
    </article>
  )
}
