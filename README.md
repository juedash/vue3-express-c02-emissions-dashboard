# Frontend Exercise

## Context

Imagine you're working on a product that visualises sustainability and emission data for corporate clients in a clear and accessible way.

An internal backend team provides a REST API. Your task is to build a small analytics interface that makes key CO₂ metrics understandable and usable.

## Setup

```bash
pnpm install
pnpm dev
```

- Frontend: `http://localhost:5173`
- Mock API: `http://localhost:3001`

### Scripts

```bash
pnpm dev          # starts frontend + mock api in parallel
pnpm dev:frontend
pnpm dev:api
pnpm typecheck
pnpm lint
pnpm test
```

### Repo Structure

```text
apps/
  frontend/       # Vue 3 + TypeScript + Tailwind CSS + Vite
  mock-api/       # Express mock server with static CO₂ data
```