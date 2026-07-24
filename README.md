# Helpdesk

A production-oriented React and TypeScript helpdesk frontend built from the supplied static workflow.

## Workflow model

The application separates three areas of responsibility:

1. **Authentication** — persisted sessions and protected application routes.
2. **Ticket operations** — dashboard insight, searchable ticket queue, ticket intake, detail, history, and comments.
3. **Administration** — role-protected user, category, and permission management, plus user profile self-service.

## Architecture

```text
src/
├── app/                  # Router, providers, and application shell
├── features/             # Feature-owned pages, components, API, and query hooks
│   ├── administration/
│   ├── auth/
│   ├── dashboard/
│   ├── profile/
│   └── tickets/
├── lib/                  # Axios and React Query configuration
├── mocks/                # Development data behind the Axios adapter
├── shared/               # Cross-feature UI, utilities, and generic pages
├── stores/               # Zustand client-state stores
├── styles/               # Tailwind entry and Ant Design refinements
└── types/                # Shared domain contracts
```

Server state lives in TanStack React Query; only durable client state (session and shell UI) lives in Zustand. Forms use React Hook Form and Zod. All network access goes through the configured Axios instance.

## Run locally

```bash
npm install
npm run dev
```

Open `/register` to create an account through `POST /api/auth/register`. Successful registration returns the user to sign in, while backend validation errors are shown inline.

The included environment example connects to the backend at `http://localhost:3000/api`. Set `VITE_USE_MOCK_API=true` if you want to run the frontend with local mock data instead. Keep the API response contracts in `src/types` stable to avoid changes in feature pages.

## Quality checks

```bash
npm run lint
npm run build
```
