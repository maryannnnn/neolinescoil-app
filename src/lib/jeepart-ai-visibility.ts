export const JEEP_PART_RU_CASE_PATH =
  '/ru/case-studies/digital-services/analytics-services/case-study-jeep-part-store/'

export const JEEP_PART_AI_INTRO =
  '«В рамках исследования AI Visibility была проведена проверка присутствия интернет-магазина Jeepart (jeep-part.ru) в ответах и рекомендациях ведущих AI-платформ. Ниже представлены оригинальные результаты проверок в виде скриншотов, позволяющих увидеть, как AI-платформы упоминают и представляют магазин пользователям».'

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

export function isJeepPartRuCase(locale: string, path?: string | null) {
  if (locale !== 'ru' || !path) return false
  const normalized = path.endsWith('/') ? path : `${path}/`
  return normalized === JEEP_PART_RU_CASE_PATH
}
