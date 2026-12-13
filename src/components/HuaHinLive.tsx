'use client'

/**
 * HuaHinLive — live "right now in Hua Hin" strip for the homepage hero.
 * Weather + sea temperature + sunset countdown + 3-day outlook, and a
 * comparison with the visitor's home city (picked from the page language).
 * Data: Open-Meteo (free, no key, CORS enabled). Fails silently.
 * Shared file: identical copy in thaiplot and hua-hin-land.
 */

import { useEffect, useState } from 'react'

const TZ = 'Asia/Bangkok'
const HH = { lat: 12.5684, lon: 99.9577 }
const SEA = { lat: 12.57, lon: 100.05 }
const CACHE_MS = 15 * 60 * 1000

const CITY: Record<string, { name: string; lat: number; lon: number }> = {
  en: { name: 'London', lat: 51.5072, lon: -0.1276 },
  nl: { name: 'Amsterdam', lat: 52.3676, lon: 4.9041 },
  de: { name: 'Berlin', lat: 52.52, lon: 13.405 },
  sv: { name: 'Stockholm', lat: 59.3293, lon: 18.0686 },
  da: { name: 'København', lat: 55.6761, lon: 12.5683 },
  fr: { name: 'Paris', lat: 48.8566, lon: 2.3522 },
  ru: { name: 'Москва', lat: 55.7558, lon: 37.6173 },
  zh: { name: '上海', lat: 31.2304, lon: 121.4737 },
  ja: { name: '東京', lat: 35.6762, lon: 139.6503 },
}

type Txt = {
  live: string
  sea: string
  sunset: string
  sunrise: string
  inT: string
  h: string
  m: string
  next: string
  feels: string
  gulf: string
  wx: [string, string, string, string, string, string, string, string]
  cmp: (city: string, t: number, diff: number) => string
}

const T: Record<string, Txt> = {
  en: {
    live: 'Hua Hin · live', sea: 'Sea', sunset: 'Sunset', sunrise: 'Sunrise', inT: 'in', h: 'h', m: 'm',
    next: 'Next days', feels: 'feels like', gulf: 'Gulf of Thailand',
    wx: ['Clear', 'Partly cloudy', 'Overcast', 'Hazy', 'Drizzle', 'Rain', 'Showers', 'Thunderstorm'],
    cmp: (c, t, d) => (d > 0 ? `${c} now ${t}° · Hua Hin is ${d}° warmer` : `${c} now ${t}°`),
  },
  nl: {
    live: 'Hua Hin · live', sea: 'Zee', sunset: 'Zonsondergang', sunrise: 'Zonsopkomst', inT: 'over', h: 'u', m: 'm',
    next: 'Komende dagen', feels: 'voelt als', gulf: 'Golf van Thailand',
    wx: ['Helder', 'Licht bewolkt', 'Bewolkt', 'Nevelig', 'Motregen', 'Regen', 'Buien', 'Onweer'],
    cmp: (c, t, d) => (d > 0 ? `${c} nu ${t}° · Hua Hin is ${d}° warmer` : `${c} nu ${t}°`),
  },
  de: {
    live: 'Hua Hin · live', sea: 'Meer', sunset: 'Sonnenuntergang', sunrise: 'Sonnenaufgang', inT: 'in', h: 'h', m: 'm',
    next: 'Nächste Tage', feels: 'gefühlt', gulf: 'Golf von Thailand',
    wx: ['Klar', 'Leicht bewölkt', 'Bewölkt', 'Dunstig', 'Nieselregen', 'Regen', 'Schauer', 'Gewitter'],
    cmp: (c, t, d) => (d > 0 ? `${c} jetzt ${t}° · Hua Hin ist ${d}° wärmer` : `${c} jetzt ${t}°`),
  },
  sv: {
    live: 'Hua Hin · live', sea: 'Hav', sunset: 'Solnedgång', sunrise: 'Soluppgång', inT: 'om', h: 'h', m: 'm',
    next: 'Kommande dagar', feels: 'känns som', gulf: 'Thailandviken',
    wx: ['Klart', 'Halvklart', 'Mulet', 'Disigt', 'Duggregn', 'Regn', 'Skurar', 'Åska'],
    cmp: (c, t, d) => (d > 0 ? `${c} nu ${t}° · Hua Hin är ${d}° varmare` : `${c} nu ${t}°`),
  },
  da: {
    live: 'Hua Hin · live', sea: 'Hav', sunset: 'Solnedgang', sunrise: 'Solopgang', inT: 'om', h: 't', m: 'm',
    next: 'Kommende dage', feels: 'føles som', gulf: 'Thailandbugten',
    wx: ['Klart', 'Let skyet', 'Overskyet', 'Diset', 'Støvregn', 'Regn', 'Byger', 'Torden'],
    cmp: (c, t, d) => (d > 0 ? `${c} nu ${t}° · Hua Hin er ${d}° varmere` : `${c} nu ${t}°`),
  },
  th: {
    live: 'หัวหิน · สด', sea: 'ทะเล', sunset: 'พระอาทิตย์ตก', sunrise: 'พระอาทิตย์ขึ้น', inT: 'อีก', h: ' ชม.', m: ' นาที',
    next: 'วันถัดไป', feels: 'รู้สึกเหมือน', gulf: 'อ่าวไทย',
    wx: ['ท้องฟ้าแจ่มใส', 'มีเมฆบางส่วน', 'เมฆมาก', 'หมอกควัน', 'ฝนปรอย', 'ฝนตก', 'ฝนเป็นช่วงๆ', 'พายุฝนฟ้าคะนอง'],
    cmp: (c, t) => `${c} ${t}°`,
  },
}

type Data = {
  now: { t: number; feels: number; code: number; day: boolean; wind: number }
  days: { date: string; code: number; max: number; min: number; sunrise: string; sunset: string }[]
  sea: number | null
  city: { name: string; t: number; code: number } | null
}

function wxIndex(code: number) {
  if (code === 0) return 0
  if (code <= 2) return 1
  if (code === 3) return 2
  if (code === 45 || code === 48) return 3
  if (code >= 51 && code <= 57) return 4
  if (code >= 61 && code <= 67) return 5
  if (code >= 80 && code <= 86) return 6
  if (code >= 95) return 7
  return 2
}

function wxIcon(code: number, day = true) {
  const i = wxIndex(code)
  if (i === 0) return day ? '☀️' : '🌙'
  if (i === 1) return day ? '⛅' : '☁️'
  return ['☀️', '⛅', '☁️', '🌫️', '🌦️', '🌧️', '🌦️', '⛈️'][i]
}

/** Open-Meteo local times are "YYYY-MM-DDTHH:mm" in Bangkok time (UTC+7, no DST). */
const bkk = (s: string) => Date.parse(`${s.length === 10 ? `${s}T12:00` : s}:00+07:00`)

async function load(locale: string): Promise<Data> {
  const key = `hhlive:v1:${locale}`
  try {
    const raw = sessionStorage.getItem(key)
    if (raw) {
      const c = JSON.parse(raw)
      if (Date.now() - c.at < CACHE_MS) return c.data as Data
    }
  } catch {}

  const city = CITY[locale]
  const lats = [HH.lat, ...(city ? [city.lat] : [])].join(',')
  const lons = [HH.lon, ...(city ? [city.lon] : [])].join(',')
  const fUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
    '&current=temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=4'
  const mUrl =
    `https://marine-api.open-meteo.com/v1/marine?latitude=${SEA.lat}&longitude=${SEA.lon}` +
    `&current=sea_surface_temperature&timezone=${encodeURIComponent(TZ)}`

  const [fRes, mRes] = await Promise.all([
    fetch(fUrl).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    fetch(mUrl).then((r) => (r.ok ? r.json() : null)).catch(() => null),
  ])
  const arr = Array.isArray(fRes) ? fRes : [fRes]
  const hh = arr[0]
  const d = hh.daily
  const data: Data = {
    now: {
      t: hh.current.temperature_2m,
      feels: hh.current.apparent_temperature,
      code: hh.current.weather_code,
      day: hh.current.is_day === 1,
      wind: hh.current.wind_speed_10m,
    },
    days: d.time.map((date: string, i: number) => ({
      date,
      code: d.weather_code[i],
      max: d.temperature_2m_max[i],
      min: d.temperature_2m_min[i],
      sunrise: d.sunrise[i],
      sunset: d.sunset[i],
    })),
    sea: mRes?.current?.sea_surface_temperature ?? null,
    city:
      city && arr[1]
        ? { name: city.name, t: arr[1].current.temperature_2m, code: arr[1].current.weather_code }
        : null,
  }
  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }))
  } catch {}
  return data
}

const CSS = `
.hhl-live-dot{position:relative;display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80}
.hhl-live-dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:#4ade80;animation:hhl-ping 1.8s cubic-bezier(0,0,.2,1) infinite}
@keyframes hhl-ping{75%,100%{transform:scale(2.6);opacity:0}}
.hhl-skel{background:linear-gradient(90deg,rgba(255,255,255,.08),rgba(255,255,255,.22),rgba(255,255,255,.08));background-size:200% 100%;animation:hhl-sk 1.4s linear infinite;border-radius:6px}
@keyframes hhl-sk{from{background-position:200% 0}to{background-position:-200% 0}}
.hhl-cell{transition:transform .3s ease,background .3s ease}
.hhl-cell:hover{transform:translateY(-2px);background:rgba(255,255,255,.08)}
@media (prefers-reduced-motion: reduce){.hhl-live-dot::after,.hhl-skel{animation:none}}
`

export default function HuaHinLive({
  locale,
  variant = 'panel',
  className = '',
}: {
  locale: string
  variant?: 'panel' | 'inline'
  className?: string
}) {
  const tx = T[locale] ?? T.en
  const intlLocale = locale === 'zh' ? 'zh-CN' : locale
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    let alive = true
    load(locale)
      .then((d) => alive && setData(d))
      .catch(() => alive && setFailed(true))
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => {
      alive = false
      window.clearInterval(id)
    }
  }, [locale])

  if (failed) return null

  const fmtTime = (ms: number) =>
    new Intl.DateTimeFormat(intlLocale, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TZ }).format(ms)
  const fmtDay = (date: string) =>
    new Intl.DateTimeFormat(intlLocale, { weekday: 'short', timeZone: TZ }).format(bkk(date))
  const fmtDur = (ms: number) => {
    const mins = Math.max(0, Math.round(ms / 60000))
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return h > 0 ? `${h}${tx.h} ${m}${tx.m}` : `${m}${tx.m}`
  }

  // Next sun event: today's sunset, else tomorrow's sunrise, etc.
  let sun: { label: string; at: number; icon: string } | null = null
  if (data && now) {
    const events = data.days.flatMap((d) => [
      { label: tx.sunrise, at: bkk(d.sunrise), icon: '🌄' },
      { label: tx.sunset, at: bkk(d.sunset), icon: '🌅' },
    ])
    sun = events.find((e) => e.at > now) ?? null
  }

  const shell =
    variant === 'panel'
      ? 'rounded-2xl border border-white/25 bg-[rgba(12,20,36,0.42)] backdrop-blur-md shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] p-4 md:p-5'
      : 'border-t border-white/20 pt-5 mt-6'

  const cell = 'hhl-cell rounded-xl px-3 py-2.5 bg-white/[0.06] border border-white/10'
  const lbl = 'text-[10px] uppercase tracking-[0.18em] text-white/65 font-semibold'
  const skel = (w: string) => <span className={`hhl-skel inline-block h-6 ${w}`} />

  return (
    <div className={`${shell} text-white text-left ${className}`} aria-live="polite">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#E8C56A]">
          <span className="hhl-live-dot" aria-hidden />
          {tx.live}
          {now && <span className="text-white/85 tracking-normal tabular-nums">· {fmtTime(now)}</span>}
        </p>
        {data?.city && (
          <p className="text-xs text-white/80">
            {wxIcon(data.city.code)} {tx.cmp(data.city.name, Math.round(data.city.t), Math.round(data.now.t - data.city.t))}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className={cell}>
          <p className={lbl}>{data ? tx.wx[wxIndex(data.now.code)] : ' '}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums leading-none">
            {data ? (
              <>
                <span aria-hidden className="mr-1.5">{wxIcon(data.now.code, data.now.day)}</span>
                {Math.round(data.now.t)}°
              </>
            ) : (
              skel('w-20')
            )}
          </p>
          <p className="mt-1 text-[11px] text-white/70">
            {data ? `${tx.feels} ${Math.round(data.now.feels)}° · ${Math.round(data.now.wind)} km/h` : ' '}
          </p>
        </div>

        <div className={cell}>
          <p className={lbl}>🌊 {tx.sea}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums leading-none">
            {data ? (data.sea != null ? `${data.sea.toLocaleString(intlLocale, { maximumFractionDigits: 1 })}°` : '—') : skel('w-16')}
          </p>
          <p className="mt-1 text-[11px] text-white/70">{tx.gulf}</p>
        </div>

        <div className={cell}>
          <p className={lbl}>{sun ? `${sun.icon} ${sun.label}` : ' '}</p>
          <p className="mt-1 text-2xl font-bold tabular-nums leading-none">
            {sun ? fmtTime(sun.at) : skel('w-16')}
          </p>
          <p className="mt-1 text-[11px] text-white/70">{sun && now ? `${tx.inT} ${fmtDur(sun.at - now)}` : ' '}</p>
        </div>

        <div className={cell}>
          <p className={lbl}>{tx.next}</p>
          {data ? (
            <ul className="mt-1.5 flex justify-between gap-1 text-[11px] tabular-nums">
              {data.days.slice(1, 4).map((d) => (
                <li key={d.date} className="text-center leading-tight">
                  <span className="block text-white/70 capitalize">{fmtDay(d.date)}</span>
                  <span className="block text-base" aria-hidden>{wxIcon(d.code)}</span>
                  <span className="block font-semibold">{Math.round(d.max)}°</span>
                </li>
              ))}
            </ul>
          ) : (
            <span className="mt-2 block">{skel('w-full')}</span>
          )}
        </div>
      </div>
    </div>
  )
}
