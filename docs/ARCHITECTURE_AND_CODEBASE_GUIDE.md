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

Mobile `services/offlineSync.ts` stores encrypted ballots in AsyncStorage. The dashboard requests a sync on mount and `App.tsx` triggers a sync whenever the app returns to the foreground. This is a foreground retry queue; it does not register an operating-system background task. Permanent HTTP 400/403 rejections leave the queue (logged via `console.warn`); transient failures remain for a later attempt.

## Security & parity hardening notes

- Election API responses strip `encryptedPrivateKey` via `omitPrivateKey()` before leaving `routes/election.routes.ts`.
- `services/encryption.service.ts` wraps election private keys with **v2 AES-256-GCM** (`v2:iv:authTag:ciphertext`, full 32-byte raw SHA-256 digest of `MASTER_KEY`) while keeping transparent decryption for legacy `iv:authTag:ciphertext` rows and providing `reEncryptPrivateKey()`.
- `services/reminderWorker.ts` polls due `Reminder` rows every 60 seconds, creates persistent `Notification` rows for non-voted eligible voters, and marks reminders `sent: true` transactionally.
- `routes/broadcast.routes.ts` fans out persistent `Notification` rows to targeted recipients (`all`, `election-specific`, or `org-specific`) and returns `deliveredCount`.
- `routes/system.routes.ts` serves real PostgreSQL usage metrics from `GET /api/system/billing`, verifies stored `EncryptedVote.voteHash` digests via `POST /api/system/blockchain/sync`, and reports `dbLatencyMs` on `GET /api/system/health`.
- `routes/vote.routes.ts` exposes public anonymous receipt lookup at `GET /api/vote/verify/:receiptHash`, and `routes/tally.routes.ts` exposes official closed-election results at `GET /api/tally/:id/public`.
- `middleware/rbac.middleware.ts` rejects deactivated users (`isActive: false`) with HTTP `403`, and blocking a user also disables their Firebase Auth account and revokes refresh tokens.
- `routes/organization.routes.ts` scopes `ORG_ADMIN` reads, edits, and member mutations to organizations the admin belongs to (`SUPER_ADMIN` can access all).
- `routes/admin.routes.ts` `GET /api/admin/dashboard` serves `SUPER_ADMIN`, `ORG_ADMIN`, `ELECTION_ADMIN`, `OBSERVER`, and `AUDITOR` with `activeElections` and `totalVoters`, and `GET /api/admin/audit-logs` grants read access to `OBSERVER` and `AUDITOR`.
- `AuditService.log()` callers pass `req.dbUser?.id` (Prisma `User.id`) rather than Firebase UIDs.
- Both `frontend/src/api/request.ts` and `mobile/src/api/request.ts` enforce a 20-second `AbortController` request timeout.

## Known implementation boundaries

Broadcasts and reminders deliver persistent in-app `Notification` records in PostgreSQL; external SMTP email or Expo/FCM push delivery requires an additional transport worker.

Web `BiometricSetup` and `BiometricUnlock` detect browser platform-authenticator capability via WebAuthn, without a server-side WebAuthn registration/assertion backend; web sign-in continues to use Firebase Email/Password.

Web access guards retain the existing development preview behavior (`import.meta.env.PROD` enforces authentication and role checks in production builds). Backend middleware remains responsible for authorizing API operations.

## Working conventions

- Use descriptive names and early returns. Keep a function focused on one operation.
- Comment decisions, data formats, permissions, and retry rules; avoid narrating obvious assignments.
- Import API operations directly from their domain module.
- Keep dependencies that configuration or native integration requires, even if there is no direct TypeScript import.
- Commit lockfiles. Ignore generated bundles, TypeScript caches, Expo state, local secrets, and log files.
- After a change, run `npm run check`. Run `npm run build` for backend/web changes and an Expo export for mobile imports, navigation, or configuration changes.
- Verify sign-in, election selection, ballot submission, and admin changes with development Firebase/database credentials before deploying.
