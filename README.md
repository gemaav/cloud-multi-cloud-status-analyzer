# Cloudflare Workers React Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/gemaav/cloud-multi-cloud-status-analyzer)

A production-ready full-stack template for Cloudflare Workers featuring a React frontend with Tailwind CSS, shadcn/ui components, TanStack Query, and a Hono-powered backend with Durable Objects for scalable state management. Includes entity-based architecture (Users, Chats, Messages) using a shared Global Durable Object for storage.

## Features

- **Full-Stack Serverless**: React 18 + Vite frontend bundled with Workers for zero-config deployment.
- **Durable Objects**: Efficient per-entity storage (one DO per User/Chat) with indexing for listings.
- **Type-Safe**: Full TypeScript with shared types between frontend and backend.
- **Modern UI**: shadcn/ui components, Tailwind CSS with custom themes, dark mode, animations.
- **API-First**: RESTful endpoints with Hono routing, CORS, logging, error handling.
- **React Query**: Built-in data fetching, caching, optimistic updates.
- **Hot Reload**: Vite dev server with Workers proxying.
- **Deployment Ready**: One-command `bun deploy` via Wrangler.

## Tech Stack

- **Frontend**: React 18, Vite 6, TypeScript, Tailwind CSS, shadcn/ui, TanStack React Query, Lucide icons, Sonner toasts, Framer Motion.
- **Backend**: Cloudflare Workers, Hono 4, Durable Objects (SQLite-backed).
- **State**: Custom Entity/IndexedEntity classes for CRUD with concurrency control.
- **Tools**: Bun (package manager), Wrangler, ESLint, Prettier.

## Quick Start

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) (or `${PORT:-3000}`).

## Installation

1. Ensure [Bun](https://bun.sh/) is installed (`curl -fsSL https://bun.sh/install | bash`).
2. Clone/fork the repo.
3. Install dependencies:
   ```bash
   bun install
   ```
4. Generate Workers types (optional, auto-runs on deploy):
   ```bash
   bun run cf-typegen
   ```

## Development

- **Start dev server** (frontend + Workers API proxy):
  ```bash
  bun dev
  ```
- **Lint**:
  ```bash
  bun lint
  ```
- **Type check**: Handled by `tsconfig.json` references.

**File structure**:
- `src/`: React app (pages, components, hooks).
- `worker/`: Hono API routes (`user-routes.ts`), entities (`entities.ts`), core utils.
- `shared/`: Shared types and mock data.

**Customization**:
- Add routes in `worker/user-routes.ts`.
- Extend entities in `worker/entities.ts`.
- UI in `src/pages/` and `src/components/`.
- Do **not** modify `worker/index.ts` or `worker/core-utils.ts`.

## API Endpoints

All `/api/*` (CORS-enabled):

- `GET /api/users` - List users (paginated).
- `POST /api/users` - Create user `{name: string}`.
- `DELETE /api/users/:id` - Delete user.
- `POST /api/users/deleteMany` - Bulk delete `{ids: string[]}`.

- `GET /api/chats` - List chats.
- `POST /api/chats` - Create chat `{title: string}`.
- `DELETE /api/chats/:id` - Delete chat.
- `POST /api/chats/deleteMany` - Bulk delete.

- `GET /api/chats/:chatId/messages` - List messages.
- `POST /api/chats/:chatId/messages` - Send message `{userId: string, text: string}`.

Use `src/lib/api-client.ts` for frontend calls.

## Building and Preview

```bash
bun build    # Production build
bun preview  # Preview built app
```

Assets served via Workers (SPA fallback).

## Deployment

1. Ensure [Wrangler](https://developers.cloudflare.com/workers/wrangler/) is installed and logged in:
   ```bash
   bunx wrangler login
   ```
2. Deploy:
   ```bash
   bun deploy
   ```
   Or manually: `npx wrangler deploy`.

3. Set up custom domain/observability via Wrangler dashboard.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/gemaav/cloud-multi-cloud-status-analyzer)

**Bindings**: Auto-configured `GlobalDurableObject` (SQLite DO). Migrations in `wrangler.jsonc`.

## Architecture

- **Entities**: Extend `IndexedEntity` for auto-indexing/CRUDS (e.g., `UserEntity`, `ChatBoardEntity`).
- **Storage**: Global DO acts as multi-tenant KV with versioning/CAS.
- **Indexes**: Prefix-based for efficient listings.
- **Seed Data**: Auto-populates on first list (from `shared/mock-data.ts`).

## License

MIT. See [LICENSE](LICENSE) for details.