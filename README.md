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
