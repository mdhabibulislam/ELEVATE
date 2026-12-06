# ELEVATE — Fitness + IELTS

Personal growth tracker built with Next.js 16.5, React, Tailwind CSS, and IndexedDB. The original fitness and IELTS educational content is preserved.

## Local setup (Windows / macOS / Linux)

Install Node.js 22.13+ (Node 24 LTS recommended), then open a terminal in this folder:

```sh
npm ci
npm run typecheck
npm run lint
npm run test:smoke
npm run dev
```

Open http://localhost:3000, choose Begin Your Journey, then complete onboarding. For a production build use `npm run build` followed by `npm start`. The Google fonts used by the original design require network access during a fresh build. Do not copy node_modules from another operating system. The lockfile retains the original dependency versions and supports platform-specific installs.

## Deployment

Push this source folder (not node_modules or .next) to your own Git repository. Import it in Vercel, use the Next.js preset and Node 22 or 24, and deploy. Leave Supabase environment variables unset for device-only operation. On iPhone, open the deployed HTTPS URL and follow Profile → Install on iPhone. Remove and reinstall any outdated home-screen shortcut if necessary. Do not clear browser storage before backing up data.

## Changes in this repair

- Resolved TypeScript compile errors and the conditional hook on Progress. Repaired effect/ref usage and event-handler timestamp lint failures.
- Corrected stale IndexedDB snapshots on reopen and guarded concurrent opens; added visible startup error/retry, a UUID fallback for LAN development, and consistent ISO dates.
- Restored Calendar, Goals, Settings (including JSON record export), Reminders, Materials (file storage), Research, Install, and Offline pages.
- Added manifest, matching orange ELEVATE icons, Apple touch icon, and public-asset service worker; removed missing welcome-image request and invalid/experimental config settings. Service worker does not cache private API responses or private HTML. Offline launches of uncached pages show a fallback; this is not a fully offline navigable app.
- Added a portable local-store smoke test. Original visual theme, workout content and IELTS curriculum retained.

## Verification and limitations

TypeScript and local-store smoke tests pass in the repair environment; lint has no errors (one existing React Hook Form compatibility warning). A full Next.js production build and browser/device testing could not be completed: the uploaded node_modules contained Windows native binaries, and this Linux environment cannot reach the npm registry to install its missing SWC compiler. Run `npm ci` and `npm run build` on a machine with network access before deployment.

No Supabase project credentials, schema migrations, private storage policies, scoring API, or notification delivery backend were supplied. Device-only mode is the supported configuration for this repair; cloud sync, cross-device imported answer scoring and background push notifications are not implemented or verified. The Materials page stores uploaded files; it does not automatically convert PDFs into scored Cambridge tests. Bundled original IELTS-style tests are not authentic Cambridge papers. JSON export includes row data, not audio/photo attachments or private answer keys. Save originals separately. No remote repository or database was modified.
