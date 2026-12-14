# React v4 — blended-заняття

Репозиторій зі стартовими файлами для blended-занять курсу React v4.

Кожне заняття лежить в окремій гілці: `blended-1`, `blended-2` і так далі. Гілка `main` містить базовий шаблон проєкту.

## Що є в шаблоні

- проєкт на Vite: React, TypeScript, React Compiler, ESLint;
- встановлені `modern-normalize`, `clsx`, `lucide-react` і `sonner`; у `src/main.tsx` підключено `modern-normalize` і глобальні стилі `src/index.css`;
- налаштовано аліас `@/` для папки `src`: імпорти з інших папок пиши через `@/`, а файли з тієї ж папки — відносним шляхом `./`;
- компонент `App` у `src/components/App/App.tsx`.

## Як почати

1. Зроби форк репозиторію і склонуй свій форк.
2. Перейди в гілку потрібного заняття, наприклад `blended-2`.
3. Встанови залежності і запусти проєкт:

   ```bash
   npm install
   npm run dev
   ```

## Перевірка

```bash
npm run lint
npm run build
```

Обидві команди мають виконатися без помилок.

## Заняття 4 — пости на Next.js

Стартові файли застосунку постів на Next.js: пошук, фільтр за категорією і пагінація через адресу, сторінка поста, створення поста через Server Action. Опис завдання — у ТЗ заняття.

У цій гілці шаблон Vite замінено проєктом Next.js з тими самими налаштуваннями, що й у шаблоні курсу: App Router, Cache Components, ESLint, `.prettierrc`. Папки `src/` немає: `app/`, `components/`, `services/` та інші лежать у корені, аліас `@/` веде в корінь проєкту.

1. Скопіюй файл `.env.example` у `.env.local` і впиши адресу json-server: `API_URL=http://localhost:4000`.
2. В окремому терміналі запусти сервер командою `npm run api`. Пости й категорії лежать у файлі `db.json`, і нові пости теж запишуться туди.
3. У другому терміналі запусти застосунок командою `npm run dev`.
4. Тип `Post` уже описано в `types/post.ts`, функції запитів уже є в `services/posts.ts` і `services/categories.ts`, хелпер `getSearchParam` — у `utils/getSearchParam.ts`. `getPosts` уже повертає пости сторінками по чотири: `{ posts, page, totalPages }`. Схему Zod у `schemas/posts.ts` і Server Action у `actions/posts.ts` пишеш ти.
5. Бібліотеки `nuqs`, `react-hook-form`, `zod`, `@hookform/resolvers` і `json-server` уже встановлені.

Коли ти отримуєш категорії на сторінці `/posts/new`, Next.js рендерить її заздалегідь і під час збірки запитує категорії в json-server. Тому перед `npm run build` запусти `npm run api`.

### Додаткове завдання

Редагування й видалення поста через Server Actions. Розмітка кнопок `Edit` і `Delete` у `PostDetails` і заглушки `DeleteButton` та сторінки `/posts/[id]/edit` уже є.
