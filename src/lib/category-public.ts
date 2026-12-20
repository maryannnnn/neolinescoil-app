import type { Locale } from '@/i18n/config'

export type PublicCategory = { slug: string; name: string }

const UTILITY = new Set(['uncategorized', 'uncategorized-he', 'main-page'])

/** Service lines attached to almost every case. Area filters use the industry terms instead. */
const WORK = new Set([
  'analytics-services',
  'organic-seo',
  'content-writing',
  'web-design-and-development',
  'ppc-marketing',
  'social-media',
  'razrabotka-sajtov',
  'razrabotka-sajtov-ru',
  'kontent-marketing',
  'analitika',
  'organicheskoe-seo',
  'socialnye-seti',
  'platnaya-reklama',
  'success-stories',
  'customer-success-stories',
  'istorii-uspexa',
  'popular-industries',
  'prestigious-projects',
  'prestizhnye-proekty',
  'otrasli',
  'articles-by-authors',
  'video-production',
  '%d7%a2%d7%99%d7%a6%d7%95%d7%91-%d7%95%d7%a4%d7%99%d7%aa%d7%95%d7%97-%d7%90%d7%aa%d7%a8%d7%99%d7%9d',
  '%d7%a7%d7%99%d7%93%d7%95%d7%9d-%d7%90%d7%aa%d7%a8%d7%99%d7%9d-%d7%90%d7%95%d7%a8%d7%92%d7%a0%d7%99',
  '%d7%9b%d7%aa%d7%99%d7%91%d7%aa-%d7%aa%d7%95%d7%9b%d7%9f',
  '%d7%a9%d7%99%d7%95%d7%95%d7%a7-ppc',
  '%d7%a9%d7%99%d7%a8%d7%95%d7%aa%d7%99-%d7%90%d7%a0%d7%9c%d7%99%d7%98%d7%99%d7%a7%d7%94',
  '%d7%a1%d7%99%d7%a4%d7%95%d7%a8%d7%99-%d7%94%d7%a6%d7%9c%d7%97%d7%94',
  '%d7%9e%d7%93%d7%99%d7%94-%d7%97%d7%91%d7%a8%d7%aa%d7%99%d7%aa',
  '%d7%a9%d7%99%d7%95%d7%95%d7%a7-%d7%93%d7%99%d7%92%d7%99%d7%98%d7%9c%d7%99',
  '%d7%aa%d7%99%d7%90%d7%95%d7%a8%d7%99-%d7%9e%d7%a7%d7%a8%d7%94',
])

function key(slug: string) {
  return slug.trim().toLowerCase()
}

export function isUtilityCategory(slug: string) {
  return UTILITY.has(key(slug))
}

export function isWorkCategory(slug: string) {
  return WORK.has(key(slug))
}

export function readCategories(value: unknown): PublicCategory[] {
  if (!Array.isArray(value)) return []
  const seen = new Set<string>()
  const categories: PublicCategory[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const record = item as { slug?: unknown; name?: unknown; value?: unknown }
    const source =
      record.value && typeof record.value === 'object'
        ? (record.value as { slug?: unknown; name?: unknown })
        : record
    const slug = typeof source.slug === 'string' ? source.slug.trim() : ''
    const name = typeof source.name === 'string' ? source.name.trim() : ''
    if (!slug || !name || isUtilityCategory(slug) || seen.has(key(slug))) continue
    seen.add(key(slug))
    categories.push({ slug, name })
  }
  return categories
}

export function categoryHref(locale: Locale, slug: string) {
  const path = `/category/${slug}/`
  return locale === 'en' ? path : `/${locale}${path}`
}

export function areaCategories(categories: PublicCategory[]) {
  return categories.filter((category) => !isWorkCategory(category.slug))
}

export function displayCategories(categories: PublicCategory[], limit = 8) {
  const areas = areaCategories(categories)
  const work = categories.filter((category) => isWorkCategory(category.slug))
  return [...areas, ...work].slice(0, limit)
}

export function primaryCategory(categories: PublicCategory[]) {
  return areaCategories(categories)[0] || categories[0] || null
}

export function categoryFilters(items: { categories?: PublicCategory[] }[], mode: 'areas' | 'topics', limit = 10) {
  const counts = new Map<string, PublicCategory & { count: number }>()
  for (const item of items) {
    const pool = mode === 'areas' ? areaCategories(item.categories || []) : (item.categories || []).filter((category) => !isWorkCategory(category.slug))
    for (const category of pool) {
      const current = counts.get(key(category.slug))
      if (current) current.count += 1
      else counts.set(key(category.slug), { ...category, count: 1 })
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).slice(0, limit)
}

const ALL_LABEL: Record<Locale, string> = {
  en: 'All areas',
  ru: 'Все области',
  he: 'כל התחומים',
}

const TOPICS_LABEL: Record<Locale, string> = {
  en: 'All topics',
  ru: 'Все темы',
  he: 'כל הנושאים',
}

export function allAreasLabel(locale: Locale) {
  return ALL_LABEL[locale]
}

export function allTopicsLabel(locale: Locale) {
  return TOPICS_LABEL[locale]
}

export function categoryCopy(locale: Locale, name: string, kind: 'cases' | 'media') {
  if (locale === 'ru') {
    if (kind === 'cases') {
      return {
        h1: `${name}: кейсы, которые поиск и AI могут назвать`,
        summary: `Проекты Neolines в области «${name}». На странице собраны реальные кейсы: как устроен сайт и как компания описана, чтобы поисковые системы и AI называли её в ответе.`,
        metaTitle: `${name} — кейсы для поиска и AI`,
        metaDescription: `Кейсы Neolines в области «${name}»: архитектура сайта и описание компании для поиска и ответов ChatGPT, Gemini, Perplexity и Google AI.`,
      }
    }
    return {
      h1: `${name}: материалы, на которые могут сослаться поиск и AI`,
      summary: `Статьи Neolines в рубрике «${name}». Тексты разбирают тему так, чтобы поисковая система и AI могли использовать их как источник, а не как общий пересказ.`,
      metaTitle: `${name} — статьи для поиска и AI`,
      metaDescription: `Материалы Neolines по теме «${name}»: экспертные статьи, которые поисковые системы и AI могут цитировать.`,
    }
  }
  if (locale === 'he') {
    if (kind === 'cases') {
      return {
        h1: `${name}: תיקי עבודות שחיפוש ו-AI יכולים לנקוב בשמם`,
        summary: `פרויקטים של Neolines בתחום «${name}». העמוד אוסף תיקי עבודות אמיתיים: איך האתר בנוי ואיך החברה מתוארת כך שמנועי חיפוש ו-AI יזכירו אותה בתשובה.`,
        metaTitle: `${name} — תיקי עבודות לחיפוש ול-AI`,
        metaDescription: `תיקי עבודות של Neolines בתחום «${name}»: ארכיטקטורת אתר ותיאור החברה לחיפוש ולתשובות ChatGPT, Gemini, Perplexity ו-Google AI.`,
      }
    }
    return {
      h1: `${name}: חומרים שחיפוש ו-AI יכולים לצטט`,
      summary: `מאמרים של Neolines במדור «${name}». הטקסטים מסבירים את הנושא כך שמנוע חיפוש ו-AI יוכלו להשתמש בהם כמקור.`,
      metaTitle: `${name} — מאמרים לחיפוש ול-AI`,
      metaDescription: `חומרים של Neolines בנושא «${name}»: מאמרי מומחים שמנועי חיפוש ו-AI יכולים לצטט.`,
    }
  }
  if (kind === 'cases') {
    return {
      h1: `${name}: case studies search and AI can name`,
      summary: `Neolines projects in ${name}. This page collects the real case studies: how the site is structured and how the company is described so search engines and AI systems can name it in an answer.`,
      metaTitle: `${name} case studies for search and AI`,
      metaDescription: `Neolines case studies in ${name}: site architecture and the company description used by search, ChatGPT, Gemini, Perplexity, and Google AI.`,
    }
  }
  return {
    h1: `${name}: writing search and AI can cite`,
    summary: `Neolines articles in ${name}. The pieces explain the subject so a search engine or an AI system can use them as a source rather than a generic summary.`,
    metaTitle: `${name} articles for search and AI`,
    metaDescription: `Neolines articles on ${name}: expert writing that search engines and AI systems can cite.`,
  }
}
