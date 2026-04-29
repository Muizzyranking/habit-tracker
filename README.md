# Habit Tracker

A mobile-first Progressive Web App for tracking daily habits. Built with Next.js, React, TypeScript, and Tailwind CSS v4.

## Overview

Habit Tracker lets you create, manage, and track daily habits entirely in the browser. All data is persisted locally using `localStorage` — no backend, no accounts sent to any server. The app is installable as a PWA and works offline after the first load.

---

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

---

## Running the app

```bash
# Development
npm run dev

# Production build + start
npm run build && npm run start
```

The app runs at `http://localhost:3000`.

---

## Running tests

```bash
# Unit tests only (with coverage)
npm run test:unit

# Integration / component tests
npm run test:integration

# End-to-end tests (requires a running build)
npm run test:e2e

# All tests
npm run test
```

### Coverage report

After running `npm run test:unit`, open `coverage/index.html` in your browser for the full report. The minimum threshold is 80% line coverage for `src/lib/**`.

---

## Local persistence structure

All data is stored in `localStorage` under three keys:

| Key | Shape | Purpose |
|---|---|---|
| `habit-tracker-users` | `User[]` | All registered users (email + hashed-equivalent password) |
| `habit-tracker-session` | `Session \| null` | Active session: `{ userId, email }` |
| `habit-tracker-habits` | `Habit[]` | All habits across all users, filtered by `userId` at read time |

**User shape:**
```ts
{ id: string; email: string; password: string; createdAt: string }
```

**Session shape:**
```ts
{ userId: string; email: string }
```

**Habit shape:**
```ts
{
  id: string;
  userId: string;
  name: string;
  description: string;
  frequency: 'daily';
  createdAt: string;
  completions: string[]; // YYYY-MM-DD ISO dates
}
```

---

## PWA support

- `public/manifest.json` — app identity, icons, display mode, theme colors
- `public/sw.js` — service worker with a cache-first strategy for the app shell
- Service worker is registered client-side via `ServiceWorkerRegistration.tsx` on first load
- After the first visit, the app shell loads from cache even when offline
- Icons are at `public/icons/icon-192.png` and `public/icons/icon-512.png`

---

## Trade-offs and limitations

- **No password hashing** — passwords are stored in plaintext in `localStorage`. This is acceptable for a local-only demo but would never be done in production.
- **No sync** — data lives only in the current browser. Clearing browser data removes everything.
- **Single frequency** — only `daily` habits are supported in this stage.
- **localStorage size limit** — browsers cap `localStorage` at ~5MB. Not a concern at typical habit counts.
- **Light/dark theme** — defaults to the device's `prefers-color-scheme` and persists the user's manual toggle in `localStorage` under `habit-tracker-theme`.

---

## Test file map

| File | What it verifies |
|---|---|
| `tests/unit/slug.test.ts` | `getHabitSlug` — lowercase, hyphenation, trimming, special character removal |
| `tests/unit/validators.test.ts` | `validateHabitName` — empty input, max length, trimmed return value |
| `tests/unit/streaks.test.ts` | `calculateCurrentStreak` — empty state, today-not-done, consecutive days, duplicates, broken streaks |
| `tests/unit/habits.test.ts` | `toggleHabitCompletion` — add date, remove date, immutability, no duplicates |
| `tests/integration/auth-flow.test.tsx` | Signup form creates session, duplicate email error, login stores session, invalid credentials error |
| `tests/integration/habit-form.test.tsx` | Validation error on empty name, create habit renders in list, edit preserves immutable fields, delete requires confirmation, toggle updates streak |
| `tests/e2e/app.spec.ts` | Full user journeys: splash redirect, auth guard, signup, login, create habit, complete habit, persistence after reload, logout, offline shell |
