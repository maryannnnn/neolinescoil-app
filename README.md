# Neolines.co.il

Миграция сайта с WordPress на **Next.js 15 + React + TypeScript + Payload CMS 3.90.2 + Tailwind**. Версия Payload выбрана специально под **Node 20.11** (свежий Payload 3.91+ уже требует Node 20.18 / 22).

## Запуск

```bash
npm install
npm run dev
```

- Сайт: http://localhost:3000 (EN), `/ru`, `/he`
- Админка CMS: http://localhost:3000/admin

При первом входе в `/admin` создайте пользователя.

## Стек

- Next.js 15.4.11 (App Router, SSR)
- Payload CMS 3.90.2 + SQLite (`neolines.db`) для локальной разработки
- Tailwind CSS, lucide-react
- RU / EN / HE с RTL для иврита

На Vercel позже подключается Postgres (Neon) вместо SQLite.
