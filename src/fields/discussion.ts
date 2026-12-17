import type { Field } from 'payload'

/** FAQ and comment-group fields used on WordPress pages, services, cases, and posts. */
export const discussionFields: Field[] = [
  {
    name: 'faqTitle',
    type: 'text',
    label: 'FAQ title',
  },
  {
    name: 'faqHtml',
    type: 'textarea',
    label: 'Questions and answers',
    maxLength: 5000000,
    admin: {
      description: 'Original question-and-answer block from WordPress.',
    },
  },
  {
    name: 'commentsTitle',
    type: 'text',
    label: 'Comments title',
  },
  {
    name: 'commentsCode',
    type: 'textarea',
    label: 'Comment group code',
    admin: {
      description: 'Shortcode or embed code of the comment group, as stored in WordPress.',
    },
  },
  {
    name: 'comments',
    type: 'array',
    label: 'Comments',
    fields: [
      {
        name: 'author',
        type: 'text',
        required: true,
      },
      {
        name: 'bodyHtml',
        type: 'textarea',
        maxLength: 5000000,
      },
    ],
  },
]
