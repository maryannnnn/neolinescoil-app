/** Live WordPress mega menu (EN / RU / HE) from neolines.co.il — frontend-only until Payload is wired. */
import type { Locale } from '@/i18n/config'

export type NavLink = {
  label: string
  href?: string
  children?: NavLink[]
}

export type NavColumn = {
  heading: NavLink
  items: NavLink[]
}

export type TopNavItem = {
  id: string
  label: string
  href?: string
  columns?: NavColumn[]
  groups?: { heading: string; items: NavLink[] }[]
}

const L = (label: string, href?: string, children?: NavLink[]): NavLink => ({
  label,
  href,
  children,
})

function aiVisibility(prefix: '' | '/ru' | '/he', labels: { menu: string; hub: string; aeo: string; geo: string; search: string; research: string }): TopNavItem {
  const root = `${prefix}/ai-visibility/`
  return {
    id: 'ai-visibility',
    label: labels.menu,
    columns: [
      {
        heading: L(labels.hub, root),
        items: [
          L(labels.aeo, `${root}answer-engine-optimization/`),
          L(labels.geo, `${root}generative-engine-optimization/`),
          L(labels.search, `${root}ai-search-optimization/`),
          L(labels.research, `${root}research-and-strategy/`),
        ],
      },
    ],
  }
}

const en: TopNavItem[] = [
  aiVisibility('', {
    menu: 'AI Visibility',
    hub: 'AI Visibility',
    aeo: 'Answer Engine Optimization (AEO)',
    geo: 'Generative Engine Optimization (GEO)',
    search: 'AI Search Optimization',
    research: 'AI Visibility Research & Strategy',
  }),
  {
    id: "services",
    label: "Services",
    columns: [
      {
        heading: L("SEO Services", "/services/search-engine-optimization-seo/seo-services/"),
        items: [
          L("Seo Strategy Development", "/services/search-engine-optimization-seo/seo-strategy-development/"),
          L("Technical SEO", "/services/search-engine-optimization-seo/technical-seo/"),
          L("On-Page SEO", "/services/search-engine-optimization-seo/on-page-seo/"),
          L("Off-Page SEO", "/services/search-engine-optimization-seo/off-page-seo/"),
          L("Local SEO", "/services/search-engine-optimization-seo/local-seo/"),
          L("Link Building", "/services/search-engine-optimization-seo/link-building/"),
          L("WordPress SEO", "/services/search-engine-optimization-seo/wordpress-seo/"),
          L("Enterprise SEO", "/services/search-engine-optimization-seo/enterprise-seo/"),
          L("SEO Consulting", "/services/search-engine-optimization-seo/seo-consulting/")
        ],
      },
      {
        heading: L("Analytics Services", "/services/analytics-services/analytics-services/"),
        items: [
          L("Keyword Research", "/services/analytics-services/keyword-research/"),
          L("Semantic Core Creation", "/services/analytics-services/semantic-core-creation/"),
          L("Keyword Mapping", "/services/analytics-services/keyword-mapping/"),
          L("Competitor Analysis", "/services/analytics-services/competitor-analysis/"),
          L("SEO Audits", "/services/analytics-services/seo-audit/"),
          L("Conversion Rate Optimization", "/services/analytics-services/conversion-rate-optimization/")
        ],
      },
      {
        heading: L("PPC Management Services", "/services/pay-per-click-marketing-ppc/ppc-management-services/"),
        items: [
          L("Ads Strategy Development", "/services/pay-per-click-marketing-ppc/ads-strategy-development/"),
          L("Google Ads", "/services/pay-per-click-marketing-ppc/google-ads/"),
          L("Bing Ads:", "/services/pay-per-click-marketing-ppc/bing-ads/"),
          L("Facebook Ads", "/services/pay-per-click-marketing-ppc/facebook-ads/"),
          L("Instagram Ads", "/services/pay-per-click-marketing-ppc/instagram-ads/"),
          L("LinkedIn Ads", "/services/pay-per-click-marketing-ppc/linkedin-ads/"),
          L("YouTube Ads", "/services/pay-per-click-marketing-ppc/youtube-ads/"),
          L("Amazon PPC", "/services/pay-per-click-marketing-ppc/amazon-ppc/"),
          L("Enterprise PPC", "/services/pay-per-click-marketing-ppc/enterprise-ppc/"),
          L("Google Merchant Center", "/services/pay-per-click-marketing-ppc/google-merchant-center/")
        ],
      },
      {
        heading: L("Content Marketing Services", "/services/content-marketing/content-marketing-services/"),
        items: [
          L("Content Strategy Development", "/services/content-marketing/content-strategy-development/"),
          L("SEO Content Writing", "/services/content-marketing/seo-content-writing/"),
          L("Blog Management", "/services/content-marketing/blog-management/"),
          L("Email Marketing", "/services/content-marketing/email-marketing/"),
          L("Branding Services", "/services/content-marketing/branding-services/")
        ],
      },
      {
        heading: L("Web Design and Development", "/services/web-design-development/web-design-and-development/"),
        items: [
          L("Web Design", "/services/web-design-development/web-design/"),
          L("Web Development", "/services/web-design-development/web-development/"),
          L("Mobile App Development", "/services/web-design-development/mobile-app-development/"),
          L("eCommerce Development", "/services/web-design-development/ecommerce-development/"),
          L("Website Maintenance", "/services/web-design-development/website-maintenance/")
        ],
      },
      {
        heading: L("eCommerce Marketing Servises", "/services/ecommerce-marketing/ecommerce-marketing-servises/"),
        items: [
          L("eCommerce Marketing Plan", "/services/ecommerce-marketing/ecommerce-marketing-plan/"),
          L("eCommerce SEO", "/services/ecommerce-marketing/ecommerce-seo/"),
          L("eCommerce PPC", "/services/ecommerce-marketing/ecommerce-ppc/"),
          L("eCommerce Social Media Ads", "/services/ecommerce-marketing/ecommerce-social-media-ads/"),
          L("Marketplaces for Business", "/services/ecommerce-marketing/marketplaces-business/"),
          L("eCommerce WooCommerce", "/services/ecommerce-marketing/ecommerce-woocommerce/"),
          L("Shopify SEO", "/services/ecommerce-marketing/shopify-seo/")
        ],
      },
      {
        heading: L("Social Media Management", "/services/social-media-marketing/social-media-marketing/"),
        items: [
          L("Social Media Strategy Development", "/services/social-media-marketing/social-media-strategy/"),
          L("Social Media Advertising", "/services/social-media-marketing/social-media-advertising/"),
          L("Social Media Content Writing", "/services/social-media-marketing/social-media-content-writing/"),
          L("Enterprise Social Media", "/services/enterprise-services/enterprise-social-media/")
        ],
      },
      {
        heading: L("Enterprise Services", "/services/enterprise-services/"),
        items: [
          L("Comprehensive Solutions", "/services/enterprise-services/comprehensive-solutions-seo/"),
          L("Enterprise SEO", "/services/search-engine-optimization-seo/enterprise-seo/"),
          L("Enterprise PPC", "/services/pay-per-click-marketing-ppc/enterprise-ppc/"),
          L("Enterprise Social Media", "/services/enterprise-services/enterprise-social-media/")
        ],
      },
    ],
  },
  {
    id: "cases",
    label: "Case Studies",
    columns: [
      {
        heading: L("Case Studies", "/case-studies/"),
        items: [
          L("Analytics Services", "/category/case-studies/digital-services/analytics-services/"),
          L("Organic SEO", "/category/case-studies/digital-services/organic-seo/"),
          L("PPC Marketing", "/category/case-studies/digital-services/ppc-marketing/"),
          L("Social Media", "/category/case-studies/digital-services/social-media/"),
          L("Web Design and Development", "/category/case-studies/digital-services/web-design-and-development/")
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About us",
    columns: [
      {
        heading: L("About", "/company/about/"),
        items: [
          L("Values", "/company/values/"),
          L("Story", "/company/story/"),
          L("Clients", "/company/clients/"),
          L("Team", "/company/team/")
        ],
      },
      {
        heading: L("Testimonials", "/company/testimonials/"),
        items: [
          L("Awards", "/company/awards/"),
          L("Certificates", "/company/certificates/"),
          L("Careers", "/company/careers/")
        ],
      },
      {
        heading: L("Pricing Guide"),
        items: [
          L("SEO Pricing", "/pricing-guide/seo-pricing/"),
          L("PPC Pricing", "/pricing-guide/ppc-pricing/"),
          L("Content Marketing Pricing", "/pricing-guide/content-marketing-pricing/"),
          L("Web Dev Pricing", "/pricing-guide/web-dev-pricing/"),
          L("eCommerce Marketing Pricing", "/pricing-guide/ecommerce-marketing-pricing/"),
          L("Social Marketing Pricing", "/pricing-guide/social-marketing-pricing/")
        ],
      },
    ],
  },
  {
    id: "media",
    label: "Media",
    columns: [
      {
        heading: L("Media", "/media/"),
        items: [

        ],
      },
      {
        heading: L("News", "/category/media/news/"),
        items: [
          L("Press releases", "/category/media/news/press-releases/"),
          L("Company news", "/category/media/news/company-news/"),
          L("Technological updates", "/category/media/news/technological-updates/")
        ],
      },
      {
        heading: L("Analytics", "/category/media/analytics-en-media/"),
        items: [
          L("Research and Analytics", "/category/media/analytics-en-media/research-and-analytics/"),
          L("Trends", "/category/media/analytics-en-media/trends/"),
          L("SEO and Marketing Reports", "/category/media/analytics-en-media/seo-and-marketing-reports/")
        ],
      },
      {
        heading: L("Experts", "/category/media/experts/"),
        items: [
          L("Articles by authors", "/category/media/experts/articles-by-authors/"),
          L("FAQ", "/category/media/experts/faq-en/")
        ],
      },
      {
        heading: L("Cases", "/category/media/cases/"),
        items: [
          L("Customer Success Stories", "/category/media/cases/customer-success-stories/"),
          L("Cases from the world: trends and innovations", "/category/media/cases/cases-from-the-world-trends-and-innovations/")
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact-us/",
  },
]

const ru: TopNavItem[] = [
  aiVisibility('/ru', {
    menu: 'AI Visibility',
    hub: 'AI Visibility',
    aeo: 'Answer Engine Optimization (AEO)',
    geo: 'Generative Engine Optimization (GEO)',
    search: 'AI Search Optimization',
    research: 'AI Visibility Research & Strategy',
  }),
  {
    id: "services",
    label: "Услуги",
    columns: [
      {
        heading: L("SEO-услуги", "/ru/services/search-engine-optimization-seo/ru-seo-services/"),
        items: [

        ],
      },
      {
        heading: L("Аналитические услуги", "/ru/services/analytics-services/ru-analytics-services/"),
        items: [

        ],
      },
      {
        heading: L("Услуги управления PPC", "/ru/services/pay-per-click-marketing-ppc/ru-ppc-management-services/"),
        items: [

        ],
      },
      {
        heading: L("Услуги контент-маркетинга", "/ru/services/content-marketing/ru-content-marketing-services/"),
        items: [

        ],
      },
      {
        heading: L("Веб-дизайн и разработка", "/ru/services/web-design-development/ru-web-design-and-development/"),
        items: [

        ],
      },
      {
        heading: L("Маркетинговые услуги в электронной коммерции", "/ru/services/ecommerce-marketing/ru-ecommerce-marketing-servises/"),
        items: [

        ],
      },
      {
        heading: L("Управление социальными сетями", "/ru/services/social-media-marketing/ru-social-media-marketing/"),
        items: [

        ],
      },
      {
        heading: L("Корпоративные услуги", "/ru/services/enterprise-services-ru/"),
        items: [
          L("Комплексные решения", "/ru/services/enterprise-services/comprehensive-solutions-ru-seo/")
        ],
      },
    ],
  },
  {
    id: "cases",
    label: "Кейсы",
    columns: [
      {
        heading: L("Кейсы", "/ru/case-studies/"),
        items: [
          L("Аналитика", "/ru/category/case-studies/digital-services/analytics-services/"),
          L("Органическое SEO", "/ru/category/case-studies/digital-services/organic-seo/"),
          L("Веб-дизайн и разработка", "/ru/category/case-studies/digital-services/web-design-and-development/")
        ],
      },
    ],
  },
  {
    id: "about",
    label: "Компания",
    columns: [
      {
        heading: L("О компании", "/ru/company/ru-about/"),
        items: [
          L("Ценности", "/ru/company/ru-values/"),
          L("История", "/ru/company/ru-story/"),
          L("Клиенты", "/ru/company/ru-clients/"),
          L("Команда", "/ru/company/ru-team/")
        ],
      },
      {
        heading: L("Testimonials", "/company/testimonials/"),
        items: [
          L("Награды", "/ru/company/ru-awards/"),
          L("Сертификаты", "/ru/company/ru-certificates/"),
          L("Карьера", "/ru/company/ru-careers/")
        ],
      },
      {
        heading: L("Pricing Guide"),
        items: [

        ],
      },
    ],
  },
  {
    id: "media",
    label: "Медиа",
    columns: [
      {
        heading: L("Media", "/ru/category/media-ru/"),
        items: [
          L("SEO", "/ru/category/media-ru/seo-ru/"),
          L("Разработка сайтов", "/ru/category/media-ru/razrabotka-sajtov-ru/")
        ],
      },
      {
        heading: L("Новости", "/ru/category/media-ru/novosti/"),
        items: [

        ],
      },
      {
        heading: L("FAQ", "/ru/category/media-ru/faq-ru/"),
        items: [

        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Контакты",
    href: "/ru/company/contact-ru/",
  },
]

const he: TopNavItem[] = [
  aiVisibility('/he', {
    menu: 'AI Visibility',
    hub: 'AI Visibility',
    aeo: 'Answer Engine Optimization (AEO)',
    geo: 'Generative Engine Optimization (GEO)',
    search: 'AI Search Optimization',
    research: 'AI Visibility Research & Strategy',
  }),
  {
    id: "services",
    label: "פתרונות",
    columns: [
      {
        heading: L("עיצוב ופיתוח אתרים", "/he/services/web-design-development/he-web-design-and-development/"),
        items: [

        ],
      },
      {
        heading: L("שירותי שיווק מסחר אלקטרוני", "/he/services/ecommerce-marketing/he-ecommerce-marketing-servises/"),
        items: [

        ],
      },
      {
        heading: L("שירותי שיווק תוכן", "/he/services/content-marketing/he-content-marketing-services/"),
        items: [

        ],
      },
      {
        heading: L("שירותי ניהול PPC", "/he/services/pay-per-click-marketing-ppc/he-ppc-management-services/"),
        items: [

        ],
      },
      {
        heading: L("שירותי אנליטיקה", "/he/services/analytics-services/he-analytics-services/"),
        items: [

        ],
      },
      {
        heading: L("שירותי SEO", "/he/services/search-engine-optimization-seo/he-seo-services/"),
        items: [
          L("פיתוח אסטרטגיות SEO", "/he/services/search-engine-optimization-seo/seo-strategy-development/"),
          L("SEO טכני", "/he/services/search-engine-optimization-seo/he-technical-seo/"),
          L("On-Page SEO", "/he/services/search-engine-optimization-seo/he-on-page-seo/"),
          L("Off-Page SEO", "/he/services/search-engine-optimization-seo/he-off-page-seo/"),
          L("SEO מקומי", "/he/services/search-engine-optimization-seo/he-local-seo/")
        ],
      },
      {
        heading: L("ניהול מדיה חברתית", "/he/services/social-media-marketing/he-social-media-marketing/"),
        items: [

        ],
      },
      {
        heading: L("שירותים ארגוניים", "/he/services/enterprise-services-he/"),
        items: [
          L("פתרונות מקיפים", "/he/services/enterprise-services/comprehensive-solutions-he-seo/")
        ],
      },
    ],
  },
  {
    id: "cases",
    label: "סיפורי הצלחה",
    columns: [
      {
        heading: L("סיפורי הצלחה", "/he/case-studies/"),
        items: [
          L("אנליטיקה", "/he/category/case-studies/digital-services/analytics-services/"),
          L("SEO אורגני", "/he/category/case-studies/digital-services/organic-seo/"),
          L("עיצוב ופיתוח אתרים", "/he/category/case-studies/digital-services/web-design-and-development/")
        ],
      },
    ],
  },
  {
    id: "about",
    label: "חברה",
    columns: [
      {
        heading: L("Pricing Guide"),
        items: [

        ],
      },
      {
        heading: L("Testimonials", "/company/testimonials/"),
        items: [
          L("פרסים", "/he/company/awards-he/"),
          L("תעודות", "/he/company/certificates-he/"),
          L("קריירה", "/he/company/careers-he/")
        ],
      },
      {
        heading: L("על החברה", "/he/company/he-about/"),
        items: [
          L("ערכים", "/he/company/he-values/"),
          L("סיפור החברה", "/he/company/he-story/"),
          L("לקוחות", "/he/company/he-clients/"),
          L("צוות", "/he/company/he-team/")
        ],
      },
    ],
  },
  {
    id: "media",
    label: "מדיה",
    columns: [
      {
        heading: L("FAQ", "/he/category/media-he/faq-he/"),
        items: [

        ],
      },
      {
        heading: L("חֲדָשׁוֹת", "/he/category/media-he/%d7%97%d6%b2%d7%93%d6%b8%d7%a9%d7%81%d7%95%d6%b9%d7%aa/"),
        items: [

        ],
      },
      {
        heading: L("Media", "/he/category/media-he/"),
        items: [
          L("SEO", "/he/category/media-he/seo-he/")
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "צור קשר",
    href: "/he/company/contact-he/",
  },
]
export const NAVIGATION: Record<Locale, TopNavItem[]> = { en, ru, he }
