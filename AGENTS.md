# AGENTS.md

Project-specific rules and conventions for AI agents and contributors working
on the expense-tracker repository.

## Project Overview

A React Native (Expo SDK 57) personal expense tracking app. Uses React
Navigation (stack) for routing, Firebase (Auth + Firestore) for backend, and
React Native Elements for UI components.

## Commands

```bash
npm start           # Start Expo dev server
npm run check       # lint + format:check + test (primary quality gate)
npm run lint        # ESLint
npm run format      # Prettier --write
npm run format:check# Prettier --check
npm test            # Jest
npm run doctor      # expo-doctor
npm run export      # Export bundles (android/ios/web)
```

## Environment

- Node.js 22+ (`.nvmrc` = 22)
- npm with `legacy-peer-deps=true` (`.npmrc`)
- Firebase config via `EXPO_PUBLIC_FIREBASE_*` env vars (`.env`, gitignored)
- `.env.example` holds placeholder keys — never commit `.env`

## Conventions

- **JavaScript only** (no TypeScript source in app code; `typescript` is a dev
  dependency for eslint-config-expo tooling). Do not add TS type annotations to
  `.js` files.
- **Style objects** via `StyleSheet.create()`, not inline styles.
- **Firebase API:** the app uses the `firebase` npm JS SDK. In Jest, firebase
  modules are mocked in `__tests__/App.test.js` (ESM-only, cannot be
  transformed by jest).
- **Dependencies:** match Expo SDK versions using `npx expo install`. Do not
  install `expo-modules-core` directly (it must come transitively via `expo`;
  expo-doctor fails if listed as a direct dependency).

## Test Setup

- Jest preset: `jest-expo`
- `jest.setup.js` wires `react-native-gesture-handler/jestSetup`
- `test-renderer` and `@testing-library/react-native` are required for render tests
- Firebase is mocked at the top of test files

## GitHub

- Default branch: `main`
- Conventional commits (e.g., `feat(auth): ...`)
- CI runs lint, format:check, test, expo-doctor, and export on every push/PR
- Public repo: `coderooz/expense-tracker`

## Governance

- No root-level reports/analysis files. Temporary work goes in `.workspace/`.
- Reports go in `Reports/{Category}/` and are indexed in `REPORT_INDEX.md`.
