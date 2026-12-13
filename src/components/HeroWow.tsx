'use client'

/**
 * HeroWow — cinematic hero layer.
 *  - HeroSky: tints the hero to the real time of day in Hua Hin (dawn, day,
 *    golden hour, dusk, night with stars), a drifting sun/moon glow, and
 *    mouse + scroll parallax on the element marked [data-parallax].
 *  - SplitWords: headline words blur in one by one (pure CSS, SSR-safe).
 *  - ScrollCue: animated "scroll" chevron.
 * Respects prefers-reduced-motion. Shared file: identical copy in thaiplot
 * and hua-hin-land.
 */

import { useEffect, useRef, useState } from 'react'

const CSS = `
.hw-word{display:inline-block;opacity:0;filter:blur(10px);transform:translateY(.35em);animation:hw-in .9s cubic-bezier(.2,.7,.2,1) forwards}
@keyframes hw-in{to{opacity:1;filter:blur(0);transform:none}}
.hw-sky{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 1.6s ease}
.hw-sky.on{opacity:1}
.hw-orb{position:absolute;top:6%;right:8%;width:42vmin;height:42vmin;border-radius:50%;filter:blur(28px);mix-blend-mode:screen;animation:hw-orb 16s ease-in-out infinite alternate}
@keyframes hw-orb{from{transform:translate(0,0) scale(1)}to{transform:translate(-5vmin,4vmin) scale(1.15)}}
.hw-star{position:absolute;border-radius:50%;background:#fff;animation:hw-tw 3.2s ease-in-out infinite}
@keyframes hw-tw{0%,100%{opacity:.15}50%{opacity:.95}}
.hw-kenburns{animation:hw-kb 32s ease-in-out infinite alternate;transform-origin:60% 40%}
@keyframes hw-kb{from{transform:scale(1)}to{transform:scale(1.09)}}
.hw-shine{position:relative;overflow:hidden;isolation:isolate}
.hw-shine::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.5) 50%,transparent 70%);transform:translateX(-130%);animation:hw-sh 5s ease-in-out 1.8s infinite}
@keyframes hw-sh{0%{transform:translateX(-130%)}30%,100%{transform:translateX(130%)}}
.hw-cue{animation:hw-cue 2.2s ease-in-out infinite}
@keyframes hw-cue{0%,100%{transform:translateY(0);opacity:.6}50%{transform:translateY(8px);opacity:1}}
.hw-phase{opacity:0;animation:hw-in .9s ease 1.2s forwards}
@media (prefers-reduced-motion: reduce){
  .hw-word,.hw-phase{opacity:1;filter:none;transform:none;animation:none}
  .hw-orb,.hw-star,.hw-kenburns,.hw-shine::after,.hw-cue{animation:none}
}
`

type Phase = 'dawn' | 'day' | 'golden' | 'dusk' | 'night'

const PHASES: Record<Phase, { tint: string; orb: string; stars: boolean }> = {
  dawn: {
    tint: 'linear-gradient(180deg, rgba(255,150,130,0.28) 0%, rgba(255,190,150,0.12) 45%, transparent 75%)',
    orb: 'radial-gradient(circle, rgba(255,190,150,0.75), rgba(255,140,120,0) 70%)',
    stars: false,
  },
  day: {
    tint: 'linear-gradient(180deg, rgba(120,190,255,0.12) 0%, transparent 50%)',
    orb: 'radial-gradient(circle, rgba(255,245,210,0.55), rgba(255,230,160,0) 70%)',
    stars: false,
  },
  golden: {
    tint: 'linear-gradient(180deg, rgba(255,170,60,0.30) 0%, rgba(255,140,40,0.14) 50%, rgba(120,40,20,0.10) 100%)',
    orb: 'radial-gradient(circle, rgba(255,190,90,0.85), rgba(255,140,40,0) 70%)',
    stars: false,
  },
  dusk: {
    tint: 'linear-gradient(180deg, rgba(90,50,140,0.40) 0%, rgba(230,110,90,0.18) 55%, rgba(20,20,60,0.25) 100%)',
    orb: 'radial-gradient(circle, rgba(255,130,110,0.6), rgba(150,60,140,0) 70%)',
    stars: true,
  },
  night: {
    tint: 'linear-gradient(180deg, rgba(8,16,48,0.62) 0%, rgba(10,20,60,0.45) 60%, rgba(5,10,30,0.55) 100%)',
    orb: 'radial-gradient(circle, rgba(220,230,255,0.45), rgba(160,180,255,0) 65%)',
    stars: true,
  },
}

const PHASE_LABEL: Record<string, Record<Phase, string>> = {
  en: { dawn: 'Sunrise in Hua Hin', day: 'Daytime in Hua Hin', golden: 'Golden hour in Hua Hin', dusk: 'Dusk in Hua Hin', night: 'Night in Hua Hin' },
  nl: { dawn: 'Zonsopkomst in Hua Hin', day: 'Overdag in Hua Hin', golden: 'Gouden uur in Hua Hin', dusk: 'Schemering in Hua Hin', night: 'Nacht in Hua Hin' },
  de: { dawn: 'Sonnenaufgang in Hua Hin', day: 'Tag in Hua Hin', golden: 'Goldene Stunde in Hua Hin', dusk: 'Dämmerung in Hua Hin', night: 'Nacht in Hua Hin' },
  sv: { dawn: 'Soluppgång i Hua Hin', day: 'Dagtid i Hua Hin', golden: 'Gyllene timmen i Hua Hin', dusk: 'Skymning i Hua Hin', night: 'Natt i Hua Hin' },
  da: { dawn: 'Solopgang i Hua Hin', day: 'Dagtimer i Hua Hin', golden: 'Den gyldne time i Hua Hin', dusk: 'Tusmørke i Hua Hin', night: 'Nat i Hua Hin' },
  th: { dawn: 'รุ่งอรุณที่หัวหิน', day: 'กลางวันที่หัวหิน', golden: 'แสงสีทองที่หัวหิน', dusk: 'พลบค่ำที่หัวหิน', night: 'ค่ำคืนที่หัวหิน' },
}

/** Hua Hin sunrise ≈ 06:00–06:40 and sunset ≈ 17:50–18:45 all year (UTC+7, no DST). */
function phaseNow(): Phase {
  const parts = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Bangkok' }).formatToParts(new Date())
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 12) % 24
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const t = h + m / 60
  if (t >= 5.5 && t < 7.25) return 'dawn'
  if (t >= 7.25 && t < 16.5) return 'day'
  if (t >= 16.5 && t < 18.4) return 'golden'
  if (t >= 18.4 && t < 19.4) return 'dusk'
  return 'night'
}

function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function HeroSky({ locale, showLabel = true }: { locale: string; showLabel?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase | null>(null)
  const [stars, setStars] = useState<{ x: number; y: number; s: number; d: number }[]>([])

  useEffect(() => {
    setPhase(phaseNow())
    const id = window.setInterval(() => setPhase(phaseNow()), 5 * 60_000)
    setStars(
      Array.from({ length: 46 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 55,
        s: Math.random() < 0.15 ? 3 : Math.random() < 0.5 ? 2 : 1.4,
        d: Math.random() * 3,
      })),
    )
    return () => window.clearInterval(id)
  }, [])

  // Mouse + scroll parallax on [data-parallax] inside the same section.
  useEffect(() => {
    if (reducedMotion()) return
    const section = ref.current?.closest('section')
    const target = section?.querySelector<HTMLElement>('[data-parallax]')
    if (!section || !target) return
    const fine = window.matchMedia('(pointer: fine)').matches
    let mx = 0
    let my = 0
    let raf = 0
    target.style.scale = '1.07'
    const apply = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      if (rect.bottom < 0) return
      const sy = Math.max(0, -rect.top) * 0.22
      target.style.translate = `${mx}px ${my + sy}px`
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect()
      mx = ((e.clientX - r.left) / r.width - 0.5) * -22
      my = ((e.clientY - r.top) / r.height - 0.5) * -14
      queue()
    }
    window.addEventListener('scroll', queue, { passive: true })
    if (fine) section.addEventListener('pointermove', onMove)
    apply()
    return () => {
      window.removeEventListener('scroll', queue)
      section.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
      target.style.translate = ''
      target.style.scale = ''
    }
  }, [])

  const cfg = phase ? PHASES[phase] : null
  const labels = PHASE_LABEL[locale] ?? PHASE_LABEL.en

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div ref={ref} className={`hw-sky ${cfg ? 'on' : ''}`} style={{ background: cfg?.tint }} aria-hidden>
        {cfg && <div className="hw-orb" style={{ background: cfg.orb }} />}
        {cfg?.stars &&
          stars.map((s, i) => (
            <span
              key={i}
              className="hw-star"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }}
            />
          ))}
      </div>
      {showLabel && phase && (
        <p className="hw-phase pointer-events-none absolute right-4 top-24 md:right-8 md:top-28 z-10 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
          {phase === 'night' || phase === 'dusk' ? '✨' : phase === 'golden' ? '🌇' : phase === 'dawn' ? '🌄' : '☀️'} {labels[phase]}
        </p>
      )}
    </>
  )
}

export function SplitWords({ text, delay = 0.15, step = 0.07 }: { text: string; delay?: number; step?: number }) {
  const words = text.split(/\s+/).filter(Boolean)
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="hw-word" style={{ animationDelay: `${(delay + i * step).toFixed(2)}s` }}>
            {w}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}

export function ScrollCue({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none flex justify-center ${className}`} aria-hidden>
      <svg className="hw-cue h-7 w-7 text-white/80 drop-shadow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  )
}
