# PDV Starter Kit 2026

A reusable starter kit built with Next.js, Auth.js, GitHub OAuth, Prisma, MySQL, Redux Toolkit, shadcn/ui, and next-themes.

## Features

- GitHub sign-in with Auth.js database sessions
- Prisma models and migrations for users, accounts, sessions, and verification tokens
- Protected `/app/dashboard` route
- Redux profile state initialized from the authenticated session
- Profile avatar menu with sign-out and light, dark, and system theme options
- shadcn/ui components styled with Tailwind CSS

## Requirements

- Node.js (LTS recommended) and npm
- A running MySQL server
- A GitHub OAuth App

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

3. Create a MySQL database named `pdv-starter-kit-2026` (or change the database name in `DATABASE_URL`). Set the MySQL host, TCP port, username, and password in `.env`.

   `DATABASE_URL` connects to the MySQL server directly. phpMyAdmin is only a web interface for managing MySQL; its URL and HTTP port are not the database connection address. For example, MAMP often uses MySQL port `8889`, while many other local installations use `3306`.

4. Create a [GitHub OAuth App](https://github.com/settings/developers). For local development, set its callback URL to:

   ```text
   http://localhost:3000/api/auth/callback/github
   ```

   Copy the app's client ID and client secret into `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET` in `.env`.

5. Set `AUTH_SECRET` in `.env`. Generate a secret with:

   ```bash
   npx auth secret
   ```

6. Apply the checked-in Prisma migrations and start the development server:

   ```bash
   npm run db:migrate
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate Prisma Client and create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Create and apply development migrations |

For deployment, configure the production environment variables and GitHub OAuth callback URL for your deployed domain. Apply committed migrations with `npx prisma migrate deploy` before serving the app. Never commit `.env` or real OAuth credentials.
