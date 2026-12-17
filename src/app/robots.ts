import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://neolines.co.il'
  const allow = { allow: '/', disallow: ['/admin', '/api'] }
  return {
    rules: [
      { userAgent: '*', ...allow },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'Google-Extended', 'PerplexityBot', 'ClaudeBot', 'Applebot-Extended'],
        allow: '/',
      },
    ],
    sitemap: `${site}/sitemap.xml`,
  }
}
