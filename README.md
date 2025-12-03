# Turborepo starter

This Turborepo starter is maintained by the Turborepo core team.

## Using this example

Run the following command:

```sh
npx create-turbo@latest
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app
- `web`: another [Next.js](https://nextjs.org/) app
- `@repo/ui`: a stub React component library shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@packages/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Build

To build all apps and packages, run the following command:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo build

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo build
yarn dlx turbo build
pnpm exec turbo build
```

You can build a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo build --filter=docs

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo build --filter=docs
yarn exec turbo build --filter=docs
pnpm exec turbo build --filter=docs
```

### Develop

To develop all apps and packages, run the following command:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo dev

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo dev
yarn exec turbo dev
pnpm exec turbo dev
```

You can develop a specific package by using a [filter](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters):

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo dev --filter=web

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo dev --filter=web
yarn exec turbo dev --filter=web
pnpm exec turbo dev --filter=web
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

```
cd my-turborepo

# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo login

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo login
yarn exec turbo login
pnpm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

```
# With [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation) installed (recommended)
turbo link

# Without [global `turbo`](https://turborepo.com/docs/getting-started/installation#global-installation), use your package manager
npx turbo link
yarn exec turbo link
pnpm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.com/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.com/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.com/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.com/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.com/docs/reference/configuration)
- [CLI Usage](https://turborepo.com/docs/reference/command-line-reference)

```
swasthya-project
├─ .npmrc
├─ .scripts
│  └─ db.sh
├─ apps
│  ├─ admin
│  │  ├─ app
│  │  │  ├─ fonts
│  │  │  │  ├─ GeistMonoVF.woff
│  │  │  │  └─ GeistVF.woff
│  │  │  ├─ layout.tsx
│  │  │  └─ page.tsx
│  │  ├─ eslint.config.js
│  │  ├─ next-env.d.ts
│  │  ├─ next.config.js
│  │  ├─ package.json
│  │  ├─ postcss.config.mjs
│  │  ├─ public
│  │  │  ├─ file-text.svg
│  │  │  ├─ globe.svg
│  │  │  ├─ next.svg
│  │  │  ├─ turborepo-dark.svg
│  │  │  ├─ turborepo-light.svg
│  │  │  ├─ vercel.svg
│  │  │  └─ window.svg
│  │  ├─ README.md
│  │  └─ tsconfig.json
│  ├─ api
│  │  ├─ package.json
│  │  ├─ src
│  │  │  ├─ config.ts
│  │  │  ├─ controllers
│  │  │  │  ├─ auth.controller.ts
│  │  │  │  ├─ patient.controller.ts
│  │  │  │  └─ visit.controller.ts
│  │  │  ├─ db.ts
│  │  │  ├─ index.ts
│  │  │  ├─ routes
│  │  │  │  ├─ auth.route.ts
│  │  │  │  ├─ index.ts
│  │  │  │  ├─ patient.routes.ts
│  │  │  │  └─ visit.route.ts
│  │  │  └─ server.ts
│  │  └─ tsconfig.json
│  └─ site
│     ├─ eslint.config.js
│     ├─ next-env.d.ts
│     ├─ next.config.js
│     ├─ package.json
│     ├─ postcss.config.mjs
│     ├─ public
│     ├─ README.md
│     ├─ src
│     │  ├─ app
│     │  │  ├─ (onboarding)
│     │  │  │  └─ auth
│     │  │  │     ├─ layout.tsx
│     │  │  │     └─ sign-in
│     │  │  │        ├─ page.tsx
│     │  │  │        ├─ _components
│     │  │  │        │  └─ sign-in-form.tsx
│     │  │  │        └─ _lib
│     │  │  │           ├─ actions.ts
│     │  │  │           └─ validations.ts
│     │  │  ├─ dashboard
│     │  │  │  ├─ lib
│     │  │  │  │  └─ action.ts
│     │  │  │  └─ page.tsx
│     │  │  ├─ fonts
│     │  │  │  ├─ GeistMonoVF.woff
│     │  │  │  └─ GeistVF.woff
│     │  │  ├─ layout.tsx
│     │  │  ├─ page.tsx
│     │  │  └─ patients
│     │  │     └─ [patientid]
│     │  │        └─ consult
│     │  │           └─ page.tsx
│     │  └─ components
│     │     ├─ AppSidebar.tsx
│     │     └─ Header.tsx
│     └─ tsconfig.json
├─ lib
│  ├─ database
│  │  ├─ package.json
│  │  ├─ src
│  │  │  ├─ drizzle.config.ts
│  │  │  ├─ index.ts
│  │  │  ├─ migrations
│  │  │  │  ├─ 0000_skinny_dagger.sql
│  │  │  │  └─ meta
│  │  │  │     ├─ 0000_snapshot.json
│  │  │  │     └─ _journal.json
│  │  │  ├─ schema
│  │  │  │  ├─ clinical.ts
│  │  │  │  ├─ index.ts
│  │  │  │  ├─ patients.ts
│  │  │  │  └─ user.ts
│  │  │  └─ utils
│  │  │     ├─ id.ts
│  │  │     └─ index.ts
│  │  └─ tsconfig.json
│  └─ utils
│     ├─ package.json
│     ├─ src
│     │  ├─ errors
│     │  │  ├─ catcher.ts
│     │  │  ├─ handler.ts
│     │  │  ├─ index.ts
│     │  │  └─ status-codes.ts
│     │  ├─ helpers
│     │  │  ├─ index.ts
│     │  │  ├─ process.ts
│     │  │  └─ session.ts
│     │  ├─ middlewares
│     │  │  ├─ api.middleware.ts
│     │  │  ├─ authentication.middleware.ts
│     │  │  ├─ authorization.middleware.ts
│     │  │  ├─ index.ts
│     │  │  └─ validation.middleware.ts
│     │  └─ types.ts
│     └─ tsconfig.json
├─ package.json
├─ packages
│  ├─ eslint-config
│  │  ├─ base.js
│  │  ├─ next.js
│  │  ├─ package.json
│  │  ├─ react-internal.js
│  │  └─ README.md
│  ├─ typescript-config
│  │  ├─ base.json
│  │  ├─ nextjs.json
│  │  ├─ package.json
│  │  ├─ react-library.json
│  │  └─ server.json
│  ├─ ui
│  │  ├─ components.json
│  │  ├─ eslint.config.mjs
│  │  ├─ package.json
│  │  ├─ postcss.config.mjs
│  │  ├─ src
│  │  │  ├─ components
│  │  │  │  ├─ icons.tsx
│  │  │  │  ├─ loaders
│  │  │  │  │  ├─ rotating-lines.tsx
│  │  │  │  │  ├─ spinner.tsx
│  │  │  │  │  └─ wavy-bubbles.tsx
│  │  │  │  ├─ print
│  │  │  │  │  └─ prescription-template.tsx
│  │  │  │  ├─ registry
│  │  │  │  │  ├─ data-form
│  │  │  │  │  │  ├─ data-form-container.tsx
│  │  │  │  │  │  ├─ data-form-error.tsx
│  │  │  │  │  │  ├─ data-form-field.tsx
│  │  │  │  │  │  ├─ data-form-submission.tsx
│  │  │  │  │  │  ├─ data-form.tsx
│  │  │  │  │  │  └─ index.ts
│  │  │  │  │  ├─ inputs
│  │  │  │  │  │  ├─ date.tsx
│  │  │  │  │  │  ├─ index.ts
│  │  │  │  │  │  └─ password.tsx
│  │  │  │  │  └─ time-picker
│  │  │  │  │     ├─ time-period-select.tsx
│  │  │  │  │     ├─ time-picker-input.tsx
│  │  │  │  │     └─ time-picker.tsx
│  │  │  │  └─ ui
│  │  │  │     ├─ accordion.tsx
│  │  │  │     ├─ alert-dialog.tsx
│  │  │  │     ├─ alert.tsx
│  │  │  │     ├─ aspect-ratio.tsx
│  │  │  │     ├─ avatar.tsx
│  │  │  │     ├─ badge.tsx
│  │  │  │     ├─ breadcrumb.tsx
│  │  │  │     ├─ button.tsx
│  │  │  │     ├─ calendar.tsx
│  │  │  │     ├─ card.tsx
│  │  │  │     ├─ carousel.tsx
│  │  │  │     ├─ chart.tsx
│  │  │  │     ├─ checkbox.tsx
│  │  │  │     ├─ collapsible.tsx
│  │  │  │     ├─ command.tsx
│  │  │  │     ├─ context-menu.tsx
│  │  │  │     ├─ dialog.tsx
│  │  │  │     ├─ drawer.tsx
│  │  │  │     ├─ dropdown-menu.tsx
│  │  │  │     ├─ form.tsx
│  │  │  │     ├─ hover-card.tsx
│  │  │  │     ├─ input-otp.tsx
│  │  │  │     ├─ input.tsx
│  │  │  │     ├─ label.tsx
│  │  │  │     ├─ menubar.tsx
│  │  │  │     ├─ navigation-menu.tsx
│  │  │  │     ├─ pagination.tsx
│  │  │  │     ├─ popover.tsx
│  │  │  │     ├─ progress.tsx
│  │  │  │     ├─ radio-group.tsx
│  │  │  │     ├─ resizable.tsx
│  │  │  │     ├─ scroll-area.tsx
│  │  │  │     ├─ select.tsx
│  │  │  │     ├─ separator.tsx
│  │  │  │     ├─ sheet.tsx
│  │  │  │     ├─ sidebar.tsx
│  │  │  │     ├─ skeleton.tsx
│  │  │  │     ├─ slider.tsx
│  │  │  │     ├─ sonner.tsx
│  │  │  │     ├─ switch.tsx
│  │  │  │     ├─ table.tsx
│  │  │  │     ├─ tabs.tsx
│  │  │  │     ├─ textarea.tsx
│  │  │  │     ├─ toggle-group.tsx
│  │  │  │     ├─ toggle.tsx
│  │  │  │     └─ tooltip.tsx
│  │  │  ├─ hooks
│  │  │  │  ├─ use-data-form-state.ts
│  │  │  │  └─ use-mobile.ts
│  │  │  ├─ lib
│  │  │  │  └─ utils.ts
│  │  │  ├─ providers
│  │  │  │  ├─ auth-provider.tsx
│  │  │  │  ├─ global-provider.tsx
│  │  │  │  └─ theme-mode-provider.tsx
│  │  │  └─ theme.css
│  │  └─ tsconfig.json
│  └─ utils
│     ├─ package.json
│     ├─ src
│     │  ├─ actions
│     │  │  └─ index.ts
│     │  ├─ config
│     │  │  └─ index.ts
│     │  ├─ helpers
│     │  │  ├─ blob.ts
│     │  │  ├─ composition.ts
│     │  │  ├─ conversion.ts
│     │  │  ├─ data-table.ts
│     │  │  ├─ debounce.ts
│     │  │  ├─ error.ts
│     │  │  ├─ format.ts
│     │  │  ├─ id.ts
│     │  │  ├─ index.ts
│     │  │  ├─ search-param.ts
│     │  │  ├─ text.ts
│     │  │  └─ time-picker.ts
│     │  ├─ server
│     │  │  ├─ catcher.ts
│     │  │  ├─ env.ts
│     │  │  ├─ error.ts
│     │  │  ├─ index.ts
│     │  │  ├─ retriever.ts
│     │  │  └─ session.ts
│     │  └─ types
│     │     ├─ field.ts
│     │     ├─ index.ts
│     │     ├─ response.ts
│     │     └─ user.ts
│     └─ tsconfig.json
├─ pnpm-lock.yaml
├─ pnpm-workspace.yaml
├─ README.md
└─ turbo.json

```