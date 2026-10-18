# VoteKinetic

A voting platform with an Express API, a React web app, and an Expo mobile app.

| Folder | Purpose | Start command |
| --- | --- | --- |
| `backend/` | Authentication, elections, encrypted votes, results, and PostgreSQL access | `npm run dev:api` |
| `frontend/` | Web app for voters, administrators, and observers | `npm run dev:web` |
| `mobile/` | Expo app for the same user roles | `npm run dev:mobile` |

Each app has its own dependencies and lockfile. Run the commands below from the repository root.

## Local setup

1. Install Node.js 24, npm, and PostgreSQL. The backend declares Node 24 in `package.json` so Render uses the same major version.
2. Create a Firebase project with Email/Password authentication enabled. Obtain the client configuration and a server service account.
3. Install dependencies:

   ```sh
   npm ci --prefix backend
   npm ci --prefix frontend
   npm ci --prefix mobile
   ```

4. Copy each app's `.env.example` to `.env` and fill in the values. Client Firebase settings must belong to the same project as the backend service account.
5. Prepare a local database:

   ```sh
   npm run prisma:generate --prefix backend
   npx --prefix backend prisma db push --schema backend/prisma/schema.prisma
   ```

   `db push` is for local setup. For production schema changes, create, review, and deploy Prisma migrations. Do not use the local setup command against a production database.

6. Start the API and either app in separate terminals:

   ```sh
   npm run dev:api
   npm run dev:web
   npm run dev:mobile
   ```

The API defaults to port **5000** and the web app to **5173**. API URLs include the `/api` suffix. The public liveness endpoint is `http://localhost:5000/health`.

For the Android emulator, use `http://10.0.2.2:5000/api`. For a physical phone, use the computer's LAN address and ensure both devices can reach each other.

The optional `npm run seed --prefix backend` command creates development roles and demo accounts. It writes to both Firebase and PostgreSQL; use a development project.

## Checks and builds

```sh
npm run check
npm run build
```

`check` runs TypeScript checks for all three apps. `build` produces `backend/dist` and `frontend/dist`. To verify mobile bundling separately:

```sh
npm run build:mobile
```

Device behavior still needs a simulator or phone check.

## Deployment

- **Backend:** use `backend` as the service root. Run `npm ci`, `npm run prisma:generate`, and `npm run build`; start with `npm start`. Configure the values shown in `backend/.env.example`, set `NODE_ENV=production`, and set `FRONTEND_URL` to the deployed web origin.
- **Web:** the root `netlify.toml` builds `frontend` and serves `dist`, including the fallback for client-side routes. Set the `VITE_*` environment values before building.
- **Mobile:** configure the `EXPO_PUBLIC_*` values for the intended backend before creating a native build.

The Render backend build command is `npm ci && npm run prisma:generate && npm run build`, with `npm start` as the start command. Dependency updates must include the lockfile; `npm ci` reproduces its versions. Prisma upgrade notices are informational and should be handled separately from security updates.

Keep `MASTER_KEY` stable and backed up: existing election private keys are encrypted with it.

See [the maintenance guide](docs/ARCHITECTURE_AND_CODEBASE_GUIDE.md) for where to make changes.
