import type { Redirect } from 'next/dist/lib/load-custom-routes'

/** Keep original WordPress URLs; only alias shortened Next paths back to them. */
export const wpRedirects: Redirect[] = [
  { source: '/ru/neolines-main-russian-page', destination: '/ru', permanent: true },
  { source: '/he/neolines-main-hebru-page', destination: '/he', permanent: true },
  { source: '/ru/main-russian', destination: '/ru', permanent: true },
  { source: '/he/main-hebru', destination: '/he', permanent: true },
  { source: '/privacy', destination: '/privacy_policy', permanent: true },
  { source: '/ru/privacy', destination: '/ru/privacy_policy_ru', permanent: true },
  { source: '/he/privacy', destination: '/he/privacy_policy_he', permanent: true },
  { source: '/en/privacy', destination: '/privacy_policy', permanent: true },
  { source: '/accessibility', destination: '/website-accessibility', permanent: true },
  { source: '/ru/accessibility', destination: '/ru/website-accessibility_ru', permanent: true },
  { source: '/he/accessibility', destination: '/he/website-accessibility_he', permanent: true },
  { source: '/en/accessibility', destination: '/website-accessibility', permanent: true },
  { source: '/contact-us', destination: '/company/contact', permanent: true },
  { source: '/en/contact-us', destination: '/company/contact', permanent: true },
]
