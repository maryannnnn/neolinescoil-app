# Перенос Neolines.co.il — что сделано

Проект: `C:\Отец\Мои Документы\Rabota_React\Neolines_Co_Il`  
Системный Node **не менялся** (остался v20.11.0). Windows не трогался.

## Стек (под Node 20.11)

- Next.js **15.4.11** + React 19 + TypeScript
- Payload CMS **3.90.2** (последняя 3.x, которая ещё живёт на Node 20.9+)
- SQLite локально (`neolines.db`)
- Tailwind CSS 3
- RU / EN / HE, RTL для иврита

Запуск: `npm run dev` → http://localhost:3000  
Админка: http://localhost:3000/admin (первый вход — создать пользователя)

## Сделано в этом этапе

1. **Каркас Next.js + Payload** в папке проекта, зависимости только здесь (`node_modules` проекта).
2. **Главная по макету** `neolines_next_js_architecture_prototype.tsx`:
   - hero, bento-решения, кейсы с фильтрами и модалкой, тарифы, статьи, отзывы Google, футер, WhatsApp/Telegram, аудит-форма, виджет доступности.
3. **Три языка**
   - `/` и `/en` — English (как на живом WP)
   - `/ru` — русский
   - `/he` — иврит с `dir="rtl"`
4. **Payload-коллекции**
   - Users (админка)
   - Media
   - Cases (кейсы, localized)
   - Articles (экспертиза, localized)
   - Leads (заявки с формы аудита)
   - Global SiteSettings (телефоны, WhatsApp, Telegram)
5. **Форма аудита** пишет в коллекцию `leads` через `POST /api/leads`.
6. **SEO**
   - hreflang EN/RU/HE
   - JSON-LD Organization + WebSite
   - `sitemap.xml`, `robots.txt`
7. **Юридические страницы**
   - `/[locale]/privacy`
   - `/[locale]/accessibility` (SI 5568 / נגישות)
8. **301/308 с WordPress** (категориями, не каждая внутренняя страница):
   - старые главные RU/HE → `/ru`, `/he`
   - `/services/*` → `#solutions`
   - `/case-studies` → `#cases`
   - контакты → главная языка
   - privacy / accessibility URL с WP
   - pricing-guide и thank-you страницы форм
9. Проверено локально: EN/RU/HE 200, RTL, JSON-LD, админка 200, редирект `/privacy_policy` → `/en/privacy`.

## Ещё не перенесено (следующий этап)

1. Все **внутренние WP-страницы услуг** (десятки URL в `/services/...`) — сейчас редирект на блок решений, не полноценные лендинги.
2. **Блог / press** (`/topics/...`, `/media/...`) — в Payload есть Articles, контент из SQL ещё не импортирован.
3. **Медиа из архива** `backup-neolines.co.il-11-30-2026.tar.gz` (~835 MB) не распаковывались.
4. **Импорт постов/страниц из SQL** `neolinesco_YebaPqZpU83sTa.sql`.
5. Страницы компании: about, team, clients, awards, certificates, careers, story, values.
6. Деплой на **Vercel** + Postgres (Neon) вместо SQLite.
7. Полная матрица 301 **по каждому старому URL** (сейчас кластеры).
8. Подключение формы к почте/WhatsApp (сейчас заявки в CMS).
9. Первый админ в `/admin` нужно создать вручную.

## Источники

- Живой сайт: https://neolines.co.il/
- Макет: `...\Next_React_Versel\Maket Design\neolines_next_js_architecture_prototype.tsx`
- SQL: `C:\Отец\Backup\neolines.co.il\SQL\01.12.2026`
- WP-архив: `C:\Отец\Backup\neolines.co.il\Directores\01.12.2026`
