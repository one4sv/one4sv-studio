# Сборка и публикация

Исходники: https://github.com/one4sv/one4sv-studio, ветка main.
Публикация: Cloudflare Workers Static Assets, проект one4sv-studio, адрес https://one4sv-studio.kutenko18.workers.dev/ Старый Vercel deployment сохранён без Git-автодеплоя.

## Локально

- npm install
- npm run dev
- npm run build
- npm run preview

Vite формирует каталог dist. Cloudflare Workers Builds: Build Command — npm run build, Deploy Command — npx --yes cf@latest deploy ./dist --force. Push в main вызывает production-деплой через Git-интеграцию; предварительные статусы не считаются подтверждением готовности. После пуша сверять production commit SHA и успешный outcome Cloudflare, затем открывать страницу.

Сайт не требует секретов и не содержит серверной авторизации. Скриншоты находятся в public/assets.

## PWA

`public/manifest.webmanifest` и PNG 180/192/512 копируются в dist. Плагин `studioPwa` в Vite генерирует sw.js с именами JS/CSS текущей сборки и списком локальных изображений. Регистрация только в production. Навигация network-first, при потере сети используется сохранённая оболочка; внешние ссылки не кэшируются. Активация новой версии удаляет только старые кэши студии. При изменении списка/содержимого статических ресурсов без изменения JS/CSS обновить версию кэша в Vite. `public/_headers` отключает долговременный HTTP-кэш sw.js и манифеста; `vercel.json` сохранён для резервного Vercel deployment. Проверять установку с чистого браузера, повторный запуск без сети и обновление между сборками. Офлайн-режим доступен после успешного первичного кэширования.
