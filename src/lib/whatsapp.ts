import type { Locale } from '@/i18n/config'

export const WHATSAPP_NUMBER = '972538974802'
export const TELEGRAM_URL = 'https://t.me/neolines_digital'

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function telegramLink() {
  return TELEGRAM_URL
}

export function auditMessage(locale: Locale) {
  return {
    en: 'Hello. I would like a site audit.',
    ru: 'Здравствуйте. Хочу аудит сайта.',
    he: 'שלום. אשמח לאבחון לאתר.',
  }[locale]
}

export function visibilityMessage(locale: Locale) {
  return {
    en: 'Hello. I want to discuss AI Visibility for my business.',
    ru: 'Здравствуйте. Хочу обсудить AI Visibility для компании.',
    he: 'שלום. אשמח לדבר על AI Visibility לעסק.',
  }[locale]
}

export type OfferKind = 'audit' | 'question' | 'task'

export function offerCopy(locale: Locale, kind: OfferKind, pageTitle?: string) {
  const title = (pageTitle || '').trim()
  const copy = {
    ru: {
      audit: {
        title: 'Разбор сайта',
        text: 'Посмотрим, где сайт теряет заявки и что исправить в первую очередь.',
        button: 'Запросить аудит в WhatsApp',
        telegram: 'Написать в Telegram',
        message: 'Здравствуйте. Хочу аудит сайта.',
      },
      question: {
        title: 'Вопрос по материалу',
        text: 'Напишите, что хотите уточнить по этой странице.',
        button: 'Задать вопрос в WhatsApp',
        telegram: 'Спросить в Telegram',
        message: title ? `Здравствуйте. Вопрос по странице «${title}».` : 'Здравствуйте. Хочу задать вопрос.',
      },
      task: {
        title: 'Обсудить задачу',
        text: 'Сайт, продвижение или разбор текущего проекта — коротко опишите, что нужно.',
        button: 'Написать в WhatsApp',
        telegram: 'Написать в Telegram',
        message: title ? `Здравствуйте. Хочу обсудить задачу по материалу «${title}».` : 'Здравствуйте. Хочу обсудить задачу.',
      },
    },
    en: {
      audit: {
        title: 'Site audit',
        text: 'We will look at where the site loses enquiries and what to fix first.',
        button: 'Request an audit on WhatsApp',
        telegram: 'Message on Telegram',
        message: 'Hello. I would like a site audit.',
      },
      question: {
        title: 'Question about this page',
        text: 'Send what you want to clarify about this material.',
        button: 'Ask on WhatsApp',
        telegram: 'Ask on Telegram',
        message: title ? `Hello. I have a question about “${title}”.` : 'Hello. I have a question.',
      },
      task: {
        title: 'Discuss a project',
        text: 'A website, promotion, or a review of the current project — tell us what you need.',
        button: 'Message on WhatsApp',
        telegram: 'Message on Telegram',
        message: title ? `Hello. I would like to discuss a project related to “${title}”.` : 'Hello. I would like to discuss a project.',
      },
    },
    he: {
      audit: {
        title: 'אבחון אתר',
        text: 'נבדוק איפה האתר מפסיד פניות ומה כדאי לתקן קודם.',
        button: 'לבקש אבחון ב-WhatsApp',
        telegram: 'לכתוב בטלגרם',
        message: 'שלום. אשמח לאבחון לאתר.',
      },
      question: {
        title: 'שאלה על העמוד',
        text: 'כתבו מה תרצו לברר על החומר הזה.',
        button: 'לשאול ב-WhatsApp',
        telegram: 'לשאול בטלגרם',
        message: title ? `שלום. יש לי שאלה על העמוד «${title}».` : 'שלום. יש לי שאלה.',
      },
      task: {
        title: 'לדבר על המשימה',
        text: 'אתר, קידום או בדיקה של הפרויקט הנוכחי — ספרו בקצרה מה צריך.',
        button: 'לכתוב ב-WhatsApp',
        telegram: 'לכתוב בטלגרם',
        message: title ? `שלום. אשמח לדבר על משימה בקשר ל«${title}».` : 'שלום. אשמח לדבר על משימה.',
      },
    },
  }[locale][kind]
  return copy
}
