# Mobile interface

The Expo app shares the web app's **Brutalist Civic Monolith** design system for 1:1 visual parity across platforms:

- **Palette (`mobile/src/theme/index.ts` & `mobile/tailwind.config.js`):** warm off-white canvas (`#F4F4F0`), crisp white cards (`#FFFFFF`), pure ink (`#09090B`), `2px` structural borders, Civic Blue (`#0047FF`), Civic Green (`#00C853` / `#008A38`), Civic Red (`#FF3333` / `#CC0000`), and Civic Amber (`#FF9900` / `#995C00`).
- **Geometry & shadows:** sharp `0–2px` corners with hard offset shadows (`SHADOW.sm` / `md` / `lg` / `blue`, zero blur radius).
- **Typography:** **Space Grotesk** (display/headings), **Plus Jakarta Sans** (body), and **Space Mono** (uppercase labels, badges, receipts), loaded non-blocking via `useFonts` in `mobile/App.tsx` with system fallbacks during initial paint.
- **`components/ui/`:** `Button`, `TextField`, `Card`, `StatusBadge`, `ListRow`, `SegmentedControl`, `Screen`, `CollectionScreen`, `ConfirmAction`, `Details`, `EmptyState`, `StatusHero`, `MaterialSurface` (crisp `2px` ink-bordered surface), and `PressableSurface` (mechanical `(2,2)` press offset when reduced motion is off).
- **`InterfacePreferencesProvider`:** follows live system changes to motion, transparency, and contrast. Reduced motion disables mechanical offset transitions and switches navigation to fades.

## Feature parity

All 72 mobile screens are backed by live API endpoints with loading, retry, and empty states:

- Anonymous SHA-256 receipt verification (`ResultVerificationInfoScreen` and `VoteLifecycleTraceAnonymousScreen`) via `GET /api/vote/verify/:receiptHash`.
- Voter-readable published results (`ElectionResultsOverviewScreen`) via `GET /api/tally/:id/public` for `CLOSED`/`ARCHIVED` elections, plus admin-only recalculate/export.
- Live election management (`EditElectionScreen`: edit schedule/type, clone, delete; `CandidateListScreen`/`AddCandidateScreen`: create, edit, delete, reorder).
- Voter registry block and reactivate (`adminApi.blockVoter` / `adminApi.unblockVoter`).
- Organization member role updates (`ELECTION_ADMIN`, `AUDITOR`, `OBSERVER`, `ORG_ADMIN`, `VOTER`).
- Targeted broadcasts (`all`, `election-specific`, `org-specific` + channels + `deliveredCount` feedback).
- Platform integrity audit (`InstitutionalIntegritySystemScreen` calling `POST /api/system/blockchain/sync`) and DB latency telemetry (`PlatformSystemHealthScreen`).

## Commands

Run from the repository root:

```sh
npm run typecheck --prefix mobile
npm run build:mobile
npm run test:ui --prefix mobile
```

Run `npx expo-doctor@latest` inside `mobile/` to verify Expo SDK 58 alignment (`20/20`).
Native gestures, real biometrics, font rendering, and large system text should still be smoke-tested on a physical device running Expo Go SDK 58 (or a development build for iOS Face ID).
