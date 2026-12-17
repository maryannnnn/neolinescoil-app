import type { Field } from 'payload'

export const seoFields: Field[] = [
  {
    name: 'seo',
    type: 'group',
    label: 'SEO',
    fields: [
      {
        name: 'metaTitle',
        type: 'text',
      },
      {
        name: 'metaDescription',
        type: 'textarea',
      },
      {
        name: 'h1',
        type: 'text',
      },
      {
        name: 'canonical',
        type: 'text',
      },
      {
        name: 'previewImage',
        type: 'upload',
        relationTo: 'media',
      },
      {
        name: 'ogImage',
        type: 'upload',
        relationTo: 'media',
      },
      {
        name: 'robots',
        type: 'text',
        admin: {
          description: 'Optional robots directive, e.g. index,follow',
        },
      },
    ],
  },
]
