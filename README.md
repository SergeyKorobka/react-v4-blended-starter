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

## Заняття 5 — конвертер валют на Next.js

Стартові файли застосунку для конвертації валют: головна сторінка з конвертером і сторінка `/rates` з курсами відносно базової валюти, яку застосунок визначає за геолокацією. Опис завдання — у ТЗ заняття.

У цій гілці шаблон Vite замінено проєктом Next.js з тими самими налаштуваннями, що й у шаблоні курсу: App Router, Cache Components, ESLint, `.prettierrc`. Папки `src/` немає: `app/`, `components/`, `services/` та інші лежать у корені, аліас `@/` веде в корінь проєкту.

1. Скопіюй файл `.env.example` у `.env.local` і впиши ключі `API_LAYER_API_KEY` і `OPENCAGE_API_KEY` з ТЗ.
2. Запусти застосунок командою `npm run dev`.
3. Типи вже описано в `types/currency.ts`, функції запитів до Exchange Rates Data API і OpenCage — у `services/`, дія `getBaseCurrencyAction` — в `actions/currency.ts`. Для конвертації є готова функція `convertCurrency({ amount, from, to })`: ендпоінт `/convert` на безкоштовному тарифі apilayer недоступний, тому вона рахує результат за кешованими курсами з `getLatestRates`. Ключі читає тільки сервер, тому запити до API роблять серверні компоненти й Server Actions.
4. Бібліотеки `nuqs`, `react-hook-form`, `zod`, `@hookform/resolvers` і `usehooks-ts` уже встановлені.

Коли сторінка `/rates` отримуватиме курси, Next.js під час збірки запитає їх в API. Тому перед `npm run build` у `.env.local` має бути ключ `API_LAYER_API_KEY`.
