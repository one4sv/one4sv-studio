# one4sv.studio

Независимая студия цифровых продуктов. Я создаю приложения для повседневной жизни, общения, организации личного пространства и экспериментов. Каждый продукт развивается самостоятельно, постепенно формируя общую экосистему.

- [Achieve Together](https://achievetogether.vercel.app/) — активности, цели, планы и общение.
- [Interactive Labs](https://interactive-labs.kutenko18.workers.dev/) — рабочие пространства, эксперименты и интерактивные прототипы.
- [oneAcc](https://oneacc.vercel.app/) — прототип центра управления единым аккаунтом; авторизация в разработке.
- [Localhost Manager](https://github.com/one4sv/Localhost-Manager) — управление локальными сервисами Windows.

Заморожены: Digital Wardrobe, oneVault, Atrium и let’s Meet.

**Сайт:** https://one4sv-studio.kutenko18.workers.dev/


## Cloudflare Workers

Git-connected Worker `one4sv-studio`, production branch `main`. Build: npm run build; assets: `dist/`. Deploy: `npx --yes cf@latest deploy ./dist --force`. Cloudflare production deployment and browser smoke check passed. Vercel Git integration is disconnected; old deployments remain available as fallback. Browser-local storage and PWA installs belong to the original origin; they do not automatically migrate. No secrets are added to the repository.

**Production:** https://one4sv-studio.kutenko18.workers.dev/
