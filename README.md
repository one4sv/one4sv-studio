# one4sv.studio

Независимая студия цифровых продуктов. Я создаю приложения для повседневной жизни, общения, организации личного пространства и экспериментов. Каждый продукт развивается самостоятельно, постепенно формируя общую экосистему.

- [Achieve Together](https://achievetogether.vercel.app/) — активности, цели, планы и общение.
- [Interactive Labs](https://interactive-labs.one4sv.workers.dev/) — рабочие пространства, эксперименты, сравнение прототипов, ревизии и задачи.
- [oneAcc](https://oneacc.vercel.app/) — единая учётная запись, безопасность, активные сессии и подключённые приложения.
- [Localhost Manager](https://github.com/one4sv/Localhost-Manager) — управление локальными сервисами Windows.

Заморожены: Digital Wardrobe, oneVault, Atrium и let’s Meet.

**Сайт:** https://one4sv-studio.one4sv.workers.dev/


## Cloudflare Workers

Git-connected Worker `one4sv-studio`, production branch `main`. Build: npm run build; assets: `dist/`. Deploy: `npx --yes cf@latest deploy ./dist --force`. Cloudflare production deployment and browser smoke check passed. Vercel Git integration is disconnected; old deployments remain available as fallback. Browser-local storage and PWA installs belong to the original origin; they do not automatically migrate. No secrets are added to the repository.

**Production:** https://one4sv-studio.one4sv.workers.dev/

## Оформление

Сайт использует только тёмную тему, независимо от системной темы и прежнего выбора в localStorage. Переключатель отключён, в шапке на его месте — ссылка на Telegram владельца (@one4sv). Светлые цветовые токены сохранены в SCSS для возможной будущей переработки.
