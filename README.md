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

## Заняття 3 — пости з React Hook Form

Стартові файли застосунку постів: список з json-server і форма створення поста. Опис завдання — у ТЗ заняття.

1. Скопіюй файл `.env.example` у `.env`: у ньому вже є адреса json-server.
2. В окремому терміналі запусти сервер командою `npx json-server db.json`. Пости лежать у файлі `db.json`, і новий пост теж запишеться туди.
3. Тип `Post` уже описано в `src/types/post.ts`, а функція `fetchPosts` уже є в `src/services/posts.ts`. Функцію `createPost` пишеш ти.
4. Бібліотеки `react-hook-form`, `zod`, `@hookform/resolvers`, `usehooks-ts` і `json-server` уже встановлені.

### Додаткове завдання

Редагування й видалення поста. Компонент `Modal` уже готовий (його ти робив на занятті 2), розмітка й стилі форми `EditPostForm` і стилі кнопок-іконок у `PostList` теж є. Функції `updatePost` і `deletePost` у `src/services/posts.ts` пишеш ти.
