import type { Locale } from './config'

export const CONTENT = {
  ru: {
    dir: 'ltr',
    langName: 'RU',
    badge: 'AI VISIBILITY • ОТВЕТЫ В НЕЙРОСЕТЯХ • НОВАЯ СРЕДА ПОИСКА',
    nav: {
      solutions: 'Решения',
      cases: 'Кейсы',
      pricing: 'Форматы',
      insights: 'Экспертиза',
      reviews: 'Отзывы',
      cta: 'Технический аудит',
      responsePill: 'Ответ за 15 мин'
    },
    hero: {
      titleLine1: 'Видимость бизнеса там,',
      titleLine2: 'где теперь задают вопросы.',
      subtitle:
        'AI Visibility — самостоятельное направление. Это присутствие компании в ответах ChatGPT, Gemini, Perplexity и обзоров Google AI. Человек спрашивает систему и получает ответ. Neolines делает так, чтобы в этом ответе была ваша компания.',
      primaryCta: 'Обсудить AI Visibility',
      secondaryCta: 'Открыть направление',
      secondaryHref: '/ru/ai-visibility/',
      metrics: [
        { value: '5 практик', label: 'Направление, AEO, GEO, AI Search, стратегия' },
        { value: '4 среды', label: 'ChatGPT, Gemini, Perplexity, AI Overviews' },
        { value: 'HE / EN / RU', label: 'Ответы на языке клиента' },
        { value: '20+ лет', label: 'Цифровых систем для бизнеса' }
      ],
      panel: {
        file: 'ai-visibility-map.tsx',
        badge: 'СЛОЙ ОТВЕТОВ',
        absentLabel: 'КОМПАНИИ НЕТ В ОТВЕТЕ',
        absentValue: 'Вопрос уже задают',
        presentLabel: 'AI VISIBILITY',
        presentValue: 'Бренд назван и понят',
        tiles: [
          { label: 'ГДЕ СПРАШИВАЮТ', value: 'ChatGPT · Gemini' },
          { label: 'И ЕЩЁ', value: 'Perplexity · Overviews' },
          { label: 'ЯЗЫКИ', value: 'HE / EN / RU' },
          { label: 'СВЯЗЬ', value: '053-897-48-02' }
        ]
      }
    },
    bento: {
      eyebrow: 'НАПРАВЛЕНИЕ',
      title: 'AI Visibility — отдельная среда видимости, не приложение к старому каналу',
      subtitle:
        'Пять страниц одного направления. Сначала рамка, затем четыре практики: ответ, генеративные системы, сборка присутствия и стратегия.',
      items: [
        {
          id: 'visibility',
          href: '/ru/ai-visibility/',
          tag: 'НАПРАВЛЕНИЕ',
          title: 'AI Visibility',
          desc: 'Как бизнес присутствует в новой среде поиска: когда вопрос задают системе, а не листают список ссылок.',
          bullets: ['Ответ вместо ленты ссылок', 'Язык клиента: HE, EN, RU', 'Своя практика, свой контур'],
          span: 'lg:col-span-2'
        },
        {
          id: 'aeo',
          href: '/ru/ai-visibility/answer-engine-optimization/',
          tag: 'AEO',
          title: 'Answer Engine Optimization',
          desc: 'Компания становится самим ответом: на конкретный вопрос, ясным языком, с опорой, которую системе есть за что взять.',
          bullets: ['Карта вопросов', 'Ответ как единица смысла', 'Источники внутри ответа'],
          span: 'lg:col-span-1'
        },
        {
          id: 'geo',
          href: '/ru/ai-visibility/generative-engine-optimization/',
          tag: 'GEO',
          title: 'Generative Engine Optimization',
          desc: 'Как бренд описывают ChatGPT, Gemini, Perplexity и обзоры, которые собирают ответ сами.',
          bullets: ['ChatGPT, Gemini, Perplexity', 'Google AI Overviews', 'Одно описание компании'],
          span: 'lg:col-span-1'
        },
        {
          id: 'search',
          href: '/ru/ai-visibility/ai-search-optimization/',
          tag: 'AI SEARCH',
          title: 'AI Search Optimization',
          desc: 'Практическая сборка: сущности, страницы и языки, по которым системы понимают, кто вы и что предлагаете.',
          bullets: ['Сущности и связи', 'Страницы под вопросы', 'Наблюдение за ответами'],
          span: 'lg:col-span-1'
        },
        {
          id: 'research',
          href: '/ru/ai-visibility/research-and-strategy/',
          tag: 'RESEARCH',
          title: 'Research & Strategy',
          desc: 'Сначала картина: где бренд уже звучит в ответах, какие вопросы решают выбор, и какой план из этого следует.',
          bullets: ['Срез текущих ответов', 'Вопросы, которые приводят клиента', 'План присутствия'],
          span: 'lg:col-span-1'
        }
      ]
    },
    cases: {
      eyebrow: 'ПОРТФОЛИО И РЕЗУЛЬТАТЫ',
      title: 'Проекты, где архитектура решает бизнес-задачи',
      subtitle: 'Реальные кейсы Neolines в медицине, производстве, автозапчастях и корпоративном секторе.',
      filters: [
        { id: 'all', label: 'Все проекты' },
        { id: 'medical', label: 'Медицина' },
        { id: 'ecommerce', label: 'E-Commerce и Авто' },
        { id: 'industrial', label: 'Заводы и B2B' },
        { id: 'enterprise', label: 'Enterprise' }
      ],
      inspectBtn: 'Разбор архитектуры',
      items: [
        {
          id: 'tunitsky',
          category: 'medical',
          categoryLabel: 'Медицина • Израиль',
          title: 'Клиника доктора Сергея Туницкого',
          metric: '3 языка • +185% целевых обращений',
          summary:
            'Мультиязычная медицинская платформа (RU / HE / EN) на современном стеке, архитектура медицинских направлений и системная реклама в Google и Meta.',
          stack: ['Next.js', 'RTL Hebrew', 'Medical Schema', 'Google & Meta Ads'],
          challenge: 'Необходимость объединить три языковые версии (включая RTL иврит) в единую быструю систему с высоким доверием пациентов и строгим соответствием медицинским требованиям.',
          solution: 'Спроектирована чистая таксономия услуг, внедрена микроразметка врачей и клиники, настроены мультиязычные воронки записи через WhatsApp и формы.',
          impact: ['Рост органического трафика на иврите и русском в 2.8 раза', 'Снижение стоимости квалифицированного лида на 34%', 'Оценка скорости загрузки 99/100']
        },
        {
          id: 'jeep-part',
          category: 'ecommerce',
          categoryLabel: 'E-Commerce • Автозапчасти',
          title: 'Jeep Part — интернет-магазин автозапчастей',
          metric: '15 000+ SKU • Мониторинг цен',
          summary:
            'Перевод крупного каталога на быстрый фронтенд, внедрение системы автоматического мониторинга цен конкурентов и техническая оптимизация фильтров.',
          stack: ['Next.js Frontend', 'Price Intelligence', 'Technical architecture', 'Merchant Center'],
          challenge: 'Медленная работа фильтрации на большом ассортименте запчастей и потеря маржинальности из-за ручного отслеживания цен на рынке.',
          solution: 'Разработан сверхбыстрый интерфейс поиска по VIN и артикулам, подключен парсер цен конкурентов и настроена генерация посадочных страниц под модели авто.',
          impact: ['Ускорение открытия карточек товаров в 4.2 раза', '+62% роста транзакций из органики и Google Shopping', 'Автоматическое ценообразование по топ-конкурентам']
        },
        {
          id: 'laser-made',
          category: 'industrial',
          categoryLabel: 'Производство • B2B + B2C',
          title: 'Laser Made — производственная компания',
          metric: 'Двойная архитектура B2B & B2C',
          summary:
            'Проектирование и запуск гибридной веб-платформы, разделяющей оптовых промышленных заказчиков и розничных покупателей без каннибализации трафика.',
          stack: ['Hybrid Architecture', 'B2B Funnels', 'Semantic Core', 'Google Ads'],
          challenge: 'Смешение оптовых тендерных запросов и мелкой розницы на одном сайте приводило к низкому качеству заявок и перегрузке отдела продаж.',
          solution: 'Разделена информационная архитектура на два независимых контура с калькуляторами партий для B2B и быстрым чекаутом для B2C.',
          impact: ['Рост среднего чека B2B-заказа на 48%', 'Увеличение конверсии в расчет сметы до 6.4%', 'Полная прозрачность сквозной аналитики']
        },
        {
          id: 'alumatrix',
          category: 'industrial',
          categoryLabel: 'Промышленность • B2B',
          title: 'Alumatrix & Grosstek — заводы АКП',
          metric: 'B2B-лидогенерация для заводов',
          summary:
            'Комплексное проектирование спроса, технический копирайтинг и захват спроса строительных холдингов и фасадных подрядчиков.',
          stack: ['Industrial content', 'Technical Content', 'B2B Lead Gen', 'CRM Integration'],
          challenge: 'Длинный цикл сделки в строительном B2B и высокая конкуренция среди поставщиков алюминиевых композитных панелей.',
          solution: 'Созданы экспертные разделы с техническими регламентами, сертификатами пожарной безопасности и калькуляторами расхода материала.',
          impact: ['Выход в ТОП-3 по ключевым промышленным запросам', 'Стабильный поток запросов от генподрядчиков', 'Снижение зависимости от холодных продаж']
        },
        {
          id: 'pnevmomachta',
          category: 'industrial',
          categoryLabel: 'Машиностроение • B2B',
          title: 'Пневмомачта и завод МИКС',
          metric: 'Сложное инженерное оборудование',
          summary:
            'Структурирование инженерных каталогов, разработка технической документации для поиска и привлечение корпоративных заказчиков.',
          stack: ['Information Architecture', 'Technical architecture', 'Analytics', 'Search Ads'],
          challenge: 'Узкоспециализированная продукция (телескопические мачты, промышленные миксеры), которую инженеры ищут по строгим техническим параметрам.',
          solution: 'Внедрен фасетный подбор по нагрузке, высоте и среде эксплуатации с индексируемыми техническими спецификациями.',
          impact: ['+140% целевых запросов от главных инженеров и снабженцев', 'Рост глубины просмотра до 5.4 страниц за визит']
        },
        {
          id: 'rosatom',
          category: 'enterprise',
          categoryLabel: 'Enterprise • Финансы и Медицина',
          title: 'Росатом Лизинг & Восток Мед',
          metric: 'Корпоративные стандарты и надежность',
          summary:
            'Аналитика, поисковая оптимизация и проектирование цифровых точек контакта для крупных корпоративных и медицинских структур.',
          stack: ['Enterprise Audit', 'Security & Speed', 'CRO', 'Data Analytics'],
          challenge: 'Жесткие требования к безопасности, отказоустойчивости и точности представления финансовых и медицинских продуктов.',
          solution: 'Проведен глубокий технический аудит, устранены узкие места индексации и выстроена прозрачная отчетность по ключевым KPI.',
          impact: ['100% соответствие корпоративным регламентам', 'Рост видимости приоритетных направлений']
        }
      ]
    },
    pricing: {
      eyebrow: 'ФОРМАТЫ',
      title: 'Как начинается работа с AI Visibility',
      subtitle: 'От карты присутствия в ответах до постоянной практики. Три понятных формата, без скрытых контуров.',
      cta: 'Обсудить формат',
      plans: [
        {
          name: 'Карта AI Visibility',
          badge: 'ПЕРВЫЙ ШАГ',
          price: 'от 4 500 ₪',
          period: '10–14 дней',
          desc: 'Смотрим, что системы отвечают о компании и категории сегодня, и собираем вопросы, на которых вас нет.',
          features: [
            'Срез ответов в ChatGPT, Gemini, Perplexity и AI Overviews',
            'Вопросы, по которым клиент выбирает',
            'Где бренд назван, перепутан или отсутствует',
            'Языки HE, EN и RU',
            'План первой очереди'
          ],
          highlighted: false
        },
        {
          name: 'Сборка присутствия',
          badge: 'ОСНОВНОЙ ФОРМАТ',
          price: 'от 14 000 ₪',
          period: '3–6 недель',
          desc: 'Собираем описание компании, ответы на ключевые вопросы и структуру, которую AI-системы могут использовать.',
          features: [
            'Каркас сущностей: компания, предложения, доказательства',
            'Страницы-ответы на приоритетные вопросы',
            'Согласованность HE / EN / RU',
            'AEO, GEO и AI Search как одна сборка',
            'Передача команде клиента'
          ],
          highlighted: true
        },
        {
          name: 'Практика AI Visibility',
          badge: 'ДАЛЬШЕ',
          price: 'от 6 500 ₪',
          period: 'в месяц • выделенная команда',
          desc: 'Держим присутствие в ответах живым: новые вопросы, новые формулировки систем, правки и наблюдение.',
          features: [
            'Ежемесячный разбор ответов',
            'Новые вопросы и обновление страниц',
            'AEO, GEO и AI Search в одном контуре',
            'Отчёт: где бренд звучит',
            'Прямая линия, ответ за 15 минут'
          ],
          highlighted: false
        }
      ]
    },
    insights: {
      eyebrow: 'ЗАМЕТКИ',
      title: 'Как устроена видимость в ответах AI',
      articles: [
        {
          tag: 'АРХИТЕКТУРА',
          readTime: '6 мин чтения',
          title: 'До первого URL: как проектировать информационную архитектуру сайта',
          summary:
            'Почему ясность компании закладывается до дизайна страниц, и как карта вопросов определяет, что системы смогут о вас сказать.'
        },
        {
          tag: 'B2B КОНТЕНТ',
          readTime: '5 мин чтения',
          title: 'Почему шаблонные кейсы не работают для производственных компаний',
          summary:
            'Инженеры и главные механики не верят общим словам. Разбираем, как упаковывать технические спецификации, допуски и экономику внедрения.'
        },
        {
          tag: 'AI SEARCH / GEO',
          readTime: '7 мин чтения',
          title: 'Миграция с WordPress на Next.js в эпоху ChatGPT и Google AI Overviews',
          summary:
            'Как чистый рендеринг, семантическая разметка и мгновенный TTFB влияют на цитируемость вашего бизнеса в генеративных ответах.'
        }
      ]
    },
    reviews: {
      eyebrow: 'ПРОВЕРЕННЫЕ ОТЗЫВЫ GOOGLE',
      title: 'Доверие собственников бизнеса и маркетологов',
      ratingText: '5.0 из 5 на основе отзывов клиентов в Google',
      items: [
        {
          author: 'Eva Severin',
          role: 'Google Review • Verified Client',
          text: 'Профессиональный и системный подход к работе. Команда глубоко погружается в специфику бизнеса, всё прозрачно, четко по срокам и с реальным результатом в заявках.'
        },
        {
          author: 'Marina Zorina',
          role: 'Google Review • Verified Client',
          text: 'Отличная работа по продвижению и структурированию сайта. Сразу чувствуется огромный опыт в аналитике — каждый шаг аргументирован цифрами.'
        },
        {
          author: 'Elena Zinovyeva',
          role: 'Google Review • Verified Client',
          text: 'Очень довольны сотрудничеством! Грамотно выстроили рекламу и улучшили сайт, конверсия заметно выросла уже в первые месяцы работы.'
        },
        {
          author: 'Roman Zavalin',
          role: 'Google Review • Verified Client',
          text: 'Редкий случай, когда подрядчик думает не просто о кликах, а об архитектуре всего проекта и окупаемости вложений. Рекомендую для сложных B2B-задач.'
        }
      ]
    },
    footer: {
      ctaTitle: 'Пора появиться в ответах, которые уже получают ваши клиенты.',
      ctaSubtitle:
        'Напишите, чем занимается компания. За 24 часа скажем, в каких ответах вас уже спрашивают и с чего начать AI Visibility.',
      directLabel: 'Прямая связь с архитектором (Израиль):',
      accessibility: 'Декларация доступности (הצהרת נגישות)',
      privacy: 'Политика конфиденциальности',
      rights: '© 2026 Neolines Digital Architecture. Все права защищены.'
    },
    modal: {
      title: 'Обсудить AI Visibility',
      subtitle: 'Ответим в WhatsApp или Telegram в течение 15 минут в рабочее время.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Александр',
      urlLabel: 'Адрес текущего сайта',
      urlPlaceholder: 'https://your-company.co.il',
      contactLabel: 'Телефон (WhatsApp) или Telegram',
      contactPlaceholder: '053-000-00-00 или @username',
      goalLabel: 'Приоритетная задача',
      goals: [
        'Понять, где компания уже звучит в ответах',
        'Собрать AI Visibility: AEO, GEO и AI Search',
        'Стратегия присутствия на HE, EN и RU',
        'Постоянная практика AI Visibility'
      ],
      submit: 'Получить разбор архитектуры',
      successTitle: 'Заявка принята в работу',
      successText: 'Мы уже начали первичный технический экспресс-анализ вашего домена и скоро свяжемся с вами.'
    }
  },

  en: {
    dir: 'ltr',
    langName: 'EN',
    badge: 'AI VISIBILITY • ANSWER ENGINES • A NEW SEARCH ENVIRONMENT',
    nav: {
      solutions: 'Capabilities',
      cases: 'Case Studies',
      pricing: 'Engagement',
      insights: 'Insights',
      reviews: 'Reviews',
      cta: 'Book Strategy Audit',
      responsePill: '15m Response'
    },
    hero: {
      titleLine1: 'Be visible where people',
      titleLine2: 'now ask their questions.',
      subtitle:
        'AI Visibility is its own discipline. It is how a business shows up in the answers of ChatGPT, Gemini, Perplexity, and Google AI Overviews. People ask a system and receive an answer. Neolines makes that answer include your company.',
      primaryCta: 'Discuss AI Visibility',
      secondaryCta: 'Open the practice',
      secondaryHref: '/ai-visibility/',
      metrics: [
        { value: '5 practices', label: 'The direction, AEO, GEO, AI Search, strategy' },
        { value: '4 environments', label: 'ChatGPT, Gemini, Perplexity, AI Overviews' },
        { value: 'HE / EN / RU', label: 'Answers in the client’s language' },
        { value: '20+ yrs', label: 'Digital systems for business' }
      ],
      panel: {
        file: 'ai-visibility-map.tsx',
        badge: 'ANSWER LAYER',
        absentLabel: 'ABSENT FROM THE ANSWER',
        absentValue: 'The question is live',
        presentLabel: 'AI VISIBILITY',
        presentValue: 'Named and understood',
        tiles: [
          { label: 'WHERE PEOPLE ASK', value: 'ChatGPT · Gemini' },
          { label: 'ALSO', value: 'Perplexity · Overviews' },
          { label: 'LANGUAGES', value: 'HE / EN / RU' },
          { label: 'LINE', value: '053-897-48-02' }
        ]
      }
    },
    bento: {
      eyebrow: 'THE PRACTICE',
      title: 'AI Visibility is a new field of presence, not a footnote to an older channel',
      subtitle:
        'Five pages, one direction. The frame first, then four practices: the answer, generative systems, how presence is built, and the strategy.',
      items: [
        {
          id: 'visibility',
          href: '/ai-visibility/',
          tag: 'DIRECTION',
          title: 'AI Visibility',
          desc: 'How a business is present in the new search environment: when the question goes to a system, not down a list of links.',
          bullets: ['An answer, not a strip of links', 'The client’s language: HE, EN, RU', 'Its own practice and scope'],
          span: 'lg:col-span-2'
        },
        {
          id: 'aeo',
          href: '/ai-visibility/answer-engine-optimization/',
          tag: 'AEO',
          title: 'Answer Engine Optimization',
          desc: 'The company becomes the answer itself: to a specific question, in plain language, with something a system can stand on.',
          bullets: ['A map of questions', 'The answer as the unit', 'Sources inside the answer'],
          span: 'lg:col-span-1'
        },
        {
          id: 'geo',
          href: '/ai-visibility/generative-engine-optimization/',
          tag: 'GEO',
          title: 'Generative Engine Optimization',
          desc: 'How ChatGPT, Gemini, Perplexity, and AI Overviews describe the brand when they compose the answer themselves.',
          bullets: ['ChatGPT, Gemini, Perplexity', 'Google AI Overviews', 'One description of the company'],
          span: 'lg:col-span-1'
        },
        {
          id: 'search',
          href: '/ai-visibility/ai-search-optimization/',
          tag: 'AI SEARCH',
          title: 'AI Search Optimization',
          desc: 'The practical build: entities, pages, and languages through which systems understand who you are and what you offer.',
          bullets: ['Entities and relationships', 'Pages built for questions', 'Watching the answers'],
          span: 'lg:col-span-1'
        },
        {
          id: 'research',
          href: '/ai-visibility/research-and-strategy/',
          tag: 'RESEARCH',
          title: 'Research & Strategy',
          desc: 'The picture first: where the brand already appears in answers, which questions decide the choice, and the plan that follows.',
          bullets: ['A read of current answers', 'Questions that bring a client', 'A plan for presence'],
          span: 'lg:col-span-1'
        }
      ]
    },
    cases: {
      eyebrow: 'SELECTED WORK',
      title: 'Proven architectures solving complex business bottlenecks',
      subtitle: 'Flagship Neolines deployments across healthcare, manufacturing, automotive e-commerce, and enterprise.',
      filters: [
        { id: 'all', label: 'All Systems' },
        { id: 'medical', label: 'Medical' },
        { id: 'ecommerce', label: 'E-Commerce & Auto' },
        { id: 'industrial', label: 'Industrial & B2B' },
        { id: 'enterprise', label: 'Enterprise' }
      ],
      inspectBtn: 'Architecture Breakdown',
      items: [
        {
          id: 'tunitsky',
          category: 'medical',
          categoryLabel: 'Healthcare • Israel',
          title: 'Dr. Sergey Tunitsky Clinic',
          metric: 'Trilingual • +185% Qualified Inquiries',
          summary:
            'High-trust trilingual medical platform (EN / HE / RU), clinical taxonomy, and precision Google & Meta patient acquisition.',
          stack: ['Next.js', 'RTL Hebrew', 'Medical Schema', 'Google & Meta Ads'],
          challenge: 'Unifying three languages including native RTL Hebrew into an ultra-fast medical portal meeting strict clinical trust standards.',
          solution: 'Engineered clean service taxonomy, physician Schema.org markup, and frictionless WhatsApp & form booking flows.',
          impact: ['2.8x organic traffic growth across Hebrew & Russian', '34% reduction in cost per qualified patient lead', '99/100 mobile performance score']
        },
        {
          id: 'jeep-part',
          category: 'ecommerce',
          categoryLabel: 'E-Commerce • Auto Parts',
          title: 'Jeep Part Auto Parts Store',
          metric: '15,000+ SKUs • Competitor Price Intel',
          summary:
            'High-SKU catalog modernization, automated competitor price intelligence, and programmatic vehicle-model landing pages.',
          stack: ['Next.js Frontend', 'Price Intelligence', 'Technical architecture', 'Merchant Center'],
          challenge: 'Sluggish faceted filtering on thousands of SKUs and margin erosion due to manual competitor price checks.',
          solution: 'Built instant VIN/part search UX, integrated real-time competitor price scraping, and structured indexable model hubs.',
          impact: ['4.2x faster product page rendering', '+62% organic & Google Shopping transactions', 'Automated dynamic pricing rules']
        },
        {
          id: 'laser-made',
          category: 'industrial',
          categoryLabel: 'Manufacturing • B2B + B2C',
          title: 'Laser Made Manufacturing',
          metric: 'Dual B2B & B2C Architecture',
          summary:
            'Hybrid digital platform separating bulk industrial procurement from retail buyers without keyword cannibalization.',
          stack: ['Hybrid Architecture', 'B2B Funnels', 'Semantic Core', 'Google Ads'],
          challenge: 'Mixing wholesale industrial tenders with small retail orders degraded lead quality and overloaded engineering sales.',
          solution: 'Architected two distinct user journeys with batch estimators for B2B buyers and instant checkout for B2C.',
          impact: ['+48% average B2B order value', '6.4% quote request conversion rate', 'End-to-end CRM attribution']
        },
        {
          id: 'alumatrix',
          category: 'industrial',
          categoryLabel: 'Manufacturing • B2B',
          title: 'Alumatrix & Grosstek ACP Plants',
          metric: 'Industrial B2B Lead Generation',
          summary:
            'Technical architecture, engineering copywriting, and demand capture from construction holdings and facade contractors.',
          stack: ['Industrial content', 'Technical Content', 'B2B Lead Gen', 'CRM Integration'],
          challenge: 'Long enterprise procurement cycles and intense competition among aluminum composite panel manufacturers.',
          solution: 'Built technical specification hubs, fire-safety documentation centers, and material consumption calculators.',
          impact: ['Top-3 rankings for core industrial queries', 'Consistent inbound RFQs from general contractors', 'Reduced reliance on cold outbound']
        },
        {
          id: 'pnevmomachta',
          category: 'industrial',
          categoryLabel: 'Heavy Engineering • B2B',
          title: 'Pnevmomachta & MIKS Plant',
          metric: 'Complex Industrial Equipment',
          summary:
            'Engineering catalog taxonomy, specification-driven search optimization, and corporate procurement lead generation.',
          stack: ['Information Architecture', 'Technical architecture', 'Analytics', 'Search Ads'],
          challenge: 'Specialized telescopic masts and industrial mixers searched by strict engineering tolerances and load parameters.',
          solution: 'Implemented indexable parametric filtering by load, height, and operating environment.',
          impact: ['+140% high-intent queries from chief engineers', '5.4 pages per session average depth']
        },
        {
          id: 'rosatom',
          category: 'enterprise',
          categoryLabel: 'Enterprise • Finance & Medical',
          title: 'Rosatom Leasing & Vostok Med',
          metric: 'Enterprise Standards & Reliability',
          summary:
            'Search architecture, deep technical diagnostics, and digital touchpoint optimization for large corporate and medical institutions.',
          stack: ['Enterprise Audit', 'Security & Speed', 'CRO', 'Data Analytics'],
          challenge: 'Strict compliance, security, and accuracy requirements across complex financial and clinical offerings.',
          solution: 'Executed comprehensive technical audits, resolved crawl bottlenecks, and established executive KPI dashboards.',
          impact: ['100% compliance with enterprise standards', 'Sustained visibility across priority verticals']
        }
      ]
    },
    pricing: {
      eyebrow: 'FORMATS',
      title: 'How work on AI Visibility begins',
      subtitle: 'From a map of your presence in answers to an ongoing practice. Three clear formats.',
      cta: 'Discuss a format',
      plans: [
        {
          name: 'AI Visibility Map',
          badge: 'FIRST STEP',
          price: 'From ₪4,500',
          period: '10–14 days',
          desc: 'We read what systems currently answer about the company and the category, and collect the questions where you are missing.',
          features: [
            'A read of ChatGPT, Gemini, Perplexity, and AI Overviews',
            'The questions a client uses to choose',
            'Where the brand is named, confused, or absent',
            'Languages: HE, EN, and RU',
            'A first-queue plan'
          ],
          highlighted: false
        },
        {
          name: 'Presence Build',
          badge: 'CORE FORMAT',
          price: 'From ₪14,000',
          period: '3–6 weeks',
          desc: 'We assemble the company description, answers to the priority questions, and the structure AI systems can use.',
          features: [
            'An entity frame: company, offers, proof',
            'Answer pages for the priority questions',
            'Alignment across HE / EN / RU',
            'AEO, GEO, and AI Search as one build',
            'Handover to the client team'
          ],
          highlighted: true
        },
        {
          name: 'AI Visibility Practice',
          badge: 'ONGOING',
          price: 'From ₪6,500',
          period: 'per month • dedicated team',
          desc: 'We keep the presence alive: new questions, new system wording, edits, and observation.',
          features: [
            'A monthly reading of the answers',
            'New questions and updated pages',
            'AEO, GEO, and AI Search in one loop',
            'A report of where the brand is heard',
            'A direct line, reply within 15 minutes'
          ],
          highlighted: false
        }
      ]
    },
    insights: {
      eyebrow: 'NOTES',
      title: 'How visibility inside AI answers is built',
      articles: [
        {
          tag: 'ARCHITECTURE',
          readTime: '6 min read',
          title: 'Before the First URL: Designing Information Architecture',
          summary:
            'Why a company’s clarity is decided before page design, and how a map of questions shapes what systems can say about you.'
        },
        {
          tag: 'B2B AUTHORITY',
          readTime: '5 min read',
          title: 'Why Standard Case Studies Fail for Manufacturing Companies',
          summary:
            'Chief engineers ignore fluff. How to structure technical tolerances, compliance certifications, and ROI proof that closes B2B deals.'
        },
        {
          tag: 'AI SEARCH / GEO',
          readTime: '7 min read',
          title: 'Migrating from WordPress to Next.js in the Era of ChatGPT & Google AI',
          summary:
            'How clean SSR rendering, entity Schema.org, and sub-100ms TTFB directly govern LLM citations and generative search visibility.'
        }
      ]
    },
    reviews: {
      eyebrow: 'VERIFIED GOOGLE REVIEWS',
      title: 'Trusted by founders, clinic directors & B2B leaders',
      ratingText: '5.0 out of 5 based on verified Google client reviews',
      items: [
        {
          author: 'Eva Severin',
          role: 'Google Review • Verified Client',
          text: 'Professional and systematic approach. The team dives deep into business specifics—everything is transparent, on schedule, and delivers measurable lead growth.'
        },
        {
          author: 'Marina Zorina',
          role: 'Google Review • Verified Client',
          text: 'Outstanding work on site architecture and search promotion. You immediately feel decades of analytics mastery—every decision is backed by data.'
        },
        {
          author: 'Elena Zinovyeva',
          role: 'Google Review • Verified Client',
          text: 'Thrilled with the partnership! They rebuilt our ad funnels and improved site performance, driving a noticeable conversion lift within the very first months.'
        },
        {
          author: 'Roman Zavalin',
          role: 'Google Review • Verified Client',
          text: 'Rare agency that thinks beyond clicks to the underlying architecture and unit economics of the entire business. Highly recommended for complex B2B.'
        }
      ]
    },
    footer: {
      ctaTitle: 'Show up in the answers your clients are already receiving.',
      ctaSubtitle:
        'Tell us what the company does. Within 24 hours we will say which answers already ask for you, and where AI Visibility starts.',
      directLabel: 'Direct Architect Line (Israel):',
      accessibility: 'Accessibility Statement (הצהרת נגישות)',
      privacy: 'Privacy Policy',
      rights: '© 2026 Neolines Digital Architecture. All rights reserved.'
    },
    modal: {
      title: 'Discuss AI Visibility',
      subtitle: 'Direct response via WhatsApp or Telegram within 15 minutes during business hours.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex',
      urlLabel: 'Current Website URL',
      urlPlaceholder: 'https://your-company.co.il',
      contactLabel: 'Phone (WhatsApp) or Telegram',
      contactPlaceholder: '053-000-00-00 or @username',
      goalLabel: 'Primary Objective',
      goals: [
        'See where the company already appears in answers',
        'Build AI Visibility: AEO, GEO, and AI Search',
        'A presence strategy in HE, EN, and RU',
        'An ongoing AI Visibility practice'
      ],
      submit: 'Get Architecture Breakdown',
      successTitle: 'Audit Request Received',
      successText: 'We have initiated a preliminary technical diagnostic of your domain and will reach out shortly.'
    }
  },

  he: {
    dir: 'rtl',
    langName: 'עב',
    badge: 'AI VISIBILITY • תשובות במערכות AI • סביבת חיפוש חדשה',
    nav: {
      solutions: 'פתרונות',
      cases: 'פרויקטים',
      pricing: 'מסלולים',
      insights: 'תובנות',
      reviews: 'ביקורות',
      cta: 'אבחון טכני לאתר',
      responsePill: 'מענה תוך 15 דק׳'
    },
    hero: {
      titleLine1: 'נראות עסקית במקום',
      titleLine2: 'שבו עכשיו שואלים.',
      subtitle:
        'AI Visibility הוא תחום בפני עצמו. כך עסק נוכח בתשובות של ChatGPT, Gemini, Perplexity ו-Google AI Overviews. אדם שואל מערכת ומקבל תשובה. Neolines דואגת שהעסק שלכם יהיה בתוך התשובה הזו.',
      primaryCta: 'לדבר על AI Visibility',
      secondaryCta: 'לפתוח את התחום',
      secondaryHref: '/he/ai-visibility/',
      metrics: [
        { value: '5 פרקטיקות', label: 'התחום, AEO, GEO, AI Search ואסטרטגיה' },
        { value: '4 סביבות', label: 'ChatGPT, Gemini, Perplexity, AI Overviews' },
        { value: 'HE / EN / RU', label: 'תשובות בשפת הלקוח' },
        { value: '20+ שנים', label: 'מערכות דיגיטליות לעסקים' }
      ],
      panel: {
        file: 'ai-visibility-map.tsx',
        badge: 'שכבת התשובות',
        absentLabel: 'העסק לא בתשובה',
        absentValue: 'השאלה כבר נשאלת',
        presentLabel: 'AI VISIBILITY',
        presentValue: 'המותג נקרא ומובן',
        tiles: [
          { label: 'איפה שואלים', value: 'ChatGPT · Gemini' },
          { label: 'וגם', value: 'Perplexity · Overviews' },
          { label: 'שפות', value: 'HE / EN / RU' },
          { label: 'קו', value: '053-897-48-02' }
        ]
      }
    },
    bento: {
      eyebrow: 'התחום',
      title: 'AI Visibility הוא שדה נראות חדש, לא הערה בשולי ערוץ ישן',
      subtitle:
        'חמישה עמודים, כיוון אחד. קודם המסגרת, ואחר כך ארבע פרקטיקות: התשובה, מערכות גנרטיביות, בניית הנוכחות והאסטרטגיה.',
      items: [
        {
          id: 'visibility',
          href: '/he/ai-visibility/',
          tag: 'הכיוון',
          title: 'AI Visibility',
          desc: 'איך עסק נוכח בסביבת החיפוש החדשה: כשהשאלה הולכת למערכת, ולא לרשימת קישורים.',
          bullets: ['תשובה, לא פס קישורים', 'שפת הלקוח: HE, EN, RU', 'פרקטיקה והיקף משלה'],
          span: 'lg:col-span-2'
        },
        {
          id: 'aeo',
          href: '/he/ai-visibility/answer-engine-optimization/',
          tag: 'AEO',
          title: 'Answer Engine Optimization',
          desc: 'החברה עצמה הופכת לתשובה: לשאלה מסוימת, בשפה ברורה, עם משהו שהמערכת יכולה להישען עליו.',
          bullets: ['מפת שאלות', 'התשובה כיחידת משמעות', 'מקורות בתוך התשובה'],
          span: 'lg:col-span-1'
        },
        {
          id: 'geo',
          href: '/he/ai-visibility/generative-engine-optimization/',
          tag: 'GEO',
          title: 'Generative Engine Optimization',
          desc: 'איך ChatGPT, Gemini, Perplexity ו-AI Overviews מתארים את המותג כשהם מרכיבים את התשובה בעצמם.',
          bullets: ['ChatGPT, Gemini, Perplexity', 'Google AI Overviews', 'תיאור אחד של החברה'],
          span: 'lg:col-span-1'
        },
        {
          id: 'search',
          href: '/he/ai-visibility/ai-search-optimization/',
          tag: 'AI SEARCH',
          title: 'AI Search Optimization',
          desc: 'הבנייה המעשית: ישויות, עמודים ושפות שדרכם המערכות מבינות מי אתם ומה אתם מציעים.',
          bullets: ['ישויות וקשרים', 'עמודים לשאלות', 'מעקב אחרי התשובות'],
          span: 'lg:col-span-1'
        },
        {
          id: 'research',
          href: '/he/ai-visibility/research-and-strategy/',
          tag: 'RESEARCH',
          title: 'Research & Strategy',
          desc: 'קודם התמונה: איפה המותג כבר מופיע בתשובות, אילו שאלות מכריעות את הבחירה, ואיזו תוכנית נובעת מזה.',
          bullets: ['קריאת התשובות היום', 'שאלות שמביאות לקוח', 'תוכנית נוכחות'],
          span: 'lg:col-span-1'
        }
      ]
    },
    cases: {
      eyebrow: 'פרויקטים נבחרים',
      title: 'ארכיטקטורות מוכחות שפותרות אתגרים עסקיים מורכבים',
      subtitle: 'פרויקטי דגל של Neolines בתחומי הרפואה, התעשייה, חלקי החילוף והמגזר העסקי.',
      filters: [
        { id: 'all', label: 'כל הפרויקטים' },
        { id: 'medical', label: 'רפואה' },
        { id: 'ecommerce', label: 'איקומרס ורכב' },
        { id: 'industrial', label: 'תעשייה ו-B2B' },
        { id: 'enterprise', label: 'אנטרפרייז' }
      ],
      inspectBtn: 'ניתוח ארכיטקטורה',
      items: [
        {
          id: 'tunitsky',
          category: 'medical',
          categoryLabel: 'רפואה • ישראל',
          title: 'מרפאת ד״ר סרגיי טוניצקי',
          metric: '3 שפות • +185% פניות רלוונטיות',
          summary:
            'פלטפורמה רפואית תלת-לשונית (עברית / רוסית / אנגלית), ארכיטקטורה קלינית וקמפיינים ממוקדים ב-Google ו-Meta.',
          stack: ['Next.js', 'RTL Hebrew', 'Medical Schema', 'Google & Meta Ads'],
          challenge: 'איחוד שלוש שפות כולל עברית RTL מלאה למערכת רפואית מהירה ואמינה העומדת בסטנדרטים מחמירים.',
          solution: 'תכנון טקסונומיית טיפולים נקייה, הטמעת סכמות רופאים ומרפאה, ומסלולי פנייה מהירים בוואטסאפ.',
          impact: ['צמיחה של פי 2.8 בתנועה האורגנית בעברית וברוסית', 'ירידה של 34% בעלות לליד רפואי איכותי', 'ציון מהירות 99/100']
        },
        {
          id: 'jeep-part',
          category: 'ecommerce',
          categoryLabel: 'איקומרס • חלקי חילוף',
          title: 'Jeep Part — חנות חלקי חילוף לרכב',
          metric: '15,000+ מק״טים • ניטור מחירים',
          summary:
            'שדרוג קטלוג ענק לממשק מהיר, מערכת ניטור מחירי מתחרים אוטומטית ודפי נחיתה מותאמים לדגמי רכב.',
          stack: ['Next.js Frontend', 'Price Intelligence', 'Technical architecture', 'Merchant Center'],
          challenge: 'סינון איטי באלפי מק״טים ושחיקת רווחיות עקב מעקב ידני אחר מחירי השוק.',
          solution: 'פיתוח חיפוש מהיר לפי מק״ט ודגם, חיבור מערכת השוואת מחירים ובניית היררכיית דפים מאונדקסת.',
          impact: ['האצת טעינת דפי מוצר פי 4.2', '+62% עלייה בעסקאות מאורגני ו-Google Shopping', 'תמחור דינמי מבוסס נתונים']
        },
        {
          id: 'laser-made',
          category: 'industrial',
          categoryLabel: 'ייצור • B2B + B2C',
          title: 'Laser Made — מפעל ייצור וחיתוך',
          metric: 'ארכיטקטורה כפולה B2B ו-B2C',
          summary:
            'פלטפורמה היברידית המפרידה בין לקוחות תעשייתיים סיטונאיים לרוכשים פרטיים ללא קניבליזציה של תנועה.',
          stack: ['Hybrid Architecture', 'B2B Funnels', 'Semantic Core', 'Google Ads'],
          challenge: 'ערבוב בין מכרזים תעשייתיים להזמנות קטנות פגע באיכות הלידים והעמיס על צוות ההנדסה.',
          solution: 'בניית שני מסלולי משתמש נפרדים עם מחשבוני כמויות ל-B2B ורכישה מהירה ל-B2C.',
          impact: ['עלייה של 48% בשווי הזמנת B2B ממוצעת', '6.4% יחס המרה לבקשות הצעת מחיר', 'שקיפות מלאה ב-CRM']
        },
        {
          id: 'alumatrix',
          category: 'industrial',
          categoryLabel: 'תעשייה • B2B',
          title: 'מפעלי Alumatrix & Grosstek',
          metric: 'יצירת לידים לתעשיית הבנייה',
          summary:
            'אדריכלות טכנית, כתיבה הנדסית ולכידת ביקוש מחברות בנייה וקבלני חיפוי חזיתות.',
          stack: ['Industrial content', 'Technical Content', 'B2B Lead Gen', 'CRM Integration'],
          challenge: 'מחזורי מכירה ארוכים בענף הבנייה ותחרות גבוהה בין יצרני לוחות אלומיניום מרוכבים.',
          solution: 'הקמת מרכזי מפרטים טכניים, תקני בטיחות אש ומחשבוני צריכת חומרים למהנדסים.',
          impact: ['דירוג בטופ-3 בביטויי מפתח תעשייתיים', 'זרם קבוע של פניות מקבלנים ראשיים', 'הפחתת התלות במכירות קרות']
        },
        {
          id: 'pnevmomachta',
          category: 'industrial',
          categoryLabel: 'הנדסה כבדה • B2B',
          title: 'Pnevmomachta ומפעל MIKS',
          metric: 'ציוד הנדסי מורכב',
          summary:
            'ארגון קטלוגים הנדסיים, אופטימיזציה למפרטים טכניים וגיוס לקוחות מהתעשייה הכבדה.',
          stack: ['Information Architecture', 'Technical architecture', 'Analytics', 'Search Ads'],
          challenge: 'ציוד ייעודי שמהנדסים מחפשים לפי עומסים, גבהים ופרמטרים טכניים מדויקים.',
          solution: 'הטמעת סינון פרמטרי מאונדקס לפי עומס, גובה וסביבת עבודה.',
          impact: ['+140% פניות איכותיות ממהנדסים ומנהלי רכש', '5.4 דפים לביקור בממוצע']
        },
        {
          id: 'rosatom',
          category: 'enterprise',
          categoryLabel: 'אנטרפרייז • פיננסים ורפואה',
          title: 'Rosatom Leasing & Vostok Med',
          metric: 'סטנדרטים ארגוניים ואמינות',
          summary:
            'ארכיטקטורת חיפוש, אבחון טכני עמוק ואופטימיזציה של נקודות מגע דיגיטליות לארגונים גדולים.',
          stack: ['Enterprise Audit', 'Security & Speed', 'CRO', 'Data Analytics'],
          challenge: 'דרישות מחמירות של אבטחת מידע, יציבות ודיוק בהצגת מוצרים פיננסיים ורפואיים.',
          solution: 'ביצוע ביקורות טכניות מקיפות, פתרון צווארי בקבוק באינדוקס והקמת דשבורדים ניהוליים.',
          impact: ['עמידה מלאה ברגולציה וסטנדרטים ארגוניים', 'צמיחה עקבית בנראות הדיגיטלית']
        }
      ]
    },
    pricing: {
      eyebrow: 'פורמטים',
      title: 'איך מתחילה עבודה על AI Visibility',
      subtitle: 'ממפת נוכחות בתשובות ועד פרקטיקה מתמשכת. שלושה פורמטים ברורים.',
      cta: 'לדבר על פורמט',
      plans: [
        {
          name: 'מפת AI Visibility',
          badge: 'הצעד הראשון',
          price: 'החל מ-₪4,500',
          period: '10–14 ימים',
          desc: 'קוראים מה המערכות עונות היום על החברה ועל התחום, ואוספים את השאלות שבהן אתם חסרים.',
          features: [
            'קריאה של ChatGPT, Gemini, Perplexity ו-AI Overviews',
            'השאלות שבהן לקוח בוחר',
            'איפה המותג נקרא, מתבלבל או נעדר',
            'שפות: HE, EN ו-RU',
            'תוכנית לתור הראשון'
          ],
          highlighted: false
        },
        {
          name: 'בניית נוכחות',
          badge: 'הפורמט המרכזי',
          price: 'החל מ-₪14,000',
          period: '3–6 שבועות',
          desc: 'מרכיבים את תיאור החברה, תשובות לשאלות המרכזיות ומבנה שמערכות AI יכולות להשתמש בו.',
          features: [
            'מסגרת ישויות: חברה, הצעות, הוכחות',
            'עמודי תשובה לשאלות בעדיפות',
            'התאמה בין HE / EN / RU',
            'AEO, GEO ו-AI Search כבנייה אחת',
            'מסירה לצוות הלקוח'
          ],
          highlighted: true
        },
        {
          name: 'פרקטיקת AI Visibility',
          badge: 'המשך',
          price: 'החל מ-₪6,500',
          period: 'לחודש • צוות ייעודי',
          desc: 'שומרים את הנוכחות חיה: שאלות חדשות, ניסוחים חדשים של המערכות, תיקונים ומעקב.',
          features: [
            'קריאה חודשית של התשובות',
            'שאלות חדשות ועדכון עמודים',
            'AEO, GEO ו-AI Search בלולאה אחת',
            'דיווח: איפה המותג נשמע',
            'קו ישיר, מענה תוך 15 דקות'
          ],
          highlighted: false
        }
      ]
    },
    insights: {
      eyebrow: 'הערות',
      title: 'איך נבנית נראות בתוך תשובות AI',
      articles: [
        {
          tag: 'ארכיטקטורה',
          readTime: '6 דק׳ קריאה',
          title: 'לפני ה-URL הראשון: איך מתכננים ארכיטקטורת מידע לאתר',
          summary:
            'למה הבהירות של החברה נקבעת לפני עיצוב העמודים, ואיך מפת שאלות קובעת מה מערכות יוכלו לומר עליכם.'
        },
        {
          tag: 'תוכן B2B',
          readTime: '5 דק׳ קריאה',
          title: 'למה מקרי בוחן גנריים נכשלים בחברות תעשייה וייצור',
          summary:
            'מהנדסים ומנהלי רכש לא קונים סיסמאות. איך מציגים מפרטים טכניים, תקנים וכלכלת הטמעה שסוגרת עסקאות.'
        },
        {
          tag: 'AI SEARCH / GEO',
          readTime: '7 דק׳ קריאה',
          title: 'מעבר מ-WordPress ל-Next.js בעידן ChatGPT ו-Google AI',
          summary:
            'איך רינדור נקי, סכמות ישויות וזמן תגובה של מתחת ל-100ms משפיעים ישירות על הופעת העסק בתשובות AI.'
        }
      ]
    },
    reviews: {
      eyebrow: 'ביקורות מאומתות ב-GOOGLE',
      title: 'האמון של בעלי עסקים ומנהלי שיווק',
      ratingText: '5.0 מתוך 5 על בסיס ביקורות לקוחות מאומתות בגוגל',
      items: [
        {
          author: 'Eva Severin',
          role: 'ביקורת Google • לקוחה מאומתת',
          text: 'גישה מקצועית ושיטתית לעבודה. הצוות צולל לעומק הצרכים העסקיים — הכל שקוף, מדויק בזמנים ומביא לתוצאות אמיתיות בפניות.'
        },
        {
          author: 'Marina Zorina',
          role: 'ביקורת Google • לקוחה מאומתת',
          text: 'עבודה מצוינת על ארכיטקטורת האתר והקידום. מרגישים מיד ניסיון של שנים באנליטיקה — כל החלטה מגובה בנתונים.'
        },
        {
          author: 'Elena Zinovyeva',
          role: 'ביקורת Google • לקוחה מאומתת',
          text: 'מרוצים מאוד משיתוף הפעולה! בנו מחדש את משפכי הפרסום ושיפרו את ביצועי האתר, אחוזי ההמרה עלו כבר בחודשים הראשונים.'
        },
        {
          author: 'Roman Zavalin',
          role: 'ביקורת Google • לקוח מאומת',
          text: 'מקרה נדיר של שותף שחושב מעבר לקליקים — על הארכיטקטורה והכלכלה של כל העסק. מומלץ בחום לפרויקטי B2B מורכבים.'
        }
      ]
    },
    footer: {
      ctaTitle: 'להופיע בתשובות שהלקוחות שלכם כבר מקבלים.',
      ctaSubtitle:
        'ספרו במה החברה עוסקת. תוך 24 שעות נגיד באילו תשובות כבר מחפשים אתכם, ומאיפה מתחילים AI Visibility.',
      directLabel: 'קו ישיר לארכיטקט הראשי (ישראל):',
      accessibility: 'הצהרת נגישות',
      privacy: 'מדיניות פרטיות',
      rights: '© 2026 Neolines Digital Architecture. כל הזכויות שמורות.'
    },
    modal: {
      title: 'לדבר על AI Visibility',
      subtitle: 'מענה ישיר בוואטסאפ או בטלגרם תוך 15 דקות בשעות הפעילות.',
      nameLabel: 'שם מלא',
      namePlaceholder: 'אלכס',
      urlLabel: 'כתובת האתר הנוכחי',
      urlPlaceholder: 'https://your-company.co.il',
      contactLabel: 'טלפון (WhatsApp) או טלגרם',
      contactPlaceholder: '053-000-00-00',
      goalLabel: 'מטרה עיקרית',
      goals: [
        'לראות איפה החברה כבר מופיעה בתשובות',
        'לבנות AI Visibility: AEO, GEO ו-AI Search',
        'אסטרטגיית נוכחות ב-HE, EN ו-RU',
        'פרקטיקה מתמשכת של AI Visibility'
      ],
      submit: 'קבל ניתוח ארכיטקטורה',
      successTitle: 'הפנייה התקבלה בהצלחה',
      successText: 'התחלנו בבדיקה טכנית ראשונית של הדומיין שלכם וניצור קשר בהקדם.'
    }
  }
};

export type SiteContent = (typeof CONTENT)[Locale]
