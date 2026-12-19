# VoteKinetic

A production-ready voting platform with an Express API, a React web app, and an Expo mobile app — unified under the **Brutalist Civic Monolith** design system and backed by **Firebase Authentication** and **PostgreSQL (Neon)**.

| Folder | Stack | Purpose | Start command |
| --- | --- | --- | --- |
| `backend/` | Express 4, Prisma 7 (`7.10.1`, `@prisma/adapter-pg`), PostgreSQL (Neon), Firebase Admin, TypeScript `7.1.2` | Auth/RBAC, elections, RSA-2048/AES-256-GCM ballot encryption, tallying, reminder worker, integrity audit | `npm run dev:api` |
| `frontend/` | React 19, Vite 5, Tailwind CSS 3, React Query 5, TypeScript `7.1.2` | Web app for voters, admins, observers, auditors, and super admins | `npm run dev:web` |
| `mobile/` | Expo SDK 58 (`~58`), React Native `0.88.2`, React `19.3.0`, TypeScript `~6.0.3` | iOS, Android, and web app matching Expo Go SDK 58 | `npm run dev:mobile` |

Each app owns its dependencies and lockfile. Run the commands below from the repository root.

> **TypeScript version note:** `backend/` and `frontend/` run **TypeScript `7.1.2`**. `mobile/` stays on **TypeScript `~6.0.3`** because Expo SDK 58's `expo-doctor` dependency validation explicitly expects `~6.0.3` (even though `tsc --noEmit` also passes on `7.1.2`).

## Unified design system

Both web and mobile share the **Brutalist Civic Monolith** design language:
- Warm off-white canvas (`#F4F4F0`), crisp white cards (`#FFFFFF`), pure ink (`#09090B`), `2px` structural borders, sharp `0–2px` geometry, and hard offset shadows (`3px 3px 0 #09090B`).
- Semantic status colors: Civic Blue (`#0047FF`), Civic Green (`#00C853` / `#008A38`), Civic Red (`#FF3333` / `#CC0000`), and Civic Amber (`#FF9900` / `#995C00`).
- Typography: **Space Grotesk** (display/headings), **Plus Jakarta Sans** (body), and **Space Mono** (labels, badges, and receipts).

## Local setup

1. Install **Node.js 24** (backend declares `engines.node = "24.x"`), npm, and PostgreSQL (or a Neon connection string). Expo SDK 58 supports Node 22.13+, 24.3+, or 26+.
2. Create a Firebase project with Email/Password authentication enabled. Obtain the client web config and a server service account.
3. Install dependencies:

   ```sh
   npm ci --prefix backend
   npm ci --prefix frontend
   npm ci --prefix mobile
   ```

4. Copy each app's `.env.example` to `.env` and fill in the values. Client Firebase settings must belong to the same project as the backend service account.
5. Prepare the database:

   ```sh
   npm run prisma:generate --prefix backend
   npx --prefix backend prisma db push --schema backend/prisma/schema.prisma
   ```

   `db push` is for local setup only. For production schema changes, create, review, and deploy Prisma migrations. Prisma 7 reads `DATABASE_URL` from `backend/prisma.config.ts` and generates the CommonJS client into `backend/src/generated/prisma/` (gitignored; generated during build via `npm run prisma:generate`).

6. Start the API and either app in separate terminals:

   ```sh
   npm run dev:api
   npm run dev:web
   npm run dev:mobile
   ```

The API defaults to port **5000** and the web app to **5173**. API URLs include the `/api` suffix. The public liveness and DB probe endpoint is `http://localhost:5000/health`.

For the Android emulator, use `http://10.0.2.2:5000/api`. For a physical phone running **Expo Go SDK 58**, set `EXPO_PUBLIC_API_URL` in `mobile/.env` to your computer's LAN address (`http://<LAN-IP>:5000/api`) and keep both devices on the same network.

The optional `npm run seed --prefix backend` command creates development roles and demo accounts. It writes to both Firebase and PostgreSQL; use a development project only.

## Checks, tests, and builds

```sh
npm run check
npm run build
npm run build:mobile
```

- `npm run check` runs TypeScript checks for all three apps (including mobile's Playwright test `tsconfig.json`).
- `npm run build` produces `backend/dist` and `frontend/dist`.
- `npm run build:mobile` exports the Android Hermes bundle into `mobile/dist`.
- Run `npx expo-doctor@latest` inside `mobile/` to validate Expo SDK 58 alignment (`20/20`).
- Run `npm run test:ui --prefix mobile` to run the mocked Playwright responsive/E2E suite against the exported mobile web build (`npm run preview:ui --prefix mobile` serves it on `http://localhost:8084`).

## Backend capabilities & security

- **Authentication & RBAC:** Firebase Admin ID token verification; Prisma role checks (`SUPER_ADMIN`, `ORG_ADMIN`, `ELECTION_ADMIN`, `OBSERVER`, `AUDITOR`, `VOTER`); deactivated accounts (`isActive: false`) return `403` and blocking disables the Firebase Auth account and revokes refresh tokens; `ORG_ADMIN` tenant operations are scoped to assigned organizations.
- **Ballot encryption (`services/encryption.service.ts`):** Client-side RSA-2048 encryption via `JSEncrypt` (`RSA_PKCS1_PADDING` for cross-platform compatibility). Election private keys are wrapped with **v2 AES-256-GCM** using a full 32-byte raw SHA-256 digest (`v2:iv:authTag:ciphertext`). Legacy `iv:authTag:ciphertext` keys remain transparently decryptable; `reEncryptPrivateKey()` is available for progressive migration.
- **Election key protection:** `encryptedPrivateKey` is stripped from all API responses via `omitPrivateKey()`.
- **Anonymous voting & verification:** Single-use voting tokens (`POST /api/vote/token`), unauthenticated ballot submission (`POST /api/vote/submit`), and anonymous SHA-256 receipt lookup (`GET /api/vote/verify/:receiptHash`) that confirms ballot existence and ciphertext hash integrity without revealing identity or choice.
- **Published results:** `GET /api/tally/:id/public` lets authenticated voters, observers, auditors, and admins view official results once an election is `CLOSED` or `ARCHIVED`.
- **Notifications & workers:** `POST /api/broadcasts` fans out real persistent `Notification` rows to targeted users (all, election-eligible, or org members) and returns `deliveredCount`. An in-process reminder worker (`services/reminderWorker.ts`) polls due `Reminder` rows every 60 seconds, creates persistent `Notification` records for non-voted eligible voters, and marks reminders `sent: true`.
- **Live usage & integrity checks:** `GET /api/system/billing` computes real PostgreSQL usage and per-org counts. `POST /api/system/blockchain/sync` verifies every stored `EncryptedVote.voteHash` against `sha256(encryptedPayload)`. `GET /health` reports live DB connectivity (`CONNECTED` / `DISCONNECTED`) and protocol metadata, polled by web's header and footer.

## Deployment & production checklist

- **Backend (Render or Node 24 host):** use `backend` as the service root. Build with `npm ci && npm run prisma:generate && npm run build`, start with `npm start`.
  - Set `NODE_ENV=production`, `DATABASE_URL` (Neon Postgres), Firebase Admin credentials, `FRONTEND_URL` (deployed web origin), and a strong `MASTER_KEY`.
  - **Keep `MASTER_KEY` stable and backed up:** existing election private keys are encrypted with it.
- **Web (Netlify):** the root `netlify.toml` builds `frontend` and serves `dist` with SPA fallback routing. Set all `VITE_*` variables before building. Demo quick-fill buttons on `/login` are gated behind `import.meta.env.DEV` and excluded from production builds.
- **Mobile (Expo / EAS):** set all `EXPO_PUBLIC_*` variables for the production API before building.
  - **iOS Face ID** (`expo-local-authentication`) requires a native development/production build with `NSFaceIDUsageDescription`; it does not run inside Expo Go. Android biometrics work in Expo Go.
- Lockfiles must be committed whenever dependencies change so `npm ci` stays reproducible.

## Remaining operational notes

- **External email/push transport:** Broadcasts and reminders deliver persistent **in-app** `Notification` rows in PostgreSQL; adding an external SMTP or Expo/FCM push transport worker is optional if off-app email/push delivery is desired.
- **WebAuthn biometric auth:** Web `BiometricSetup` and `BiometricUnlock` detect browser platform-authenticator capability honestly; server-side WebAuthn registration/assertion is not yet implemented, so web sign-in uses Firebase Email/Password.
- **Offline queue storage:** Mobile `services/offlineSync.ts` queues encrypted ballots in `AsyncStorage` and retries on dashboard mount and app foreground resume.
- **Admin reminders:** `POST /api/reminders` is admin-only (`requireAdmin`).

See [the maintenance guide](docs/ARCHITECTURE_AND_CODEBASE_GUIDE.md), [mobile interface notes](docs/MOBILE_DESIGN.md), and [mobile screen coverage](docs/MOBILE_SCREEN_COVERAGE.md) for more detail.
