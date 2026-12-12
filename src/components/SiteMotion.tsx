'use client'

/**
 * Site-wide motion, shared between hua-hin-land and thaiplot (same file in both repos).
 *  - thin gold scroll-progress bar
 *  - content of each `main > section` (not the first/hero) fades up when scrolled into view;
 *    cards inside grids are staggered
 *  - `[data-countup]` elements count up their first number when they come into view
 * Progressive enhancement: everything is visible without JS, content already on screen is not
 * animated, and prefers-reduced-motion turns it all off.
 */
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const CSS = `
.sm-progress{position:fixed;top:0;left:0;height:3px;width:100%;transform-origin:0 50%;transform:scaleX(0);
  background:linear-gradient(90deg,#C8973A,#E2B866);z-index:70;pointer-events:none}
.sm-hide{opacity:0;transform:translateY(28px)}
.sm-show{opacity:1;transform:none;transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
@media (prefers-reduced-motion: reduce){.sm-hide{opacity:1;transform:none}.sm-progress{display:none}}
`

function animateCount(el: HTMLElement) {
  const text = el.dataset.countupText ?? el.textContent ?? ''
  el.dataset.countupText = text
  const m = text.match(/(\d[\d,.]*)/)
  if (!m || m.index === undefined) return
  const raw = m[1]
  const sep = raw.includes(',') ? ',' : raw.includes('.') && /\.\d{3}/.test(raw) ? '.' : ''
  const target = Number(sep ? raw.split(sep).join('') : raw)
  if (!Number.isFinite(target) || target === 0) return
  const before = text.slice(0, m.index)
  const after = text.slice(m.index + raw.length)
  const fmt = (n: number) => {
    const s = String(Math.round(n))
    return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s
  }
  const start = performance.now()
  const dur = 1200
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / dur)
    const eased = 1 - Math.pow(1 - p, 3)
    el.textContent = before + fmt(target * eased) + after
    if (p < 1) requestAnimationFrame(step)
    else el.textContent = text
  }
  requestAnimationFrame(step)
}

export default function SiteMotion() {
  const bar = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  // Scroll progress
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const h = document.documentElement.scrollHeight - window.innerHeight
      const p = h > 0 ? Math.min(1, window.scrollY / h) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Reveal + count-up, re-run on client-side navigation
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const vh = window.innerHeight
    const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.92
    const targets: HTMLElement[] = []
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section')).slice(1)
    for (const section of sections) {
      for (const child of Array.from(section.children) as HTMLElement[]) {
        if (child.classList.contains('absolute') || child.tagName === 'SCRIPT' || child.tagName === 'STYLE') continue
        const grids = Array.from(child.querySelectorAll<HTMLElement>(':scope > .grid, :scope > div > .grid'))
        const cards = grids.flatMap((g) => (Array.from(g.children) as HTMLElement[]).slice(0, 12))
        if (cards.length >= 2) {
          // animate the heading area and each card separately
          for (const c of Array.from(child.children) as HTMLElement[]) if (!grids.includes(c) && !grids.some((g) => c.contains(g))) targets.push(c)
          cards.forEach((c, i) => {
            c.style.transitionDelay = `${Math.min(i, 5) * 80}ms`
            targets.push(c)
          })
        } else {
          targets.push(child)
        }
      }
    }

    const reveal = targets.filter(below)
    reveal.forEach((el) => el.classList.add('sm-hide'))

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          if (el.classList.contains('sm-hide')) {
            el.classList.add('sm-show')
            el.classList.remove('sm-hide')
            window.setTimeout(() => {
              el.classList.remove('sm-show')
              el.style.transitionDelay = ''
            }, 1400)
          }
          if (el.dataset.countup !== undefined) animateCount(el)
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    reveal.forEach((el) => io.observe(el))
    document.querySelectorAll<HTMLElement>('[data-countup]').forEach((el) => io.observe(el))

    // Safety net: never leave content hidden (e.g. jump links, print, very fast scroll to the end)
    const reveallAll = () => {
      document.querySelectorAll<HTMLElement>('.sm-hide').forEach((el) => el.classList.remove('sm-hide'))
    }
    const onScrollEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) reveallAll()
    }
    window.addEventListener('scroll', onScrollEnd, { passive: true })
    window.addEventListener('hashchange', reveallAll)
    window.addEventListener('beforeprint', reveallAll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScrollEnd)
      window.removeEventListener('hashchange', reveallAll)
      window.removeEventListener('beforeprint', reveallAll)
      reveallAll()
    }
  }, [pathname])

  return (
    <>
      <style>{CSS}</style>
      <div ref={bar} className="sm-progress" aria-hidden />
    </>
  )
}
