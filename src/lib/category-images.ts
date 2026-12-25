const IMAGE_POOL = [
  '/media/categories/cat-seo.jpg',
  '/media/categories/cat-web.jpg',
  '/media/categories/cat-digital.jpg',
  '/media/categories/cat-content.jpg',
  '/media/categories/cat-anatomy.jpg',
  '/media/categories/cat-news.jpg',
  '/media/categories/cat-faq.jpg',
  '/media/categories/cat-manufacturing.jpg',
  '/media/categories/cat-ecommerce.jpg',
  '/media/categories/cat-services.jpg',
  '/media/categories/cat-ai.jpg',
  '/media/categories/cat-b2b.jpg',
  '/media/categories/cat-analytics.jpg',
  '/media/categories/cat-ppc.jpg',
  '/media/categories/cat-social.jpg',
  '/media/categories/cat-experts.jpg',
  '/media/categories/cat-finance.jpg',
  '/media/categories/cat-design.jpg',
  '/media/categories/cat-frontend.jpg',
  '/media/categories/cat-company.jpg',
  '/media/categories/cat-business.jpg',
  '/media/categories/cat-promotion.jpg',
  '/media/categories/cat-trends.jpg',
  '/media/categories/cat-press.jpg',
  '/media/categories/cat-guides.jpg',
  '/media/categories/cat-cms.jpg',
  '/media/categories/cat-reputation.jpg',
  '/media/categories/cat-cases.jpg',
  '/media/categories/cat-fullstack.jpg',
  '/media/categories/cat-organic.jpg',
  '/media/categories/cat-projects.jpg',
  '/media/categories/cat-writing.jpg',
  '/media/categories/cat-development.jpg',
  '/media/categories/cat-research.jpg',
] as const

const RULES: { test: RegExp; image: (typeof IMAGE_POOL)[number] }[] = [
  { test: /ai-visibility|ai-search|ai.?поиск|בינה|generative|answer-engine|\bgeo\b|\baeo\b/i, image: '/media/categories/cat-ai.jpg' },
  { test: /ai-in-marketing|artificial intelligence|искусственн/i, image: '/media/categories/cat-ai.jpg' },
  { test: /manufactur|proizvod|производ|ייצור|factory|industrial|металл|metal/i, image: '/media/categories/cat-manufacturing.jpg' },
  { test: /e-?commerce|kommer|магазин|электронн|חנות|shop/i, image: '/media/categories/cat-ecommerce.jpg' },
  { test: /b2b/i, image: '/media/categories/cat-b2b.jpg' },
  { test: /organic-seo/i, image: '/media/categories/cat-organic.jpg' },
  { test: /seo-and-marketing|seo and marketing|отчёт|report/i, image: '/media/categories/cat-research.jpg' },
  { test: /seo/i, image: '/media/categories/cat-seo.jpg' },
  { test: /full-stack|fullstack/i, image: '/media/categories/cat-fullstack.jpg' },
  { test: /frontend/i, image: '/media/categories/cat-frontend.jpg' },
  { test: /design|дизайн|עיצוב/i, image: '/media/categories/cat-design.jpg' },
  { test: /razrabot|web-?design|website|сайт|פיתוח|wordpress|разработ|development-en|^development$/i, image: '/media/categories/cat-web.jpg' },
  { test: /development/i, image: '/media/categories/cat-development.jpg' },
  { test: /content-writing|writing|копирайт/i, image: '/media/categories/cat-writing.jpg' },
  { test: /content-management|cms/i, image: '/media/categories/cat-cms.jpg' },
  { test: /content|kontent|контент|תוכן|стать/i, image: '/media/categories/cat-content.jpg' },
  { test: /anatom|skeleton|архитект|שלד|anatomy/i, image: '/media/categories/cat-anatomy.jpg' },
  { test: /press/i, image: '/media/categories/cat-press.jpg' },
  { test: /news|novost|новост|חדש/i, image: '/media/categories/cat-news.jpg' },
  { test: /faq|вопрос/i, image: '/media/categories/cat-faq.jpg' },
  { test: /research/i, image: '/media/categories/cat-research.jpg' },
  { test: /analytic|аналит|אנליט/i, image: '/media/categories/cat-analytics.jpg' },
  { test: /ppc|ads|реклам|פרסום|paid-advert/i, image: '/media/categories/cat-ppc.jpg' },
  { test: /social|соц|חברת/i, image: '/media/categories/cat-social.jpg' },
  { test: /expert|эксперт|מומח|author|автор/i, image: '/media/categories/cat-experts.jpg' },
  { test: /finance|финанс|כספ/i, image: '/media/categories/cat-finance.jpg' },
  { test: /company|компан|חברה/i, image: '/media/categories/cat-company.jpg' },
  { test: /business|бизнес|עסק/i, image: '/media/categories/cat-business.jpg' },
  { test: /promotion|продвиж|קידום/i, image: '/media/categories/cat-promotion.jpg' },
  { test: /trend|тренд|מגומ/i, image: '/media/categories/cat-trends.jpg' },
  { test: /instruction|how-to|guide|руковод|מדריך/i, image: '/media/categories/cat-guides.jpg' },
  { test: /reputation|authority|репутац/i, image: '/media/categories/cat-reputation.jpg' },
  { test: /case|кейс|проект/i, image: '/media/categories/cat-cases.jpg' },
  { test: /prestigious|project/i, image: '/media/categories/cat-projects.jpg' },
  { test: /digital|didzhital|маркетинг|שיווק|marketing/i, image: '/media/categories/cat-digital.jpg' },
  { test: /uslug|service|услуг|שירות/i, image: '/media/categories/cat-services.jpg' },
]

function decode(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function preferredCategoryImage(slug: string, name: string) {
  const haystack = `${decode(slug)} ${name}`
  return RULES.find((rule) => rule.test.test(haystack))?.image || ''
}

export function assignUniqueCategoryImages<T extends { slug: string; name: string; imageUrl?: string }>(categories: T[]) {
  const used = new Set<string>()
  return categories.map((category) => {
    const preferred = preferredCategoryImage(category.slug, category.name)
    const imageUrl =
      (preferred && !used.has(preferred) && preferred) ||
      IMAGE_POOL.find((image) => !used.has(image)) ||
      preferred ||
      IMAGE_POOL[0]
    used.add(imageUrl)
    return { ...category, imageUrl }
  })
}

export function categoryImageFor(slug: string, name: string, fallback = '') {
  return preferredCategoryImage(slug, name) || fallback || IMAGE_POOL[0]
}
