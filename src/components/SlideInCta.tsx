'use client'

/**
 * Subtle slide-in call to action (shared between hua-hin-land and thaiplot).
 * Not an interstitial: it appears only after the visitor has scrolled a good part of the page,
 * never covers the content (small card bottom-left on desktop, slim bar on mobile), waits until
 * the cookie banner is gone, can be closed, and shows at most once per session.
 */
import { useEffect, useState } from 'react'

type Props = {
  storageKey: string
  eyebrow: string
  title: string
  cta: string
  href: string
  closeLabel?: string
  /** Fraction of the page that must be scrolled first (0–1). */
  threshold?: number
  /** Only show on these pathnames (exact match, without trailing slash). Empty = everywhere. */
  paths?: string[]
}

export default function SlideInCta({ storageKey, eyebrow, title, cta, href, closeLabel = 'Close', threshold = 0.45, paths = [] }: Props) {
  const [visible, setVisible] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const path = window.location.pathname.replace(/\/$/, '') || '/'
    if (paths.length && !paths.includes(path)) return
    try {
      if (sessionStorage.getItem(storageKey) === '1') return
    } catch {
      /* ignore */
    }
    let done = false
    const onScroll = () => {
      if (done) return
      const h = document.documentElement.scrollHeight - window.innerHeight
      if (h <= 0 || window.scrollY / h < threshold) return
      if (document.querySelector('[role="dialog"]')) return // cookie banner or another dialog still open
      done = true
      setVisible(true)
      try {
        sessionStorage.setItem(storageKey, '1')
      } catch {
        /* ignore */
      }
      window.removeEventListener('scroll', onScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, threshold, paths.join("|")])

  if (!visible || gone) return null

  return (
    <aside
      aria-label={eyebrow}
      className="sic-in fixed z-[55] left-3 right-3 bottom-3 md:left-6 md:right-auto md:bottom-6 md:w-[340px] rounded-2xl bg-[#1A2744] text-white shadow-[0_18px_50px_rgba(10,18,36,0.35)] border border-white/10"
    >
      <style>{`
        @keyframes sicIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        .sic-in{animation:sicIn .5s cubic-bezier(.2,.7,.2,1) both}
        @media (prefers-reduced-motion: reduce){.sic-in{animation:none}}
      `}</style>
      <div className="flex items-center gap-3 p-3 md:block md:p-5">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E2B866]">{eyebrow}</p>
          <p className="text-sm md:text-base font-semibold leading-snug mt-0.5 md:mt-1.5 line-clamp-2">{title}</p>
        </div>
        <a
          href={href}
          className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#C8973A] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#b5852f] hover:-translate-y-0.5 md:mt-4 md:w-full"
        >
          {cta} →
        </a>
      </div>
      <button
        type="button"
        onClick={() => setGone(true)}
        aria-label={closeLabel}
        className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-white text-[#1A2744] text-sm font-bold shadow-md flex items-center justify-center hover:scale-110 transition-transform"
      >
        ×
      </button>
    </aside>
  )
}
