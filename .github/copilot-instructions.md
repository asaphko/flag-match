This repository is a Vite + React + TypeScript single-page app that demonstrates a Flagsmith integration for reviewing and acting on Flagsmith change requests.

Keep guidance short, actionable, and specific to this codebase. When making edits, reference concrete files and follow existing patterns.

Key concepts and where to find them
- Entry and app wiring: `src/main.tsx`, `src/App.tsx` — app bootstraps React, React Router, React Query, and `FlagsmithProvider`.
- Flagsmith runtime: `src/lib/flagsmith.ts` — thin wrapper around the `flagsmith` SDK. Use `initializeFlagsmith`, `getFlag`, `getValue`, `getAllFlags`, `identifyUser`, and `setTrait`.
- Flagsmith API utilities (admin/read actions): `src/lib/flagsmithApi.ts` — functions to fetch organisations/projects/environments, list and manage change requests (`fetchChangeRequests`, `approveChangeRequest`, `rejectChangeRequest`, `getChangeRequest`). These expect admin or environment API keys from `storage` or passed options.
- Local key storage: `src/lib/storage.ts` — single source for reading/writing `flagsmith_api_key` and `flagsmith_admin_api_key`, and for storing skipped requests. Prefer using this module instead of directly accessing localStorage.
- Context & hooks: `src/contexts/FlagsmithContext.tsx` and `src/hooks/useFlagsmith.ts` — React patterns for providing flags to the UI. `FlagsmithProvider` initializes the SDK using `storage.getApiKey()` on mount and exposes `refreshFlags`.
- UI and workflow: `src/pages/Index.tsx`, `src/components/ChangeRequestCard.tsx`, `src/components/ActionButtons.tsx`, `src/components/SettingsDialog.tsx` — main review flow: load flags, fetch change requests, and perform approve/reject/skip actions.
- Types: `src/types/flagsmith.ts` — canonical `ChangeRequest` shape and `SwipeAction` union.

Build, run and test commands
- Development: `npm run dev` (or `bun`/`pnpm` if you prefer, but scripts are set for npm). See `package.json` scripts (`dev`, `build`, `build:dev`, `preview`, `lint`).
- Quick local verification: start dev server and open http://localhost:5173. The app reads an environment API key from localStorage (via `storage.getApiKey()`); when missing it falls back to demo data (`src/data/demoCards.ts`).

Project-specific patterns and gotchas
- Two distinct API keys:
  - Environment key (used by the `flagsmith` SDK and `initializeFlagsmith`) is stored at localStorage key `flagsmith_api_key` (use `storage.getApiKey()` / `setApiKey()`).
  - Admin API key (used for approving/rejecting change requests) is stored at `flagsmith_admin_api_key` (use `storage.getAdminApiKey()` / `setAdminApiKey()`). Many admin endpoints will 401 without it.
- The app uses a lightweight polling approach for flags/hook updates (intervals set in `src/hooks/useFlagsmith.ts`). If you change flag update behavior, update both the SDK wrapper (`src/lib/flagsmith.ts`) and the hooks.
- Error handling: the API utilities log and rethrow errors. UIs typically catch and show user-friendly toasts (see `src/pages/Index.tsx` for examples).
- Demo mode: when `storage.getApiKey()` returns falsy the app uses demo cards (`src/data/demoCards.ts`). Preserve this fallback when changing startup logic to avoid breaking local development.

When editing code
- Minimal edits: follow existing TypeScript + React patterns (functional components, hooks). Keep the public API of `src/lib/flagsmith.ts` and `src/lib/flagsmithApi.ts` stable — other modules import these extensively.
- Adding features: prefer to add helpers under `src/lib/` and types in `src/types/`. If you add localStorage keys, append them to `STORAGE_KEYS` in `src/lib/storage.ts` and document their purpose in this file.
- Tests: there are no test frameworks configured. If you add tests, add a simple npm script and a minimal config (Vitest or Jest) and update `package.json`.

Examples to copy/paste
- Initialize SDK from UI (already used in `FlagsmithProvider`):

  const apiKey = storage.getApiKey();
  if (apiKey) await initializeFlagsmith(apiKey);

- Fetch change requests (admin flow):

  // requires admin key in storage or passed via options
  const requests = await fetchChangeRequests({ adminApiKey: storage.getAdminApiKey() });

Files to inspect when debugging
- `src/lib/flagsmithApi.ts` — network shape, pagination, and error messages for Flagsmith Admin API.
- `src/lib/flagsmith.ts` — SDK init and feature accessors.
- `src/contexts/FlagsmithContext.tsx` — where the app wires initialization and exposes refresh.
- `src/pages/Index.tsx` — full end-to-end example of initialization, fetching change requests and performing actions (approve/reject/skip).

If you modify API call behavior
- Keep these behaviors: use `getHeaders()` in `flagsmithApi.ts` (reads admin key from `storage` if not provided), enrich change requests with `_metadata` (organization/project/environment) so the UI can display context.

If anything above is unclear or you'd like me to expand a section (examples, more file references, or a short troubleshooting section), tell me which part and I will iterate.
