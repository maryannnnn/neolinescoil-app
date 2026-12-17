import type { Field } from 'payload'

export const localeField: Field = {
  name: 'locale',
  type: 'select',
  required: true,
  index: true,
  options: [
    { label: 'English', value: 'en' },
    { label: 'Русский', value: 'ru' },
    { label: 'עברית', value: 'he' },
  ],
  admin: {
    position: 'sidebar',
  },
}

export const wpMigrationFields: Field[] = [
  {
    name: 'wpId',
    type: 'number',
    unique: true,
    index: true,
    admin: {
      position: 'sidebar',
      readOnly: true,
      description: 'Original WordPress post ID',
    },
  },
  {
    name: 'path',
    type: 'text',
    required: true,
    unique: true,
    index: true,
    admin: {
      description: 'Public URL path, e.g. /ru/services/seo/',
    },
  },
  {
    name: 'publishedAt',
    type: 'date',
    admin: {
      position: 'sidebar',
      date: {
        pickerAppearance: 'dayAndTime',
      },
    },
  },
]
