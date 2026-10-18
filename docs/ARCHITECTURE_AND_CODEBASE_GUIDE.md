# Maintenance guide

The API, web app, and mobile app are independent projects. Keep platform code in its own app; each project installs and builds without a root workspace or shared compilation step.

## Where to make changes

| Concern | Backend | Web | Mobile |
| --- | --- | --- | --- |
| Startup | `src/index.ts` | `src/App.tsx` | `App.tsx` |
| Navigation and access | Auth/RBAC middleware | `src/routes/` | `src/navigation/AppNavigator.tsx` |
| Mobile route parameters | — | — | `src/navigation/types.ts` |
| Sign-in and account state | `routes/auth.routes.ts` | `context/AuthContext.tsx` | `context/AuthContext.tsx` |
| API base URL | `PORT` environment variable | `config/api.ts` | `config/api.ts` |
| HTTP transport and errors | Express middleware | `api/request.ts` | `api/request.ts` |
| Database models | `prisma/schema.prisma` | — | — |

Client paths in this guide are relative to `src/`, except for the startup files.

## Client organization

Both apps use the same five API domains:

- `api/account.ts`: Firebase user synchronization, profiles, sessions, and activity.
- `api/elections.ts`: election and candidate operations, voting tokens, ballot submission, and results.
- `api/admin.ts`: administrative metrics, audit queries, platform settings, and system health.
- `api/organizations.ts`: organizations and membership roles.
- `api/notifications.ts`: inbox notifications, broadcasts, and reminders.

Use these modules from screens and hooks. `api/request.ts` adds authentication and turns failed HTTP responses into `ApiError` instances with `status`, `message`, and `error` fields. Anonymous ballot submission intentionally passes no Firebase user.

`hooks/` contains the reusable React Query reads used by the app. Query keys include the current Firebase user ID so another account does not reuse its cached data.

The web route modules group public, voter, admin, super admin, and observer pages. Each protected group declares its access rules once. Aliases point to the same page component so existing links continue to work. Pages remain lazy loaded, except the welcome and login pages.

Mobile keeps providers and font loading in `App.tsx`, screen registration in `navigation/AppNavigator.tsx`, and screen parameters in `navigation/types.ts`.

The UI components in `components/ui/` supply shared buttons, inputs, cards, and status labels. Keep page-specific content in `pages/` on web and `screens/` on mobile.

## Backend organization

Keep routers responsible for request validation, access checks, and HTTP responses. Put reusable business logic in a service when multiple handlers need it; avoid adding a separate controller for a simple single-use handler.

- `routes/election.routes.ts`: election discovery, details, creation, edits, lifecycle status, and cloning.
- `routes/candidate.routes.ts`: candidate changes and ordering; mounted under elections.
- `routes/admin.routes.ts`: election pauses, reports, metrics, audit queries, and live telemetry.
- `routes/adminUsers.routes.ts`: user administration and voter imports; mounted under admin.
- Other routers own account, organization, notification, reminder, system, voting, or tally endpoints.
- `services/encryption.service.ts`: election keys, private-key encryption, ballot decryption, and receipt hashes.
- `services/tally.service.ts`: ballot tallying for supported voting methods.
- `services/audit.service.ts`: database audit records. These records are application data, so they remain even though duplicate console messages were removed.
- `db/prisma.ts`: the database client. Reuse it instead of creating a client per request.

## Voting flow

1. A signed-in voter requests a token from `POST /api/vote/token`.
2. The client encrypts the ballot with the election public key.
3. `POST /api/vote/submit` accepts the encrypted payload and voting token without a Firebase authorization header.
4. The backend validates the token and stores the encrypted ballot, returning a receipt.
5. The tally service decrypts ballots for counting when the election is closed.

Keep token consumption and vote persistence together in the backend transaction. Do not change stored key formats or encryption behavior without a data migration plan.

Mobile `services/offlineSync.ts` stores encrypted ballots in AsyncStorage. The dashboard requests a sync on mount. This is a foreground retry queue; it does not register an operating-system background task. Permanent HTTP 400/403 rejections leave the queue; transient failures remain for a later attempt.

## Known implementation boundaries

Several routed screens still contain demonstration data or unfinished controls. Keeping a route does not imply that every displayed feature has a backend implementation. Check the screen and its API handler together before changing behavior.

Broadcasts store requested delivery channels, but there is no external email/push delivery worker. Reminders store scheduling data; they also need a worker for timed delivery. Removing unused notification stubs did not remove a running delivery service.

Web access guards retain the existing development preview behavior. Backend middleware remains responsible for authorizing API operations.

## Working conventions

- Use descriptive names and early returns. Keep a function focused on one operation.
- Comment decisions, data formats, permissions, and retry rules; avoid narrating obvious assignments.
- Import API operations directly from their domain module.
- Keep dependencies that configuration or native integration requires, even if there is no direct TypeScript import.
- Commit lockfiles. Ignore generated bundles, TypeScript caches, Expo state, local secrets, and log files.
- After a change, run `npm run check`. Run `npm run build` for backend/web changes and an Expo export for mobile imports, navigation, or configuration changes.
- Verify sign-in, election selection, ballot submission, and admin changes with development Firebase/database credentials before deploying.
