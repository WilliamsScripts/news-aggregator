# Article App

A React + Vite app using TailwindCSS and shadcn/ui. Implements:

- User authentication and registration (mocked API)
- Article search and filtering by keyword, date, category, and source
- Personalized feed based on saved preferences (sources, categories, authors)
- Mobile-responsive design
- React Hook Form for forms, TanStack Query for data fetching, Axios for API calls

## Prerequisites

- Node.js v20.19+ (or 22.12+)
- Yarn 1.x

If your Node version is older, install the required version with nvm:

```zsh
nvm use 20
# or
nvm install 20 && nvm use 20
```

## Install

```zsh
yarn
yarn add axios axios-mock-adapter @tanstack/react-query @tanstack/react-query-devtools react-hook-form zod @hookform/resolvers
```

## Run

```zsh
yarn dev
```

Open http://localhost:5173

## Mock API

All API calls use Axios and are intercepted by axios-mock-adapter.

- Auth: `/auth/login`, `/auth/register`, `/auth/me`
- Articles: `/articles`
- Preferences: `/preferences` (GET/PUT)

Seed user: demo@example.com / password

## Structure

- `src/providers/` Query and Auth providers and hook
- `src/services/` Axios instance, mock, and API wrappers
- `src/pages/` Login, Register, Articles, Feed, Preferences
- `src/routing/` Routes enum, route config, router
