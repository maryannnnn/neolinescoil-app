export const JEEP_PART_CASE_PATHS = {
  ru: '/ru/case-studies/digital-services/analytics-services/case-study-jeep-part-store/',
  en: '/case-studies/digital-services/analytics-services/case-study-jeep-part-online-store/',
  he: '/he/case-studies/digital-services/case-study-jeep-part-store/',
} as const

export const JEEP_PART_RU_CASE_PATH = JEEP_PART_CASE_PATHS.ru

export const JEEP_PART_AI_COPY = {
  ru: {
    title: 'AI Visibility — результаты присутствия Jeepart в AI-платформах',
    intro:
      '«В рамках исследования AI Visibility была проведена проверка присутствия интернет-магазина Jeepart (jeep-part.ru) в ответах и рекомендациях ведущих AI-платформ. Ниже представлены оригинальные результаты проверок в виде скриншотов, позволяющих увидеть, как AI-платформы упоминают и представляют магазин пользователям».',
    note: '',
    captions: {
      chatgpt: 'Скриншоты проверки присутствия Jeepart в ответах ChatGPT.',
      gemini: 'Скриншоты проверки присутствия Jeepart в ответах Gemini.',
      claude: 'Скриншоты проверки присутствия Jeepart в ответах Claude.',
      perplexity: 'Скриншоты проверки присутствия Jeepart в ответах Perplexity.',
    },
  },
  en: {
    title: 'AI Visibility — Jeepart presence in AI platforms',
    intro:
      'This AI Visibility review checked how the Jeepart online store (jeep-part.ru) appears in answers and recommendations from leading AI platforms. The screenshots below are the original check results.',
    note:
      'This website is promoted in the RU market zone. The screenshots stay in the language of those Russian-market checks. The result matters as evidence of continuous work on the project: visibility in AI answers is built over time, not in a single scan.',
    captions: {
      chatgpt: 'Screenshots of the Jeepart presence check in ChatGPT answers.',
      gemini: 'Screenshots of the Jeepart presence check in Gemini answers.',
      claude: 'Screenshots of the Jeepart presence check in Claude answers.',
      perplexity: 'Screenshots of the Jeepart presence check in Perplexity answers.',
    },
  },
  he: {
    title: 'AI Visibility — נוכחות Jeepart בפלטפורמות AI',
    intro:
      'במסגרת בדיקת AI Visibility נבדקה נוכחות חנות האינטרנט Jeepart (jeep-part.ru) בתשובות ובהמלצות של פלטפורמות AI מובילות. למטה מוצגות תוצאות הבדיקה המקוריות בצילומי מסך.',
    note:
      'האתר הזה מקודם באזור RU. צילומי המסך נשארים בשפת הבדיקות של השוק הרוסי. התוצאה חשובה כעדות לעבודה רציפה על הפרויקט: נוכחות בתשובות AI נבנית לאורך זמן, ולא בסריקה אחת.',
    captions: {
      chatgpt: 'צילומי מסך של בדיקת הנוכחות של Jeepart בתשובות ChatGPT.',
      gemini: 'צילומי מסך של בדיקת הנוכחות של Jeepart בתשובות Gemini.',
      claude: 'צילומי מסך של בדיקת הנוכחות של Jeepart בתשובות Claude.',
      perplexity: 'צילומי מסך של בדיקת הנוכחות של Jeepart בתשובות Perplexity.',
    },
  },
} as const

export const JEEP_PART_AI_INTRO = JEEP_PART_AI_COPY.ru.intro

function albumUrls(platform: string, numbers: number[]) {
  return numbers.map((number) => `/media/ai-visibility/jeepart/${platform}/${String(number).padStart(2, '0')}.jpg`)
}

export const JEEP_PART_AI_ALBUMS = [
  {
    id: 'chatgpt',
    title: '01. ChatGPT',
    caption: 'Скриншоты проверки присутствия Jeepart в ответах ChatGPT.',
    urls: albumUrls('chatgpt', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
  },
  {
    id: 'gemini',
    title: '02. Gemini',
    caption: 'Скриншоты проверки присутствия Jeepart в ответах Gemini.',
    urls: albumUrls('gemini', [1, 2, 3, 4, 5, 6, 7, 8]),
  },
  {
    id: 'claude',
    title: '03. Claude',
    caption: 'Скриншоты проверки присутствия Jeepart в ответах Claude.',
    urls: albumUrls('claude', [1, 2, 3, 4, 5]),
  },
  {
    id: 'perplexity',
    title: '04. Perplexity',
    caption: 'Скриншоты проверки присутствия Jeepart в ответах Perplexity.',
    urls: albumUrls('perplexity', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
  },
] as const

export function jeepPartCaseLocale(locale: string, path?: string | null) {
  if (!path || (locale !== 'ru' && locale !== 'en' && locale !== 'he')) return null
  const normalized = path.endsWith('/') ? path : `${path}/`
  if (normalized === JEEP_PART_CASE_PATHS.ru && locale === 'ru') return 'ru' as const
  if ((normalized === JEEP_PART_CASE_PATHS.en || normalized === `/en${JEEP_PART_CASE_PATHS.en}`) && locale === 'en') {
    return 'en' as const
  }
  if (normalized === JEEP_PART_CASE_PATHS.he && locale === 'he') return 'he' as const
  return null
}

export function isJeepPartRuCase(locale: string, path?: string | null) {
  return jeepPartCaseLocale(locale, path) === 'ru'
}

export function isJeepPartCase(locale: string, path?: string | null) {
  return Boolean(jeepPartCaseLocale(locale, path))
}
