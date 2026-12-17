process.env.PAYLOAD_DB_PUSH = 'false'

import { getPayload } from 'payload'

import { NAVIGATION } from '../../src/config/navigation'
import config from '../../src/payload.config'

type Locale = 'en' | 'ru' | 'he'

const h2 = (text: string) => `<h2>${text}</h2>`
const p = (text: string) => `<p>${text}</p>`
const ul = (items: string[]) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`

type Page = {
  locale: Locale
  slug: string
  path: string
  title: string
  h1: string
  summary: string
  description: string
  coverUrl: string
  html: string
  parentSlug?: string
}

const covers: Record<string, string> = {
  hub: '/media/covers/cover-ai-visibility.jpg',
  'ai-visibility': '/media/covers/cover-ai-visibility.jpg',
  aeo: '/media/covers/cover-aeo.jpg',
  'answer-engine-optimization': '/media/covers/cover-aeo.jpg',
  geo: '/media/covers/cover-geo.jpg',
  'generative-engine-optimization': '/media/covers/cover-geo.jpg',
  search: '/media/covers/cover-ai-search.jpg',
  'ai-search-optimization': '/media/covers/cover-ai-search.jpg',
  strategy: '/media/covers/cover-ai-strategy.jpg',
  'research-and-strategy': '/media/covers/cover-ai-strategy.jpg',
}

function pagesFor(locale: Locale, prefix: '' | '/ru' | '/he', copy: Omit<Page, 'locale' | 'path' | 'coverUrl'>[], coverOf: Record<string, string>): Page[] {
  return copy.map((page) => ({
    ...page,
    locale,
    path: `${prefix}/ai-visibility/${page.slug === 'ai-visibility' ? '' : `${page.slug}/`}`,
    coverUrl: coverOf[page.slug] || coverOf.hub,
  }))
}

const en = pagesFor('en', '', [
  {
    slug: 'ai-visibility',
    title: 'AI Visibility',
    h1: 'AI Visibility',
    summary: 'AI Visibility is how a business is present when people ask an AI system and receive an answer, instead of scanning a list of links.',
    description: 'Neolines builds AI Visibility as its own discipline: presence in ChatGPT, Gemini, Perplexity, and Google AI Overviews.',
    html: [
      h2('A new place where a business is either present or absent'),
      p('People ask ChatGPT, Gemini, Perplexity, and Google AI Overviews the questions they used to type into a search box. The system answers in a paragraph, a comparison, or a short recommendation. The company is either inside that answer or it is not part of the conversation.'),
      p('AI Visibility is the work of being in that conversation. It is not a note attached to an older channel. It is a separate field of digital visibility: how a business is named, described, and chosen when the answer is composed by an AI system.'),
      h2('What the client actually meets'),
      p('The client no longer has to open ten pages to assemble a picture. The system assembles it. It decides which company is relevant, which offer fits, and which name is worth saying out loud. If the description of the company is thin, mixed with another brand, or missing in the client’s language, the answer moves on.'),
      ul([
        'ChatGPT, Gemini, and Perplexity as places where a recommendation is spoken',
        'Google AI Overviews as the answer that sits above the familiar results',
        'Hebrew, English, and Russian as three separate conversations, not one text copied three times',
      ]),
      h2('Five pages, one direction'),
      p('The direction has a frame and four practices. The frame is this page. The practices are how the work is done.'),
      ul([
        '<a href="/ai-visibility/answer-engine-optimization/">Answer Engine Optimization (AEO)</a> — the company becomes the answer to a specific question.',
        '<a href="/ai-visibility/generative-engine-optimization/">Generative Engine Optimization (GEO)</a> — how generative systems describe the brand when they write the answer themselves.',
        '<a href="/ai-visibility/ai-search-optimization/">AI Search Optimization</a> — the entities, pages, and languages systems use to understand the company.',
        '<a href="/ai-visibility/research-and-strategy/">AI Visibility Research &amp; Strategy</a> — the current picture of answers, and the plan that follows from it.',
      ]),
      h2('Who this is for'),
      p('For companies whose clients already ask systems for a clinic, a manufacturer, a service, or a product, and expect a name in return. For teams that want the brand to be understood the same way in Hebrew, English, and Russian. For owners who can feel that the list of links is no longer the whole environment.'),
      h2('How Neolines works'),
      p('We start with the answers that already exist: what is said about the company, the category, and the competitors. From that picture we choose the questions that decide a purchase, build the description and the pages those questions need, and keep watching as the systems change their wording. AEO, GEO, and AI Search stay one practice, not three unrelated tasks.'),
    ].join(''),
  },
  {
    slug: 'answer-engine-optimization',
    parentSlug: 'ai-visibility',
    title: 'Answer Engine Optimization (AEO)',
    h1: 'Answer Engine Optimization (AEO)',
    summary: 'AEO makes the company the answer to a real question: clear, complete, and usable by the system that is speaking to the client.',
    description: 'Answer Engine Optimization is the Neolines practice of turning priority client questions into answers a business can own.',
    html: [
      h2('The answer is now the unit of visibility'),
      p('An answer engine does not hand the client a pile of pages and walk away. It speaks. AEO is the practice of making that speech include your company, on the question the client actually asked.'),
      p('A question has a shape. “Who manufactures ventilated facades in Israel?”, “Which clinic treats this condition in Haifa?”, “What should a plant manager check before ordering a laser-cut batch?” Each of these is an answer someone will hear. AEO builds that answer so the company is the natural subject of it.'),
      h2('What we build'),
      ul([
        'A map of the questions that lead to an enquiry, in Hebrew, English, and Russian',
        'An answer for each priority question: direct, specific, and long enough to be useful',
        'The proof inside the answer — a fact, a process, a constraint, a name — so the system has something solid to carry',
        'A consistent way the company introduces itself, so one answer does not contradict the next',
      ]),
      h2('How an answer earns its place'),
      p('Systems prefer an answer they can trust and repeat. Trust here is concrete. The company is named. The offer is bounded. The language matches the question. A Hebrew question receives a Hebrew answer, not a translation left in the corner of an English page.'),
      p('AEO sits next to GEO and AI Search. GEO watches how generative systems retell the brand. AI Search keeps the underlying entities and pages coherent. AEO is the sentence the client hears.'),
      h2('Where this leads'),
      p('The work starts from <a href="/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>, which shows which questions already produce an answer without you. It continues on this page’s questions until the priority answers belong to the company. The whole direction is described on <a href="/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
  {
    slug: 'generative-engine-optimization',
    parentSlug: 'ai-visibility',
    title: 'Generative Engine Optimization (GEO)',
    h1: 'Generative Engine Optimization (GEO)',
    summary: 'GEO is how a brand is described inside ChatGPT, Gemini, Perplexity, and Google AI Overviews when those systems write the answer themselves.',
    description: 'Generative Engine Optimization shapes the way AI systems recount a company, its offers, and its proof.',
    html: [
      h2('The system writes the paragraph'),
      p('Generative systems do not point and stay quiet. They compose. They choose a few companies, a few claims, and a tone, then hand the client a finished explanation. GEO is the practice of being described correctly inside that explanation.'),
      p('ChatGPT, Gemini, Perplexity, and Google AI Overviews each have their own way of speaking. One compares. One summarises. One answers as if it already knows the market. GEO treats them as four rooms of the same house: the brand should be recognisable in every room, in the language the client used.'),
      h2('What “described correctly” means'),
      ul([
        'The company name, the category, and the geography are stable',
        'The offer is the real offer, not a neighbouring service the system guessed',
        'Proof travels with the description: years, process, materials, languages, a concrete way of working',
        'Hebrew, English, and Russian descriptions agree with each other',
      ]),
      h2('The material generative systems draw on'),
      p('A system retells what it can assemble. GEO puts a clear, repeated, specific account of the company where that assembly happens: on the pages that define who you are, on the answers to the questions clients ask, and in the facts that do not change from one language to the next.'),
      p('This is the generative half of AI Visibility. <a href="/ai-visibility/answer-engine-optimization/">AEO</a> shapes the answer to one question. <a href="/ai-visibility/ai-search-optimization/">AI Search Optimization</a> keeps the structure underneath. GEO keeps the portrait consistent when the system paints it in its own words.'),
      h2('The direction around it'),
      p('See the frame on <a href="/ai-visibility/">AI Visibility</a> and the plan that decides which portraits matter first on <a href="/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>.'),
    ].join(''),
  },
  {
    slug: 'ai-search-optimization',
    parentSlug: 'ai-visibility',
    title: 'AI Search Optimization',
    h1: 'AI Search Optimization',
    summary: 'AI Search Optimization is the build: entities, pages, and languages through which AI systems understand who the company is and what it offers.',
    description: 'AI Search Optimization assembles the structure AI systems use to recognise a business and speak about it.',
    html: [
      h2('Systems need a shape they can hold'),
      p('An AI system does not invent a company from a slogan. It holds entities: a name, a place, a set of offers, the people and proofs attached to them, and the questions those offers answer. AI Search Optimization is the work of making that shape explicit.'),
      p('When the shape is missing, the system borrows a neighbour. A clinic becomes “medical services”. A plant becomes “metalwork”. A precise offer dissolves into a category. The answer is then about someone else, or about no one in particular.'),
      h2('What we assemble'),
      ul([
        'The entity of the company: name, geography, languages, and the sentence that says what it actually does',
        'The entities of the offers, tied to the questions a client asks before an enquiry',
        'Pages that carry one subject each, so a system can lift a clean piece instead of a mixed page',
        'Hebrew, English, and Russian as parallel structures, including right-to-left reading where the client reads Hebrew',
        'A way to watch the answers and see when the shape has drifted',
      ]),
      h2('How it connects'),
      p('<a href="/ai-visibility/answer-engine-optimization/">AEO</a> writes the answer. <a href="/ai-visibility/generative-engine-optimization/">GEO</a> looks after the portrait the systems paint. AI Search Optimization is the frame they both stand on. Without it, a beautiful answer has nowhere to live, and a portrait has nothing stable to resemble.'),
      p('The order of the build comes from <a href="/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>: which entities are already understood, which are confused, and which are absent. The direction as a whole is <a href="/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
  {
    slug: 'research-and-strategy',
    parentSlug: 'ai-visibility',
    title: 'AI Visibility Research & Strategy',
    h1: 'AI Visibility Research & Strategy',
    summary: 'Research and strategy read the answers that already exist, name the questions that decide a choice, and turn that picture into a plan.',
    description: 'AI Visibility Research & Strategy is the Neolines starting picture: where the brand stands in AI answers, and what to build first.',
    html: [
      h2('Start from the answers, not from a template'),
      p('Before a page is written, we read what the systems already say. We ask the questions a client would ask, in Hebrew, English, and Russian, and we keep the answers. Some name the company. Some name a competitor. Some describe the category and leave every company out.'),
      p('That reading is the research. The strategy is the decision that follows: which questions are worth owning first, which description has to be corrected, and which practice — AEO, GEO, or AI Search — does the next piece of work.'),
      h2('What the picture contains'),
      ul([
        'The questions that precede an enquiry in this market',
        'The answers ChatGPT, Gemini, Perplexity, and Google AI Overviews give today',
        'Where the brand is named, where it is confused with another, and where it is missing',
        'The gaps between Hebrew, English, and Russian',
        'A first queue: what to build, in which language, and why that item is first',
      ]),
      h2('A plan the other practices can use'),
      p('Research without a queue is a stack of screenshots. Strategy without the other pages is a promise. This practice hands a queue to <a href="/ai-visibility/answer-engine-optimization/">Answer Engine Optimization</a>, <a href="/ai-visibility/generative-engine-optimization/">Generative Engine Optimization</a>, and <a href="/ai-visibility/ai-search-optimization/">AI Search Optimization</a>, and it comes back each cycle to see what the answers say now.'),
      p('The frame of the whole direction is on <a href="/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
], covers)

const ru = pagesFor('ru', '/ru', [
  {
    slug: 'ai-visibility',
    title: 'AI Visibility',
    h1: 'AI Visibility',
    summary: 'AI Visibility — это присутствие компании в ответе, который человек получает от AI-системы, а не в ленте ссылок.',
    description: 'Neolines выстраивает AI Visibility как отдельное направление: видимость в ChatGPT, Gemini, Perplexity и Google AI Overviews.',
    html: [
      h2('Новое место, где бизнес либо есть, либо его нет'),
      p('Люди задают ChatGPT, Gemini, Perplexity и обзорам Google AI те вопросы, которые раньше набирали в строке поиска. Система отвечает абзацем, сравнением или короткой рекомендацией. Компания либо внутри этого ответа, либо её в разговоре нет.'),
      p('AI Visibility — работа над тем, чтобы компания в этом разговоре была. Это не примечание к старому каналу. Это отдельное поле цифровой видимости: как бизнес называют, описывают и выбирают, когда ответ собирает AI-система.'),
      h2('С чем встречается клиент'),
      p('Клиенту больше не нужно открывать десять страниц, чтобы собрать картину. Систему просят собрать её. Она решает, какая компания уместна, какое предложение подходит и какое имя стоит произнести. Если описание компании тонкое, смешано с чужим брендом или отсутствует на языке клиента, ответ уходит дальше.'),
      ul([
        'ChatGPT, Gemini и Perplexity — места, где рекомендацию произносят вслух',
        'Google AI Overviews — ответ, который стоит над привычной выдачей',
        'Иврит, английский и русский — три отдельных разговора, а не один текст, скопированный трижды',
      ]),
      h2('Пять страниц одного направления'),
      p('У направления есть рамка и четыре практики. Рамка — эта страница. Практики — то, как делается работа.'),
      ul([
        '<a href="/ru/ai-visibility/answer-engine-optimization/">Answer Engine Optimization (AEO)</a> — компания становится ответом на конкретный вопрос.',
        '<a href="/ru/ai-visibility/generative-engine-optimization/">Generative Engine Optimization (GEO)</a> — как генеративные системы описывают бренд, когда пишут ответ сами.',
        '<a href="/ru/ai-visibility/ai-search-optimization/">AI Search Optimization</a> — сущности, страницы и языки, по которым системы понимают компанию.',
        '<a href="/ru/ai-visibility/research-and-strategy/">AI Visibility Research &amp; Strategy</a> — картина текущих ответов и план, который из неё следует.',
      ]),
      h2('Кому это нужно'),
      p('Компаниям, чьи клиенты уже спрашивают систему про клинику, производство, услугу или товар и ждут в ответ имя. Командам, которым важно, чтобы бренд одинаково понимали на иврите, английском и русском. Собственникам, которые видят, что список ссылок больше не вся среда.'),
      h2('Как работает Neolines'),
      p('Мы начинаем с ответов, которые уже существуют: что говорят о компании, о категории и о конкурентах. Из этой картины выбираем вопросы, которые решают обращение, собираем описание и страницы, которые этим вопросам нужны, и продолжаем смотреть, как системы меняют формулировки. AEO, GEO и AI Search остаются одной практикой, а не тремя несвязанными задачами.'),
    ].join(''),
  },
  {
    slug: 'answer-engine-optimization',
    parentSlug: 'ai-visibility',
    title: 'Answer Engine Optimization (AEO)',
    h1: 'Answer Engine Optimization (AEO)',
    summary: 'AEO делает компанию ответом на живой вопрос: ясным, полным и пригодным для системы, которая говорит с клиентом.',
    description: 'Answer Engine Optimization — практика Neolines: приоритетные вопросы клиента становятся ответами, которые принадлежат компании.',
    html: [
      h2('Ответ стал единицей видимости'),
      p('Система ответов не оставляет клиенту стопку страниц. Она говорит. AEO — практика, при которой в этой речи есть ваша компания, и именно на тот вопрос, который задали.'),
      p('У вопроса есть форма. «Кто в Израиле делает вентилируемые фасады?», «Какая клиника занимается этим в Хайфе?», «Что проверить руководителю цеха перед партией лазерной резки?» Каждый такой вопрос кто-то услышит как ответ. AEO собирает ответ так, чтобы его предметом была компания.'),
      h2('Что мы собираем'),
      ul([
        'Карту вопросов, которые ведут к обращению, на иврите, английском и русском',
        'Ответ на каждый приоритетный вопрос: прямой, конкретный и достаточный, чтобы им воспользоваться',
        'Опору внутри ответа — факт, процесс, ограничение, имя — чтобы системе было что нести дальше',
        'Один способ, которым компания представляется, чтобы ответы не спорили друг с другом',
      ]),
      h2('Как ответ занимает своё место'),
      p('Системы повторяют ответ, который можно удержать. Здесь это конкретика. Компания названа. Предложение ограничено. Язык совпадает с вопросом. Вопрос на иврите получает ответ на иврите, а не перевод, оставленный в углу английской страницы.'),
      p('AEO стоит рядом с GEO и AI Search. GEO смотрит, как генеративные системы пересказывают бренд. AI Search держит сущности и страницы цельными. AEO — это фраза, которую слышит клиент.'),
      h2('Куда это ведёт'),
      p('Работа начинается с <a href="/ru/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>: там видно, на какие вопросы ответ уже звучит без вас. Дальше приоритетные ответы становятся ответами компании. Рамка направления — на странице <a href="/ru/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
  {
    slug: 'generative-engine-optimization',
    parentSlug: 'ai-visibility',
    title: 'Generative Engine Optimization (GEO)',
    h1: 'Generative Engine Optimization (GEO)',
    summary: 'GEO — это то, как бренд описывают ChatGPT, Gemini, Perplexity и Google AI Overviews, когда они пишут ответ сами.',
    description: 'Generative Engine Optimization выстраивает портрет компании в ответах генеративных систем.',
    html: [
      h2('Абзац пишет система'),
      p('Генеративные системы не молча показывают ссылку. Они сочиняют. Выбирают несколько компаний, несколько утверждений и тон, затем отдают клиенту готовое объяснение. GEO — практика быть описанным верно внутри этого объяснения.'),
      p('У ChatGPT, Gemini, Perplexity и Google AI Overviews разная манера. Одна сравнивает. Другая сжимает. Третья отвечает так, будто уже знает рынок. GEO держит их как четыре комнаты одного дома: бренд должен узнаваться в каждой, на языке клиента.'),
      h2('Что значит «описан верно»'),
      ul([
        'Имя компании, категория и география устойчивы',
        'Предложение — то, которое вы реально делаете, а не соседняя услуга, которую система додумала',
        'Вместе с описанием едет опора: годы, процесс, материалы, языки, конкретный способ работы',
        'Описания на иврите, английском и русском согласованы',
      ]),
      h2('Из чего системы собирают пересказ'),
      p('Система пересказывает то, что может собрать. GEO кладёт ясный, повторяемый, конкретный рассказ о компании туда, где эта сборка происходит: на страницы, которые определяют, кто вы, в ответы на вопросы клиентов и в факты, которые не меняются от языка к языку.'),
      p('Это генеративная половина AI Visibility. <a href="/ru/ai-visibility/answer-engine-optimization/">AEO</a> формирует ответ на один вопрос. <a href="/ru/ai-visibility/ai-search-optimization/">AI Search Optimization</a> держит структуру под ним. GEO следит, чтобы портрет оставался собой, когда система пишет его своими словами.'),
      h2('Рядом в направлении'),
      p('Рамка — на странице <a href="/ru/ai-visibility/">AI Visibility</a>. Какие портреты делать первыми, решает <a href="/ru/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>.'),
    ].join(''),
  },
  {
    slug: 'ai-search-optimization',
    parentSlug: 'ai-visibility',
    title: 'AI Search Optimization',
    h1: 'AI Search Optimization',
    summary: 'AI Search Optimization — сборка: сущности, страницы и языки, по которым AI-системы понимают, кто компания и что она предлагает.',
    description: 'AI Search Optimization собирает структуру, по которой AI-системы узнают бизнес и говорят о нём.',
    html: [
      h2('Системе нужна форма, которую можно удержать'),
      p('AI-система не выдумывает компанию из слогана. Она держит сущности: имя, место, набор предложений, людей и доказательства рядом с ними, вопросы, на которые эти предложения отвечают. AI Search Optimization делает эту форму явной.'),
      p('Когда формы нет, система берёт соседа. Клиника становится «медицинскими услугами». Завод становится «металлообработкой». Точное предложение растворяется в категории. Ответ тогда про кого-то другого или ни про кого.'),
      h2('Что мы собираем'),
      ul([
        'Сущность компании: имя, география, языки и фраза о том, что она делает на самом деле',
        'Сущности предложений, привязанные к вопросам перед обращением',
        'Страницы с одним предметом, чтобы система поднимала цельный кусок, а не смешанный текст',
        'Иврит, английский и русский как параллельные структуры, с чтением справа налево там, где клиент читает на иврите',
        'Наблюдение за ответами: когда форма поплыла, это видно',
      ]),
      h2('Как это связано'),
      p('<a href="/ru/ai-visibility/answer-engine-optimization/">AEO</a> пишет ответ. <a href="/ru/ai-visibility/generative-engine-optimization/">GEO</a> следит за портретом, который рисуют системы. AI Search Optimization — каркас, на котором стоят оба. Без него ответу негде жить, а портрету не на что быть похожим.'),
      p('Порядок сборки задаёт <a href="/ru/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>: какие сущности уже поняты, какие перепутаны, каких нет. Всё направление — <a href="/ru/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
  {
    slug: 'research-and-strategy',
    parentSlug: 'ai-visibility',
    title: 'AI Visibility Research & Strategy',
    h1: 'AI Visibility Research & Strategy',
    summary: 'Исследование и стратегия читают ответы, которые уже есть, называют вопросы, решающие выбор, и превращают картину в план.',
    description: 'AI Visibility Research & Strategy — стартовая картина Neolines: где бренд стоит в ответах AI и что собирать первым.',
    html: [
      h2('Начинаем с ответов, а не с шаблона'),
      p('До того как написана страница, мы читаем, что системы уже говорят. Задаём вопросы так, как их задал бы клиент, на иврите, английском и русском, и сохраняем ответы. В одних названа компания. В других — конкурент. В третьих описана категория, и компаний в ней нет.'),
      p('Это чтение и есть исследование. Стратегия — решение следом: какие вопросы занимать первыми, какое описание исправлять и какая практика — AEO, GEO или AI Search — делает следующий кусок работы.'),
      h2('Что входит в картину'),
      ul([
        'Вопросы, которые в этом рынке стоят перед обращением',
        'Ответы ChatGPT, Gemini, Perplexity и Google AI Overviews на сегодня',
        'Где бренд назван, где его спутали с другим, где его нет',
        'Разрывы между ивритом, английским и русским',
        'Первая очередь: что собирать, на каком языке и почему это первое',
      ]),
      h2('План, которым пользуются остальные практики'),
      p('Исследование без очереди — пачка скриншотов. Стратегия без остальных страниц — обещание. Эта практика передаёт очередь в <a href="/ru/ai-visibility/answer-engine-optimization/">Answer Engine Optimization</a>, <a href="/ru/ai-visibility/generative-engine-optimization/">Generative Engine Optimization</a> и <a href="/ru/ai-visibility/ai-search-optimization/">AI Search Optimization</a>, а затем возвращается и смотрит, что ответы говорят теперь.'),
      p('Рамка направления — на странице <a href="/ru/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
], covers)

const he = pagesFor('he', '/he', [
  {
    slug: 'ai-visibility',
    title: 'AI Visibility',
    h1: 'AI Visibility',
    summary: 'AI Visibility הוא האופן שבו עסק נוכח בתשובה שמערכת AI נותנת, ולא ברשימת קישורים.',
    description: 'Neolines בונה AI Visibility כתחום עצמאי: נוכחות ב-ChatGPT, Gemini, Perplexity ו-Google AI Overviews.',
    html: [
      h2('מקום חדש שבו העסק נמצא או לא נמצא'),
      p('אנשים שואלים את ChatGPT, Gemini, Perplexity ו-Google AI Overviews את השאלות שפעם הקלידו בתיבת חיפוש. המערכת עונה בפסקה, בהשוואה או בהמלצה קצרה. החברה נמצאת בתוך התשובה, או שהיא לא חלק מהשיחה.'),
      p('AI Visibility הוא העבודה להיות בתוך השיחה הזו. זה לא הערה שמחוברת לערוץ ישן. זה שדה נפרד של נראות דיגיטלית: איך עסק נקרא, מתואר ונבחר כשמערכת AI מרכיבה את התשובה.'),
      h2('מה הלקוח פוגש'),
      p('הלקוח כבר לא צריך לפתוח עשרה עמודים כדי להרכיב תמונה. המערכת מרכיבה אותה. היא מחליטה איזו חברה רלוונטית, איזו הצעה מתאימה ואיזה שם שווה לומר. אם התיאור של החברה דק, מעורבב עם מותג אחר או חסר בשפת הלקוח, התשובה ממשיכה הלאה.'),
      ul([
        'ChatGPT, Gemini ו-Perplexity כמקומות שבהם המלצה נאמרת',
        'Google AI Overviews כתשובה שיושבת מעל התוצאות המוכרות',
        'עברית, אנגלית ורוסית כשלוש שיחות נפרדות, לא טקסט אחד שהועתק שלוש פעמים',
      ]),
      h2('חמישה עמודים, כיוון אחד'),
      p('לכיוון יש מסגרת וארבע פרקטיקות. המסגרת היא העמוד הזה. הפרקטיקות הן אופן העבודה.'),
      ul([
        '<a href="/he/ai-visibility/answer-engine-optimization/">Answer Engine Optimization (AEO)</a> — החברה הופכת לתשובה על שאלה מסוימת.',
        '<a href="/he/ai-visibility/generative-engine-optimization/">Generative Engine Optimization (GEO)</a> — איך מערכות גנרטיביות מתארות את המותג כשהן כותבות את התשובה בעצמן.',
        '<a href="/he/ai-visibility/ai-search-optimization/">AI Search Optimization</a> — הישויות, העמודים והשפות שדרכם המערכות מבינות את החברה.',
        '<a href="/he/ai-visibility/research-and-strategy/">AI Visibility Research &amp; Strategy</a> — תמונת התשובות הקיימת, והתוכנית שנולדת ממנה.',
      ]),
      h2('למי זה מיועד'),
      p('לחברות שהלקוחות שלהן כבר שואלים מערכת על מרפאה, מפעל, שירות או מוצר ומצפים לשם בתשובה. לצוותים שרוצים שהמותג יובן באותו אופן בעברית, באנגלית וברוסית. לבעלים שמרגישים שרשימת הקישורים כבר אינה כל הסביבה.'),
      h2('איך Neolines עובדת'),
      p('מתחילים מהתשובות שכבר קיימות: מה נאמר על החברה, על התחום ועל המתחרים. מהתמונה הזו בוחרים את השאלות שמכריעות פנייה, בונים את התיאור ואת העמודים שהשאלות האלה צריכות, וממשיכים לראות איך המערכות משנות ניסוח. AEO, GEO ו-AI Search נשארים פרקטיקה אחת.'),
    ].join(''),
  },
  {
    slug: 'answer-engine-optimization',
    parentSlug: 'ai-visibility',
    title: 'Answer Engine Optimization (AEO)',
    h1: 'Answer Engine Optimization (AEO)',
    summary: 'AEO הופך את החברה לתשובה על שאלה אמיתית: ברורה, שלמה, ושמישה למערכת שמדברת עם הלקוח.',
    description: 'Answer Engine Optimization היא פרקטיקת Neolines להפיכת שאלות הלקוח לתשובות שהעסק מחזיק.',
    html: [
      h2('התשובה היא יחידת הנראות'),
      p('מנוע תשובות לא משאיר ללקוח ערימת עמודים. הוא מדבר. AEO הוא הפרקטיקה שבה הדיבור הזה כולל את החברה שלכם, על השאלה שנשאלה באמת.'),
      p('לשאלה יש צורה. «מי מייצר חזיתות מאווררות בישראל?», «איזו מרפאה מטפלת בזה בחיפה?», «מה מנהל מפעל צריך לבדוק לפני סדרת חיתוך בלייזר?» כל אחת מאלה היא תשובה שמישהו ישמע. AEO בונה את התשובה כך שהחברה היא הנושא שלה.'),
      h2('מה אנחנו בונים'),
      ul([
        'מפת שאלות שמובילות לפנייה, בעברית, באנגלית וברוסית',
        'תשובה לכל שאלה בעדיפות: ישירה, ספציפית וארוכה מספיק כדי להיות שימושית',
        'הוכחה בתוך התשובה — עובדה, תהליך, מגבלה, שם — כדי שלמערכת יהיה על מה להישען',
        'דרך עקבית שבה החברה מציגה את עצמה, כדי שתשובה אחת לא תסתור את הבאה',
      ]),
      h2('איך תשובה תופסת את מקומה'),
      p('מערכות חוזרות על תשובה שאפשר להחזיק. כאן זה קונקרטי. החברה נקראת בשם. ההצעה תחומה. השפה תואמת את השאלה. שאלה בעברית מקבלת תשובה בעברית, לא תרגום שנשאר בפינת עמוד אנגלי.'),
      p('AEO יושב ליד GEO ו-AI Search. GEO עוקב אחרי האופן שבו מערכות גנרטיביות מספרות את המותג. AI Search שומר על ישויות ועמודים שלמים. AEO הוא המשפט שהלקוח שומע.'),
      h2('לאן זה מוביל'),
      p('העבודה מתחילה ב-<a href="/he/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>, שמראה על אילו שאלות כבר יש תשובה בלעדיכם. אחר כך התשובות בעדיפות שייכות לחברה. המסגרת של הכיוון נמצאת ב-<a href="/he/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
  {
    slug: 'generative-engine-optimization',
    parentSlug: 'ai-visibility',
    title: 'Generative Engine Optimization (GEO)',
    h1: 'Generative Engine Optimization (GEO)',
    summary: 'GEO הוא האופן שבו המותג מתואר בתוך ChatGPT, Gemini, Perplexity ו-Google AI Overviews כשהמערכות כותבות את התשובה בעצמן.',
    description: 'Generative Engine Optimization מעצב את הדיוקן של החברה בתשובות של מערכות גנרטיביות.',
    html: [
      h2('המערכת כותבת את הפסקה'),
      p('מערכות גנרטיביות לא מצביעות ושותקות. הן מחברות. הן בוחרות כמה חברות, כמה טענות וטון, ומוסרות ללקוח הסבר מוגמר. GEO הוא הפרקטיקה להיות מתוארים נכון בתוך ההסבר הזה.'),
      p('ל-ChatGPT, ל-Gemini, ל-Perplexity ול-Google AI Overviews יש אופן דיבור שונה. אחת משווה. אחת מקצרת. אחת עונה כאילו היא כבר מכירה את השוק. GEO מתייחס אליהן כאל ארבעה חדרים באותו בית: המותג צריך להיות מזוהה בכל חדר, בשפה שבה הלקוח שאל.'),
      h2('מה זאת אומרת «מתואר נכון»'),
      ul([
        'שם החברה, התחום והגיאוגרפיה יציבים',
        'ההצעה היא ההצעה האמיתית, לא שירות שכן שהמערכת ניחשה',
        'הוכחה נוסעת עם התיאור: שנים, תהליך, חומרים, שפות, דרך עבודה קונקרטית',
        'התיאורים בעברית, באנגלית וברוסית מסכימים זה עם זה',
      ]),
      h2('החומר שממנו המערכות מרכיבות סיפור'),
      p('מערכת מספרת מחדש את מה שהיא יכולה להרכיב. GEO מניח תיאור ברור, חוזר וספציפי של החברה במקום שבו ההרכבה קורית: בעמודים שמגדירים מי אתם, בתשובות לשאלות של לקוחות, ובעובדות שלא משתנות משפה לשפה.'),
      p('זה החצי הגנרטיבי של AI Visibility. <a href="/he/ai-visibility/answer-engine-optimization/">AEO</a> מעצב את התשובה לשאלה אחת. <a href="/he/ai-visibility/ai-search-optimization/">AI Search Optimization</a> שומר על המבנה שמתחת. GEO שומר על הדיוקן כשהמערכת מציירת אותו במילים שלה.'),
      h2('הכיוון סביבו'),
      p('המסגרת ב-<a href="/he/ai-visibility/">AI Visibility</a>. אילו דיוקנאות קודמים נקבע ב-<a href="/he/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>.'),
    ].join(''),
  },
  {
    slug: 'ai-search-optimization',
    parentSlug: 'ai-visibility',
    title: 'AI Search Optimization',
    h1: 'AI Search Optimization',
    summary: 'AI Search Optimization הוא הבנייה: ישויות, עמודים ושפות שדרכם מערכות AI מבינות מי החברה ומה היא מציעה.',
    description: 'AI Search Optimization מרכיב את המבנה שמערכות AI משתמשות בו כדי לזהות עסק ולדבר עליו.',
    html: [
      h2('למערכת צריך צורה שאפשר להחזיק'),
      p('מערכת AI לא ממציאה חברה מסיסמה. היא מחזיקה ישויות: שם, מקום, סט הצעות, האנשים וההוכחות לידן, והשאלות שההצעות עונות עליהן. AI Search Optimization הוא העבודה להפוך את הצורה הזו למפורשת.'),
      p('כשאין צורה, המערכת שואלת שכן. מרפאה הופכת ל«שירותים רפואיים». מפעל הופך ל«עיבוד מתכת». הצעה מדויקת נמסה לקטגוריה. התשובה אז עוסקת במישהו אחר, או באף אחד.'),
      h2('מה אנחנו מרכיבים'),
      ul([
        'ישות החברה: שם, גיאוגרפיה, שפות, והמשפט שאומר מה היא באמת עושה',
        'ישויות ההצעות, קשורות לשאלות שלפני פנייה',
        'עמודים עם נושא אחד, כדי שהמערכת תרים חלק נקי ולא עמוד מעורבב',
        'עברית, אנגלית ורוסית כמבנים מקבילים, כולל קריאה מימין לשמאל היכן שהלקוח קורא עברית',
        'מעקב אחרי התשובות, כדי לראות מתי הצורה זזה',
      ]),
      h2('איך זה מתחבר'),
      p('<a href="/he/ai-visibility/answer-engine-optimization/">AEO</a> כותב את התשובה. <a href="/he/ai-visibility/generative-engine-optimization/">GEO</a> שומר על הדיוקן שהמערכות מציירות. AI Search Optimization הוא המסגרת ששניהם עומדים עליה. בלעדיו לתשובה אין איפה לגור, ולדיוקן אין על מה להידמות.'),
      p('סדר הבנייה מגיע מ-<a href="/he/ai-visibility/research-and-strategy/">Research &amp; Strategy</a>: אילו ישויות כבר מובנות, אילו מבולבלות ואילו חסרות. כל הכיוון הוא <a href="/he/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
  {
    slug: 'research-and-strategy',
    parentSlug: 'ai-visibility',
    title: 'AI Visibility Research & Strategy',
    h1: 'AI Visibility Research & Strategy',
    summary: 'מחקר ואסטרטגיה קוראים את התשובות שכבר קיימות, נותנים שם לשאלות שמכריעות בחירה, והופכים את התמונה לתוכנית.',
    description: 'AI Visibility Research & Strategy היא תמונת הפתיחה של Neolines: איפה המותג עומד בתשובות AI, ומה לבנות קודם.',
    html: [
      h2('מתחילים מהתשובות, לא מתבנית'),
      p('לפני שנכתב עמוד, אנחנו קוראים מה המערכות כבר אומרות. שואלים את השאלות שלקוח היה שואל, בעברית, באנגלית וברוסית, ושומרים את התשובות. בחלקן החברה נקראת. בחלקן מתחרה. בחלקן מתואר התחום ואין בו אף חברה.'),
      p('הקריאה הזו היא המחקר. האסטרטגיה היא ההחלטה שאחריה: אילו שאלות שווה להחזיק קודם, איזה תיאור צריך תיקון, ואיזו פרקטיקה — AEO, GEO או AI Search — עושה את החלק הבא.'),
      h2('מה יש בתמונה'),
      ul([
        'השאלות שקודמות לפנייה בשוק הזה',
        'התשובות ש-ChatGPT, Gemini, Perplexity ו-Google AI Overviews נותנים היום',
        'איפה המותג נקרא, איפה הוא מתבלבל עם אחר, ואיפה הוא חסר',
        'הפערים בין עברית, אנגלית ורוסית',
        'תור ראשון: מה לבנות, באיזו שפה, ולמה זה ראשון',
      ]),
      h2('תוכנית ששאר הפרקטיקות יכולות להשתמש בה'),
      p('מחקר בלי תור הוא ערימת צילומי מסך. אסטרטגיה בלי שאר העמודים היא הבטחה. הפרקטיקה הזו מוסרת תור ל-<a href="/he/ai-visibility/answer-engine-optimization/">Answer Engine Optimization</a>, ל-<a href="/he/ai-visibility/generative-engine-optimization/">Generative Engine Optimization</a> ול-<a href="/he/ai-visibility/ai-search-optimization/">AI Search Optimization</a>, וחוזרת בכל מחזור לראות מה התשובות אומרות עכשיו.'),
      p('המסגרת של כל הכיוון נמצאת ב-<a href="/he/ai-visibility/">AI Visibility</a>.'),
    ].join(''),
  },
], covers)

const pages: Page[] = [...en, ...ru, ...he]

const frontCopy: Record<Locale, { metaTitle: string; metaDescription: string }> = {
  en: {
    metaTitle: 'Neolines — AI Visibility',
    metaDescription:
      'AI Visibility is its own discipline: how a business shows up in the answers of ChatGPT, Gemini, Perplexity, and Google AI Overviews.',
  },
  ru: {
    metaTitle: 'Neolines — AI Visibility',
    metaDescription:
      'AI Visibility — отдельное направление: присутствие компании в ответах ChatGPT, Gemini, Perplexity и Google AI Overviews.',
  },
  he: {
    metaTitle: 'Neolines — AI Visibility',
    metaDescription:
      'AI Visibility הוא תחום בפני עצמו: איך עסק נוכח בתשובות של ChatGPT, Gemini, Perplexity ו-Google AI Overviews.',
  },
}

const payload = await getPayload({ config })
const ids = new Map<string, number | string>()

for (const page of pages) {
  const existing = await payload.find({
    collection: 'services',
    where: { path: { equals: page.path } },
    limit: 1,
    depth: 0,
  })
  const data = {
    locale: page.locale,
    title: page.title,
    slug: page.slug,
    path: page.path,
    summary: page.summary,
    bodyHtml: page.html,
    coverUrl: page.coverUrl,
    publishedAt: new Date().toISOString(),
    seo: {
      metaTitle: page.title,
      metaDescription: page.description,
      h1: page.h1,
      canonical: page.path,
    },
  }
  const doc = existing.docs[0]
    ? await payload.update({ collection: 'services', id: existing.docs[0].id, data })
    : await payload.create({ collection: 'services', data })
  ids.set(`${page.locale}:${page.slug}`, doc.id)
  console.log(existing.docs[0] ? 'updated' : 'created', page.path)
}

for (const page of pages) {
  if (!page.parentSlug) continue
  const parent = ids.get(`${page.locale}:${page.parentSlug}`)
  const id = ids.get(`${page.locale}:${page.slug}`)
  if (!parent || !id) continue
  await payload.update({ collection: 'services', id, data: { parent } })
}

for (const locale of ['en', 'ru', 'he'] as const) {
  const items = NAVIGATION[locale]
  const existing = await payload.find({
    collection: 'navigation-menus',
    where: { locale: { equals: locale } },
    limit: 1,
  })
  const data = {
    locale,
    title: `Primary ${locale.toUpperCase()}`,
    items: items.map((item) => ({
      navId: item.id,
      label: item.label,
      href: item.href,
      columns: item.columns?.map((col) => ({
        heading: { label: col.heading.label, href: col.heading.href },
        items: col.items.map((entry) => ({ label: entry.label, href: entry.href })),
      })),
      groups: item.groups?.map((group) => ({
        heading: group.heading,
        items: group.items.map((entry) => ({ label: entry.label, href: entry.href })),
      })),
    })),
  }
  if (existing.docs[0]) {
    await payload.update({ collection: 'navigation-menus', id: existing.docs[0].id, data })
  } else {
    await payload.create({ collection: 'navigation-menus', data })
  }
  const front = await payload.find({
    collection: 'pages',
    where: { and: [{ locale: { equals: locale } }, { isFront: { equals: true } }] },
    limit: 1,
    depth: 0,
  })
  const doc = front.docs[0]
  if (doc) {
    const seo = (doc.seo || {}) as Record<string, unknown>
    await payload.update({
      collection: 'pages',
      id: doc.id,
      data: {
        seo: {
          ...seo,
          metaTitle: frontCopy[locale].metaTitle,
          metaDescription: frontCopy[locale].metaDescription,
        },
      },
    })
  }
  console.log('menu', locale, 'items', items.length)
}

process.exit(0)
