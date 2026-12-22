# Issue Tracker

Учебное full-stack приложение: регистрация и авторизация пользователей, создание задач, комментариев к ним, просмотр общего списка задач с фильтрацией и пагинацией.

- Nuxt 4, Nuxt UI
- SQLite (NuxtHub), Drizzle ORM
- Валидация - Zod
- Авторизация - JWT, HttpOnly cookies, ротация токенов

# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

Database commands

```bash
# Generate migration from schema
npx nuxt db generate

# Apply pending migrations
npx nuxt db migrate
# Для БД на Turso
npx nuxt db migrate --dotenv .env.turso 

# Drop all tables and data (database reset)
npx nuxt db drop-all
# Для БД на Turso
npx nuxt db drop-all --dotenv .env.turso 
```

```bash
# Generate Nuxt type definitions and configuration files
npx nuxt prepare
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
