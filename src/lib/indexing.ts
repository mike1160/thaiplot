/**
 * Which locale versions of a page may be indexed by search engines and AI crawlers.
 *
 * Untranslated locale pages (English text under /sv/, /fr/ …) count as duplicate,
 * thin content and drag the whole site down. Rule:
 *  - only locales in INDEXED_LOCALES are ever indexed;
 *  - a page that takes its text from a messages namespace is indexed in a locale only
 *    when that namespace is actually translated there (computed from the JSON files,
 *    so a page becomes indexable automatically once someone translates it).
 * Non-indexed versions stay reachable for visitors (noindex, follow) and are left
 * out of hreflang and the sitemap.
 */
import en from '../../messages/en.json'
import nl from '../../messages/nl.json'
import de from '../../messages/de.json'
import th from '../../messages/th.json'
import sv from '../../messages/sv.json'
import da from '../../messages/da.json'
import fr from '../../messages/fr.json'
import ru from '../../messages/ru.json'
import zh from '../../messages/zh.json'
import ja from '../../messages/ja.json'

export const INDEXED_LOCALES = ['en', 'nl', 'de'] as const

type Json = string | number | boolean | null | Json[] | { [key: string]: Json }

const MESSAGES: Record<string, Record<string, Json>> = { en, nl, de, th, sv, da, fr, ru, zh, ja }

/** Share of long strings that may still equal English (brand names, URLs, quotes). */
const MAX_UNTRANSLATED_SHARE = 0.1
const MIN_LENGTH = 25

function collectStrings(
  value: Json | undefined,
  path = '',
  out: Map<string, string> = new Map()
): Map<string, string> {
  if (typeof value === 'string') out.set(path, value)
  else if (Array.isArray(value)) value.forEach((v, i) => collectStrings(v, `${path}[${i}]`, out))
  else if (value && typeof value === 'object')
    Object.entries(value).forEach(([k, v]) => collectStrings(v, `${path}.${k}`, out))
  return out
}

const cache = new Map<string, boolean>()

export function isNamespaceTranslated(locale: string, namespace: string): boolean {
  if (locale === 'en') return true
  const key = `${locale}:${namespace}`
  const hit = cache.get(key)
  if (hit !== undefined) return hit

  const source = collectStrings(MESSAGES.en?.[namespace])
  const target = collectStrings(MESSAGES[locale]?.[namespace])
  let long = 0
  let same = 0
  source.forEach((s, path) => {
    if (s.length <= MIN_LENGTH) return
    long++
    const t = target.get(path)
    if (t === undefined || t === s) same++
  })
  const ok = long === 0 ? Boolean(MESSAGES[locale]?.[namespace]) : same / long <= MAX_UNTRANSLATED_SHARE
  cache.set(key, ok)
  return ok
}

export function isLocaleIndexed(locale: string): boolean {
  return (INDEXED_LOCALES as readonly string[]).includes(locale)
}

/**
 * @param namespaces messages namespaces the page text comes from; pass `null` for a page
 *   whose main text is English-only (database listings, English content files): then only
 *   `en` is indexable.
 */
export function isIndexable(locale: string, namespaces: string[] | null = []): boolean {
  if (namespaces === null) return locale === 'en'
  return isLocaleIndexed(locale) && namespaces.every((ns) => isNamespaceTranslated(locale, ns))
}

export function indexableLocales(namespaces: string[] | null = []): string[] {
  return INDEXED_LOCALES.filter((l) => isIndexable(l, namespaces))
}

export function robotsFor(locale: string, namespaces: string[] | null = []) {
  const index = isIndexable(locale, namespaces)
  return {
    index,
    follow: true,
    googleBot: {
      index,
      follow: true,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  }
}
