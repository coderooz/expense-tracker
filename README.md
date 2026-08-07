# Expense Tracker

[![CI](https://github.com/coderooz/expense-tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/coderooz/expense-tracker/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Expo SDK](https://img.shields.io/badge/Expo%20SDK-57-4630EB.svg)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.86-61DAFB.svg)](https://reactnative.dev)

A React Native (Expo) mobile application for tracking personal expenses.

## Features

- User authentication (Login/Register) via Firebase Auth
- Add, edit, and delete transactions
- View transaction history
- Category-based expense tracking
- Firestore-backed cloud sync

## Tech Stack

- [React Native (Expo SDK 57)](https://expo.dev)
- [React Navigation](https://reactnavigation.org)
- [Firebase](https://firebase.google.com) (Authentication & Firestore)
- [React Native Elements](https://reactnativeelements.com)

## Prerequisites

- Node.js 20+ (see `.nvmrc`)
- npm (uses `legacy-peer-deps` — see `.npmrc`)
- A Firebase project (optional — required for auth and data sync)

## Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure Firebase (optional)
#    Copy the example and fill in your Firebase project values.
cp .env.example .env
```

> **Firebase config** is read from `EXPO_PUBLIC_FIREBASE_*` environment
> variables. See `.env.example` for the full list. A real `.env` file is
> gitignored and must never be committed.

## Running the App

```bash
# Start the development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

## Quality Gates

```bash
npm run check    # lint + format:check + test (all-in-one)
npm run lint     # ESLint
npm run format   # Prettier --write
npm run doctor   # Expo health check
npm run export   # Export bundles for android/ios/web
```

## Project Structure

```
expense-tracker/
├── .github/           # CI workflows, issue/PR templates
├── .vscode/           # Editor settings and tasks
├── assets/            # Images and static assets
├── components/        # Reusable UI components
├── screens/           # App screens
├── __tests__/         # Jest tests
├── App.js             # Main app entry
├── firebase.js        # Firebase configuration (env-var driven)
└── package.json       # Dependencies and scripts
```

## Contributing

Contributions are welcome! Please read
[CONTRIBUTING.md](CONTRIBUTING.md) for setup, quality gates, and commit
conventions, and note that this project uses
[conventional commits](https://www.conventionalcommits.org/).

## Security

Found a vulnerability? See [SECURITY.md](SECURITY.md) for how to report it
privately.

## License

[MIT](LICENSE) © Ranit Saha (Coderooz)
