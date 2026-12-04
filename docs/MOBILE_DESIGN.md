# Mobile interface

The Expo app uses the local `apple-design` skill as its design guide. The native implementation uses system typography, grouped white surfaces on a cool gray canvas, and blue primary actions. Color conveys status alongside readable labels, never by itself.

- `mobile/src/theme/index.ts` owns colors, type, radii, and spring parameters. Keep Tailwind's semantic mappings aligned with these tokens.
- `components/ui` owns buttons, text fields, grouped cards, status badges, list rows, segmented controls, and screen layouts. Use sentence case and specific action labels.
- `PressableSurface` responds on touch down and retargets the same critically damped spring on release. It commits actions on release and keeps standard press cancellation behavior.
- `MaterialSurface` provides iOS blur with a legible solid fallback for Android, reduced transparency, and increased contrast. Floating tab bars reserve content space and account for the safe area.
- `InterfacePreferencesProvider` follows live system changes to motion, transparency, and contrast. Reduced motion removes scaling and switches navigation to fades. Text keeps React Native's default font scaling; use minimum control heights so larger text can grow.

Onboarding has no timed splash or font-download gate. Elections show loading, retry, and empty states. Ballots keep a review step before the final action. Ranked ballots must successfully encrypt before transmission. Receipts display the reference returned by submission rather than a fabricated identifier. Administrative metrics show unavailable values as a dash.

All 72 screen components now use the native interface system or a purpose-built screen layout. This includes the six-step election wizard, candidate management, organizations and membership, voter imports, announcements, reminders, results and exports, audit feeds, platform settings, and all account and status pages. See [screen coverage](MOBILE_SCREEN_COVERAGE.md) for the inventory.

Forms use grouped fields, inline validation, and reachable primary actions. Long registries and activity feeds use virtualized lists with refresh, search, and retry states. Administrative confirmations use dismissible dialogs; event details use a native sheet. Back navigation has an overview fallback for direct links. Route registration matches the roles that need each page, including observer audit navigation and authenticated email verification.

The interface reflects existing API capabilities. It does not simulate successful reminder scheduling, biometric authentication, receipt lookup, or distributed ledger checks. Results respect the current administrative tally permissions. Exports generate real JSON or CSV content; their controls do not promise unsupported PDF generation. Membership and candidate ordering use the existing mutation endpoints.

Run these commands from the repository root:

```sh
npm run typecheck --prefix mobile
npm run test:ui --prefix mobile
npm run build:mobile
```

For all export targets, run `npx expo export --platform all --output-dir dist` inside `mobile/`. The production browser preview is `npm run preview:ui --prefix mobile` at `http://localhost:8084`. The preview server serves only the exported app. Source changes require a new export or `npm run web --prefix mobile` for live development.

The Playwright suite covers every screen at 320, 390, and 768 pixels, plus setup, confirmations, ordering, encryption, error recovery, role navigation, and accessibility preference changes. Authentication and API responses are mocked; no real accounts or votes are created. Screenshots are saved under `mobile/test-results/screens/`, and the machine-readable test report is `mobile/test-results/results.json`. These generated artifacts are ignored by Git. Test sources and preview tooling live in the repository, not in a temporary folder.

Native blur, interactive back gestures, real biometrics, and large system text still require simulator or device checks. Browser checks do not replace those checks or a live backend integration test.
