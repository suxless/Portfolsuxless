# Suxless — 3D Developer

Портфолио 3D-разработчика. React + TypeScript + Tailwind CSS + Framer Motion.

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

Готовый сайт — в папке `dist` (файл `dist/index.html`).

## Публикация на GitHub Pages

1. Загрузи проект в репозиторий на GitHub (ветка `main`).
2. В репозитории: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Сделай push в `main` — workflow `.github/workflows/deploy.yml` сам соберёт проект и опубликует сайт.
4. Сайт будет доступен по адресу `https://<username>.github.io/<repository>/`.

Пути к картинкам относительные (`base: "./"` в `vite.config.ts`), поэтому сайт работает и в корне, и в подпапке репозитория.
