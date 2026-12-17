import type { GlobalConfig } from 'payload'

import { nl } from '../cms/nlTable'
import { seoFields } from '../fields/seo'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  dbName: nl('site_settings'),
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      defaultValue: 'Neolines',
    },
    {
      name: 'phonePrimary',
      type: 'text',
      defaultValue: '053-897-48-02',
    },
    {
      name: 'phoneSecondary',
      type: 'text',
      defaultValue: '051-597-48-02',
    },
    {
      name: 'whatsapp',
      type: 'text',
      defaultValue: '972538974802',
    },
    {
      name: 'telegram',
      type: 'text',
      defaultValue: 'neolines_digital',
    },
    {
      name: 'email',
      type: 'email',
    },
    ...seoFields,
  ],
}
